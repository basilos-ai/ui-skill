import { useState } from 'react'
import { Button } from '@ui-sdk/react/button'
import {
  Pagination,
  PaginationItem,
  PaginationLink,
  PaginationList,
  PaginationNext,
  PaginationPrevious,
} from '@ui-sdk/react/pagination'
import { Check, ChevronLeft, ChevronRight, Plus } from 'lucide-react'
import { Choice, SearchBox, Segments } from './Controls'
import { messages, templates, user, type Approval } from './data'

const views = ['待我审批', '我已审批', '我发起的', '抄送我的', '全部可见']

export function Workbench({
  records,
  start,
  submitted,
}: {
  records: Approval[]
  start: () => void
  submitted: boolean
}) {
  const [view, setView] = useState(submitted ? '我发起的' : views[0])
  const [query, setQuery] = useState('')
  const [type, setType] = useState('全部类型')
  const [status, setStatus] = useState('全部状态')
  const visible = records.filter((record) => {
    if (view === '待我审批' || view === '抄送我的') return false
    if (view === '我已审批' && record.status !== '已通过') return false
    return (
      (type === '全部类型' || record.type === type) &&
      (status === '全部状态' || record.status === status) &&
      (record.title + record.id).toLowerCase().includes(query.trim().toLowerCase())
    )
  })
  const pending = view === '待我审批' && !query && type === '全部类型' && status === '全部状态'

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Segments
          className="hidden sm:block"
          label="审批视图"
          options={views}
          value={view}
          onChange={setView}
          counts={{ 我发起的: records.length }}
        />
        <Choice
          className="min-w-0 flex-1 sm:hidden"
          label="审批视图"
          options={views}
          value={view}
          onChange={setView}
        />
        <div data-example="oa/start">
          <Button onClick={start}>
            <Plus />
            发起审批
          </Button>
        </div>
      </div>
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-2 sm:flex sm:max-w-2xl">
          <div className="col-span-2 min-w-0 sm:flex-1">
            <SearchBox label="搜索标题或单号" value={query} onChange={setQuery} shortcut />
          </div>
          <Choice
            className="sm:w-36"
            label="审批类型"
            options={['全部类型', ...templates]}
            value={type}
            onChange={setType}
          />
          <Choice
            className="sm:w-32"
            label="审批状态"
            options={['全部状态', '审批中', '已通过', '已驳回']}
            value={status}
            onChange={setStatus}
          />
        </div>
        <div className="overflow-hidden rounded-md border">
          <div
            data-example="oa/records"
            className={visible.length ? 'overflow-x-auto' : 'hidden sm:block'}
          >
            <table aria-label="审批记录" className="whitespace-nowrap">
              <thead>
                <tr>
                  {['申请标题', '审批类型', '发起人', '当前环节', '状态', '发起时间'].map(
                    (name) => (
                      <th key={name}>{name}</th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {visible.map((row) => (
                  <tr key={row.id} className="hover:bg-(--control-hover)">
                    <td>
                      <div>{row.title}</div>
                      <div
                        className="max-w-48 truncate text-xs text-muted-foreground"
                        title={row.id}
                      >
                        {row.id}
                      </div>
                    </td>
                    <td>{row.type}</td>
                    <td>{user}</td>
                    <td>{row.status === '已通过' ? '审批结束' : '直属主管审批'}</td>
                    <td>
                      <span data-slot="badge">{row.status}</span>
                    </td>
                    <td>{row.created}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {!visible.length && (
            <div
              className="grid min-h-24 place-items-center px-4 text-muted-foreground"
              role="status"
            >
              {pending ? '暂无待你审批的任务' : '暂无匹配的审批记录'}
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export function Notifications({ unread, markRead }: { unread: boolean; markRead: () => void }) {
  const [view, setView] = useState('全部消息')
  const [type, setType] = useState('全部类型')
  const [limit, setLimit] = useState('10 条')
  const visible = messages.filter(
    (message, index) =>
      (view === '全部消息' || (index === 0 && unread)) &&
      (type === '全部类型' || message.type === type),
  )
  const [page, setPage] = useState(1)
  const size = parseInt(limit, 10)
  const pageCount = Math.max(1, Math.ceil(visible.length / size))
  const current = Math.min(page, pageCount)
  return (
    <>
      <div className="flex flex-wrap items-center gap-3">
        <Segments
          label="消息范围"
          options={['全部消息', '仅未读']}
          value={view}
          onChange={(next) => {
            setView(next)
            setPage(1)
          }}
          counts={{ 仅未读: Number(unread) }}
        />
        <Choice
          label="消息类型"
          options={['全部类型', '结果', '待办']}
          value={type}
          onChange={(next) => {
            setType(next)
            setPage(1)
          }}
          className="w-32"
        />
        <div data-example="oa/read" className="ml-auto">
          <Button data-variant="outline" disabled={!unread} onClick={markRead}>
            <Check />
            全部标为已读
          </Button>
        </div>
      </div>
      <div className="divide-y rounded-xl border bg-card text-card-foreground" aria-live="polite">
        {!visible.length && (
          <p className="grid min-h-24 place-items-center text-muted-foreground">暂无消息</p>
        )}
        {visible.slice((current - 1) * size, current * size).map((item) => {
          const isUnread = unread && item === messages[0]
          return (
            <article className="flex flex-wrap items-center gap-3 p-4" key={item.type}>
              <div className="min-w-0 flex-auto space-y-1">
                <div data-example="oa/message" className="flex flex-wrap items-center gap-2">
                  <span data-slot="badge">{item.type}</span>
                  <h2 className="font-medium">{item.title}</h2>
                  {isUnread && <span data-slot="badge">未读</span>}
                </div>
                <p className="text-xs wrap-anywhere text-muted-foreground">{item.text}</p>
              </div>
              {isUnread && (
                <div data-example="oa/read">
                  <Button data-variant="ghost" onClick={markRead}>
                    <Check />
                    标为已读
                  </Button>
                </div>
              )}
              <time className="text-xs text-muted-foreground">{item.time}</time>
            </article>
          )
        })}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-muted-foreground">
          共 {visible.length} 条 · 每页
          <Choice
            className="w-28"
            label="每页条数"
            options={['10 条', '20 条', '50 条']}
            value={limit}
            onChange={(next) => {
              setLimit(next)
              setPage(1)
            }}
          />
        </div>
        {pageCount > 1 && (
          <div data-example="oa/pagination">
            <Pagination
              aria-label="站内信分页"
              page={current}
              pageCount={pageCount}
              onPageChange={setPage}
            >
              <PaginationList>
                <PaginationItem>
                  <PaginationPrevious data-variant="ghost" aria-label="上一页">
                    <ChevronLeft />
                  </PaginationPrevious>
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink data-variant="ghost" page={current} />
                </PaginationItem>
                <PaginationItem>
                  <PaginationNext data-variant="ghost" aria-label="下一页">
                    <ChevronRight />
                  </PaginationNext>
                </PaginationItem>
              </PaginationList>
            </Pagination>
          </div>
        )}
      </div>
    </>
  )
}
