import { useState } from 'react'
import { Button } from '@ui-sdk/react/button'
import {
  CalendarDay,
  CalendarGrid,
  CalendarHeading,
  CalendarNext,
  CalendarPrevious,
  CalendarWeekday,
  CalendarWeekdays,
  CalendarWeeks,
  DatePicker,
  DatePickerContent,
  DatePickerInput,
  DatePickerTrigger,
} from '@ui-sdk/react/date-picker'
import { Field, FieldLabel } from '@ui-sdk/react/field'
import { Input } from '@ui-sdk/react/input'
import { Textarea } from '@ui-sdk/react/textarea'
import { Calendar, ChevronLeft, ChevronRight, FileText, Heart, Plus, X } from 'lucide-react'
import { Choice, SearchBox } from './Controls'
import { localDate, templates, type Approval } from './data'

const categories = ['人事行政', '采购管理']
type Period = [string, string] | null

function CalendarPopup() {
  return (
    <DatePickerContent>
      <div data-slot="row">
        <CalendarPrevious data-variant="ghost" aria-label="上个月">
          <ChevronLeft />
        </CalendarPrevious>
        <CalendarHeading />
        <CalendarNext data-variant="ghost" aria-label="下个月">
          <ChevronRight />
        </CalendarNext>
      </div>
      <CalendarGrid>
        <CalendarWeekdays>{(index) => <CalendarWeekday index={index} />}</CalendarWeekdays>
        <CalendarWeeks>{(cell) => <CalendarDay value={cell.date} />}</CalendarWeeks>
      </CalendarGrid>
    </DatePickerContent>
  )
}

function People({ label }: { label: string }) {
  const [rows, setRows] = useState([''])
  return (
    <div className="space-y-2">
      {rows.map((name, index) => (
        <div key={index} className="flex items-end gap-2">
          <Field className="flex-1">
            {index === 0 && <FieldLabel>{label}</FieldLabel>}
            <Input
              aria-label={label + (index + 1)}
              name={label}
              placeholder={'输入' + label + '姓名'}
              value={name}
              required={rows.length > 1}
              onValueChange={(value) => setRows(rows.with(index, value))}
            />
          </Field>
          {index === 0 ? (
            <Button
              type="button"
              data-variant="outline"
              aria-label={'添加' + label}
              onClick={() => setRows([...rows, ''])}
            >
              <Plus />
            </Button>
          ) : (
            <Button
              type="button"
              data-variant="ghost"
              aria-label={'移除' + label + (index + 1)}
              onClick={() => setRows(rows.filter((_, i) => i !== index))}
            >
              <X />
            </Button>
          )}
        </div>
      ))}
    </div>
  )
}

function LeaveForm({ onSubmit }: { onSubmit: (item: Approval) => void }) {
  const [kind, setKind] = useState('')
  const [periods, setPeriods] = useState<Period[]>([null])
  const [error, setError] = useState('')
  const complete = periods.filter((p) => p !== null).sort(([a], [b]) => a.localeCompare(b))
  const overlap = complete.some(([start], i) => i > 0 && start <= complete[i - 1][1])
  const days = complete.reduce(
    (sum, [start, end]) => sum + (Date.parse(end) - Date.parse(start)) / 86400000 + 1,
    0,
  )
  const duration = days && !overlap && complete.length === periods.length ? days + ' 个自然日' : ''
  return (
    <form
      id="oa-leave"
      data-example="oa/leave"
      className="min-w-0 max-w-2xl space-y-4"
      onChange={() => setError('')}
      onSubmit={(event) => {
        event.preventDefault()
        if (!kind) return setError('请选择请假类型')
        if (!duration) return setError(overlap ? '请假时间不能重叠' : '请添加有效的请假时间')
        const now = new Date()
        onSubmit({
          id: crypto.randomUUID(),
          title: kind + '申请 · ' + duration,
          type: templates[0],
          status: '审批中',
          created: localDate(now) + ' ' + now.toTimeString().slice(0, 8),
        })
      }}
    >
      <h2 className="text-base font-medium leading-(--leading-title)">{templates[0]}</h2>
      <div className="grid grid-cols-1 gap-3">
        <People label="申请人" />
        <div className="grid grid-cols-1 items-start gap-3 sm:grid-cols-2">
          <Field>
            <FieldLabel>申请日期 *</FieldLabel>
            <DatePicker locale="zh-CN" defaultValue={localDate()} required>
              <div data-slot="row">
                <DatePickerInput aria-label="申请日期" />
                <DatePickerTrigger aria-label="选择申请日期" data-variant="ghost">
                  <Calendar />
                </DatePickerTrigger>
              </div>
              <CalendarPopup />
            </DatePicker>
          </Field>
          <Field>
            <FieldLabel>请假类型 *</FieldLabel>
            <Choice
              label="请选择请假类型"
              value={kind}
              options={['年假', '事假', '病假', '调休']}
              onChange={(value) => {
                setKind(value)
                setError('')
              }}
            />
          </Field>
        </div>
        {periods.map((period, i) => (
          <div key={i} className="flex items-end gap-2">
            <Field className="flex-1">
              {i === 0 && <FieldLabel>请假时间 *</FieldLabel>}
              <DatePicker
                mode="range"
                locale="zh-CN"
                required
                value={period}
                onValueChange={(value) => {
                  setPeriods(periods.with(i, Array.isArray(value) ? value : null))
                  setError('')
                }}
              >
                <div data-slot="row" className="w-full!">
                  <DatePickerInput aria-label={'开始日期' + (i + 1)} placeholder="开始日期" />
                  <span data-slot="hint">–</span>
                  <DatePickerInput end aria-label={'结束日期' + (i + 1)} placeholder="结束日期" />
                  <DatePickerTrigger data-variant="ghost" aria-label="选择请假时间">
                    <Calendar />
                  </DatePickerTrigger>
                </div>
                <CalendarPopup />
              </DatePicker>
            </Field>
            {i === 0 ? (
              <Button
                type="button"
                data-variant="outline"
                aria-label="添加请假时间"
                onClick={() => {
                  setPeriods([...periods, null])
                  setError('')
                }}
              >
                <Plus />
              </Button>
            ) : (
              <Button
                type="button"
                data-variant="ghost"
                aria-label={'移除请假时间' + (i + 1)}
                onClick={() => {
                  setPeriods(periods.filter((_, index) => index !== i))
                  setError('')
                }}
              >
                <X />
              </Button>
            )}
          </div>
        ))}
        <Field>
          <FieldLabel>请假时长</FieldLabel>
          <Input readOnly value={duration} placeholder="根据请假时间自动计算" />
        </Field>
        <Field>
          <FieldLabel>请假事由 *</FieldLabel>
          <Textarea required placeholder="请输入请假事由" />
        </Field>
        <People label="工作交接人" />
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit">提交申请</Button>
        {(error || overlap) && (
          <span role="alert" className="text-destructive">
            {overlap ? '请假时间不能重叠' : error}
          </span>
        )}
      </div>
    </form>
  )
}

export function NewApproval({
  favorites,
  onFavorites,
  onSubmit,
}: {
  favorites: string[]
  onFavorites: (next: string[]) => void
  onSubmit: (record: Approval) => void
}) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('全部分类')
  const visible = templates.filter(
    (title, index) =>
      title.includes(query.trim()) &&
      (category === '全部分类' ||
        category === categories[index] ||
        (category === '我的收藏' && favorites.includes(title))),
  )
  return (
    <div className="grid items-start gap-6 lg:grid-cols-[20rem_minmax(0,1fr)]">
      <div className="grid min-w-0 grid-cols-1 gap-3">
        <div className="flex gap-2">
          <SearchBox label="搜索模板" value={query} onChange={setQuery} />
          <Choice
            className="w-28"
            label="模板分类"
            options={['全部分类', ...categories, '我的收藏']}
            value={category}
            onChange={setCategory}
          />
        </div>
        {!visible.length && (
          <p role="status" className="text-muted-foreground">
            暂无匹配的模板
          </p>
        )}
        <div className="grid grid-cols-1 gap-1">
          {visible.map((title) => {
            const selected = title === templates[0]
            const favorite = favorites.includes(title)
            return (
              <div key={title} className="flex items-center gap-1">
                <button
                  type="button"
                  disabled={!selected}
                  aria-pressed={selected}
                  className="flex h-(--control-md) min-w-0 flex-1 cursor-pointer items-center gap-2 rounded-md px-2 enabled:hover:bg-muted aria-pressed:bg-accent aria-pressed:text-accent-foreground disabled:cursor-not-allowed disabled:opacity-50"
                  onClick={() =>
                    document.getElementById('oa-leave')?.scrollIntoView({ block: 'start' })
                  }
                >
                  <FileText size="var(--icon-md)" />
                  {title}
                  <span className="ml-auto text-xs text-muted-foreground">
                    {categories[templates.indexOf(title)]}
                  </span>
                </button>
                <button
                  className="icon-action"
                  aria-label={'收藏' + title}
                  aria-pressed={favorite}
                  onClick={() =>
                    onFavorites(
                      favorite ? favorites.filter((name) => name !== title) : [...favorites, title],
                    )
                  }
                >
                  <Heart size="var(--icon-md)" fill={favorite ? 'currentColor' : 'none'} />
                </button>
              </div>
            )
          })}
        </div>
      </div>
      <LeaveForm onSubmit={onSubmit} />
    </div>
  )
}
