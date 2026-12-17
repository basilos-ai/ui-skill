import { useState } from 'react'
import { Button } from '@ui-sdk/react/button'
import { Checkbox, CheckboxIndicator } from '@ui-sdk/react/checkbox'
import { Progress, ProgressIndicator, ProgressLabel, ProgressTrack } from '@ui-sdk/react/progress'
import { Rating, RatingItem } from '@ui-sdk/react/rating'
import { Switch, SwitchThumb } from '@ui-sdk/react/switch'
import { Textarea } from '@ui-sdk/react/textarea'
import { Check, RotateCcw, Star } from 'lucide-react'

type PageProps = { title: string }

const tasks = ['确认发布范围', '完成回归测试', '更新版本日志', '发布新版本', '验证线上功能']
const initialTasks = tasks.map((_, index) => index < 2)

export function Checklist({ title }: PageProps) {
  const [done, setDone] = useState(initialTasks)
  const count = done.filter(Boolean).length

  return (
    <main className="mx-auto grid min-h-dvh max-w-5xl content-start gap-8 px-4 py-8 sm:p-8 md:grid-cols-[1fr_2fr] md:py-20">
      <div className="space-y-6">
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        <div data-example="template/checklist">
          <Progress value={count} max={tasks.length}>
            <ProgressLabel>发布进度</ProgressLabel>
            <span className="ml-auto text-muted-foreground tabular-nums">
              {count} / {tasks.length}
            </span>
            <ProgressTrack>
              <ProgressIndicator />
            </ProgressTrack>
          </Progress>
        </div>
      </div>
      <section aria-label="发布任务">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-base font-medium">{count === tasks.length ? '全部完成' : '发布任务'}</h2>
          <button
            type="button"
            className="icon-action"
            aria-label="重置发布清单"
            title="重置发布清单"
            onClick={() => setDone(initialTasks)}
          >
            <RotateCcw size="var(--icon-md)" />
          </button>
        </div>
        <div data-example="template/checklist" className="divide-y rounded-xl border bg-card">
          {tasks.map((task, index) => (
            <label key={task} className="flex cursor-pointer items-center gap-3 p-4">
              <Checkbox
                checked={done[index]}
                onCheckedChange={(checked) =>
                  setDone((prev) => prev.map((value, i) => (i === index ? checked === true : value)))
                }
              >
                <CheckboxIndicator>
                  <Check aria-hidden="true" />
                </CheckboxIndicator>
              </Checkbox>
              <span className={done[index] ? 'text-muted-foreground line-through' : undefined}>
                {task}
              </span>
            </label>
          ))}
        </div>
      </section>
    </main>
  )
}

const notifications = [
  { title: '评论中提及我', site: true, email: false },
  { title: '有人回复我的评论', site: true, email: false },
  { title: '我负责的任务状态变更', site: true, email: true },
  { title: '每周一接收项目摘要', site: false, email: true },
]

export function Notifications({ title }: PageProps) {
  return (
    <main className="mx-auto min-h-dvh max-w-3xl px-4 py-8 sm:px-8 md:py-20">
      <h1 className="mb-8 text-2xl font-semibold tracking-tight">{title}</h1>
      <form data-example="template/notifications">
        <div className="divide-y rounded-xl border bg-card">
          <div className="grid grid-cols-[1fr_3rem_3rem] gap-2 px-4 py-3 text-xs text-muted-foreground sm:grid-cols-[1fr_6rem_6rem]">
            <span>通知类型</span>
            <span className="text-center">站内</span>
            <span className="text-center">邮件</span>
          </div>
          {notifications.map(({ title, site, email }) => (
            <div
              key={title}
              className="grid grid-cols-[1fr_3rem_3rem] items-center gap-2 p-4 sm:grid-cols-[1fr_6rem_6rem]"
            >
              <span>{title}</span>
              <Switch className="justify-self-center" aria-label={title + ' · 站内'} defaultChecked={site}>
                <SwitchThumb />
              </Switch>
              <Switch className="justify-self-center" aria-label={title + ' · 邮件'} defaultChecked={email}>
                <SwitchThumb />
              </Switch>
            </div>
          ))}
        </div>
        <div className="mt-4 flex justify-end">
          <Button type="reset" data-variant="outline">恢复默认设置</Button>
        </div>
      </form>
    </main>
  )
}

export function Feedback({ title }: PageProps) {
  const [score, setScore] = useState<number | null>(4)
  const [message, setMessage] = useState('')
  const [preview, setPreview] = useState(false)

  return (
    <main className="mx-auto min-h-dvh max-w-xl px-4 py-8 sm:px-8 md:py-20">
      <h1 className="mb-8 text-2xl font-semibold tracking-tight">{title}</h1>
      <div data-example="template/feedback" className="space-y-6">
        <div className="space-y-3">
          <h2 className="font-medium">体验评分</h2>
          <div className="flex items-center gap-3">
            <Rating aria-label="体验评分" value={score} onValueChange={setScore} readOnly={preview}>
              <RatingItem>
                <Star aria-hidden="true" />
              </RatingItem>
            </Rating>
            <span className="text-muted-foreground">{score ? score + ' 分' : '未评分'}</span>
          </div>
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 id="feedback-label" className="font-medium">反馈意见</h2>
            <span className="text-xs text-muted-foreground tabular-nums">{message.length} / 200</span>
          </div>
          {preview ? (
            <p className="min-h-36 whitespace-pre-wrap wrap-anywhere">{message.trim() || '未填写意见'}</p>
          ) : (
            <Textarea
              aria-labelledby="feedback-label"
              placeholder="哪些地方可以改进？"
              rows={7}
              maxLength={200}
              value={message}
              onValueChange={setMessage}
            />
          )}
        </div>
        <div className="flex justify-end gap-2">
          <Button
            data-variant="outline"
            onClick={() => {
              setScore(4)
              setMessage('')
              setPreview(false)
            }}
          >
            重置
          </Button>
          <Button disabled={!score} onClick={() => setPreview(!preview)}>
            {preview ? '继续编辑' : '预览反馈'}
          </Button>
        </div>
      </div>
    </main>
  )
}
