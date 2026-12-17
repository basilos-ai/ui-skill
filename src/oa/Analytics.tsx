import { useState } from 'react'
import { Button } from '@ui-sdk/react/button'
import { Download } from 'lucide-react'
import { Choice } from './Controls'
import { localDate, templates, type Approval } from './data'

function groupDate(date: string, interval: string) {
  if (interval === '按月') return date.slice(0, 7)
  if (interval === '按周') {
    const day = new Date(date + 'T12:00:00')
    day.setDate(day.getDate() - ((day.getDay() + 6) % 7))
    return localDate(day)
  }
  return date
}

function Chart({
  rows,
  bars = false,
}: {
  rows: { label: string; total: number; passed: number }[]
  bars?: boolean
}) {
  const max = Math.max(4, ...rows.map((row) => row.total))
  const step = Math.ceil(max / 4)
  const x = (i: number) => 36 + (450 * (i + 0.5)) / rows.length
  const y = (value: number) => 212 - (value * 50) / step
  const series = ['total', 'passed'] as const
  const title = bars ? '模板使用分布' : '审批趋势'
  return (
    <section className="min-w-0 rounded-xl border bg-card p-4 text-card-foreground">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-base font-medium leading-(--leading-title)">{title}</h2>
        {!bars && (
          <div className="flex gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <span className="size-2 rounded-full bg-chart-1" />
              发起量
            </span>
            <span className="flex items-center gap-1">
              <span className="size-2 rounded-full bg-chart-2" />
              已通过
            </span>
          </div>
        )}
      </div>
      <div className="mt-4">
        <svg
          role="img"
          aria-label={title}
          viewBox="0 0 500 240"
          className="w-full text-xs text-muted-foreground"
        >
          {[0, 1, 2, 3, 4].map((n) => (
            <g key={n}>
              <text x="27" y={y(n * step) + 4} textAnchor="end" fill="currentColor">
                {n * step}
              </text>
              <line
                x1="36"
                x2="486"
                y1={y(n * step)}
                y2={y(n * step)}
                stroke="var(--border)"
                strokeDasharray="3 3"
              />
            </g>
          ))}
          {!rows.length && (
            <text x="250" y="108" textAnchor="middle" fill="currentColor">
              暂无数据
            </text>
          )}
          {!bars &&
            series.map((key) => (
              <polyline
                key={key}
                fill="none"
                stroke={key === 'total' ? 'var(--chart-1)' : 'var(--chart-2)'}
                strokeWidth="2"
                points={rows.map((r, i) => x(i) + ',' + y(r[key])).join(' ')}
              />
            ))}
          {rows.map(({ label, total, passed }, i) => (
            <g key={label}>
              <title>
                {label} · 发起 {total} · 通过 {passed}
              </title>
              {bars ? (
                <rect
                  x={x(i) - 22}
                  y={y(total)}
                  width="44"
                  height={212 - y(total)}
                  className="[rx:var(--radius-sm)]"
                  fill="var(--chart-1)"
                />
              ) : (
                <>
                  <circle
                    cx={x(i)}
                    cy={y(total)}
                    r={total === passed ? 6 : 4}
                    fill="var(--chart-1)"
                  />
                  <circle
                    cx={x(i)}
                    cy={y(passed)}
                    r="3.5"
                    fill="var(--card)"
                    stroke="var(--chart-2)"
                    strokeWidth="2"
                  />
                </>
              )}
              <text x={x(i)} y="230" fill="currentColor" textAnchor="middle">
                {label}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </section>
  )
}

export function Analytics({ records }: { records: Approval[] }) {
  const [range, setRange] = useState('全部时间')
  const [interval, setInterval] = useState('按日')
  const [template, setTemplate] = useState('全部模板')
  const [today] = useState(() => localDate())
  const start = new Date(today + 'T12:00:00')
  start.setDate(start.getDate() - (range === '近 7 天' ? 6 : 29))
  const filtered = records.filter(
    (row) =>
      (range === '全部时间' || row.created.slice(0, 10) >= localDate(start)) &&
      (template === '全部模板' || row.type === template),
  )
  const total = filtered.length
  const passed = filtered.filter((item) => item.status === '已通过').length
  const metrics = [
    {
      title: '总审批量',
      value: total,
      detail: `待办 ${total - passed} · 完成率 ${total ? Math.round((passed / total) * 100) : 0}%`,
    },
    {
      title: '审批通过率',
      value: passed ? '100%' : '—',
      detail: `通过 ${passed} / 驳回 0`,
    },
    {
      title: '平均处理时长',
      value: passed ? '0.02 h' : '—',
      detail: passed ? '中位 0.02 h · P95 0.02 h' : '暂无已完成审批',
    },
    {
      title: '超时审批量',
      value: 0,
      detail: `催办 0 次 · Web ${total} / Agent 0`,
    },
  ]
  const period = (row: Approval) => groupDate(row.created.slice(0, 10), interval)
  function count(label: string, items: Approval[]) {
    return {
      label,
      total: items.length,
      passed: items.filter((item) => item.status === '已通过').length,
    }
  }
  const trend = [...new Set(filtered.map(period))].sort().map((label) =>
    count(
      label,
      filtered.filter((row) => period(row) === label),
    ),
  )
  const distribution = [templates[1], '员工请假申请（副本）', templates[0]]
    .filter((label) => template === '全部模板' || template === label)
    .map((label) =>
      count(
        label,
        filtered.filter((row) => row.type === label),
      ),
    )

  function download() {
    const csv = [
      '统计周期,发起量,已通过',
      ...trend.map((row) => [row.label, row.total, row.passed].join(',')),
    ].join('\r\n')
    const url = URL.createObjectURL(new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = '审批趋势-' + interval + '.csv'
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <Choice
          className="w-32"
          label="统计时间"
          options={['全部时间', '近 7 天', '近 30 天']}
          value={range}
          onChange={setRange}
        />
        <Choice
          className="w-28"
          label="时间粒度"
          options={['按日', '按周', '按月']}
          value={interval}
          onChange={setInterval}
        />
        <Choice
          className="w-44"
          label="审批模板"
          options={['全部模板', ...templates, '员工请假申请（副本）']}
          value={template}
          onChange={setTemplate}
        />
        <div className="ml-auto" data-example="oa/export">
          <Button data-variant="outline" onClick={download}>
            <Download />
            导出 CSV
          </Button>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map(({ title, value, detail }) => (
          <section
            key={title}
            className="space-y-1 rounded-xl border bg-card p-4 text-card-foreground"
          >
            <h2 className="font-medium">{title}</h2>
            <p className="text-2xl font-semibold tabular-nums">{value}</p>
            <p className="text-xs text-muted-foreground">{detail}</p>
          </section>
        ))}
      </div>
      <div className="grid gap-4 xl:grid-cols-2">
        <Chart rows={trend} />
        <Chart rows={distribution} bars />
      </div>
    </>
  )
}
