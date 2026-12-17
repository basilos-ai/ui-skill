import { useEffect, useRef, useState } from 'react'
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogTitle,
} from '@ui-sdk/react/dialog'
import { Button } from '@ui-sdk/react/button'
import { Input } from '@ui-sdk/react/input'
import {
  AppWindow,
  Bell,
  Brain,
  ChevronRight,
  ChevronsUpDown,
  Clock3,
  Compass,
  Files,
  FileText,
  Folder,
  ListFilter,
  MonitorPlay,
  PanelLeft,
  Search,
  Shapes,
  SquarePen,
  TvMinimal,
  X,
} from 'lucide-react'
import { Composer } from './Composer'
import { sampleChats, suggestions, workspaces, type Chat, type Message } from './data'

const panels = {
  搜索: '',
  探索: '',
  定时任务: '暂无定时任务',
  记忆: '暂无已保存的记忆',
  任务输出: '暂无任务输出',
  数据权限管理demo: '当前账号 admin · 管理员',
  OA: '暂无待办事项',
  使用指南: '选择推荐任务或输入 / 调用技能，按 Enter 发送，按 Shift + Enter 换行',
  文档: '本地演示使用示例回复，附件仅显示文件名，对话在刷新后重置',
  通知: '暂无新通知',
  账号: 'admin · Basil AgentOS 1.01 Beta',
}
type Panel = keyof typeof panels
const actions = [
  ['搜索', Search],
  ['探索', Compass],
  ['定时任务', Clock3],
  ['记忆', Brain],
  ['任务输出', Files],
] as const
const tools = [
  ['使用指南', MonitorPlay],
  ['文档', FileText],
  ['通知', Bell],
] as const

function WorkIcon() {
  return (
    <span className="aos-logo">
      <TvMinimal strokeWidth={1.5} />
    </span>
  )
}

export function AosWork() {
  const [collapsed, setCollapsed] = useState(false)
  const [studio, setStudio] = useState(false)
  const [history, setHistory] = useState(false)
  const [folders, setFolders] = useState(true)
  const [panel, setPanel] = useState<Panel | null>(null)
  const [query, setQuery] = useState('')
  const [draft, setDraft] = useState('')
  const [workspace, setWorkspace] = useState('')
  const [chats, setChats] = useState(sampleChats)
  const [active, setActive] = useState<number | null>(null)
  const chat = chats.find(({ id }) => id === active)
  const drawer = useRef<HTMLDialogElement>(null)
  const scrollArea = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const area = scrollArea.current
    if (area) area.scrollTop = chat ? area.scrollHeight : 0
  }, [chat])

  function openPanel(next: Panel) {
    drawer.current?.close()
    setQuery('')
    setPanel(next)
  }

  function edit(text: string) {
    drawer.current?.close()
    setPanel(null)
    setDraft(text)
    requestAnimationFrame(() => document.getElementById('aos-message')?.focus())
  }

  function selectChat(item?: Chat) {
    setActive(item?.id ?? null)
    setWorkspace(item?.workspace ?? '')
    edit('')
    if (!item) scrollArea.current?.scrollTo(0, 0)
  }

  function send(message: Message) {
    const updated: Chat = {
      id: chat?.id ?? chats.length,
      title: chat?.title ?? (message.text || message.files[0]).slice(0, 30),
      messages: [...(chat?.messages ?? []), message],
      workspace,
    }
    setChats([updated, ...chats.filter(({ id }) => id !== updated.id)])
    setActive(updated.id)
    setHistory(true)
    edit('')
  }

  const results = chats.filter((item) =>
    [item.title, ...item.messages.map(({ text }) => text)]
      .join(' ')
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  )
  const sidebar = (
    <aside className="aos-sidebar" aria-label="工作台">
      <div className="flex h-16 shrink-0 items-center gap-2 px-4">
        <WorkIcon />
        <div>
          <div className="font-semibold">Aos Work</div>
          <div className="flex items-center gap-1 whitespace-nowrap text-xs text-muted-foreground">
            Basil AgentOS 1.01{' '}
            <span className="rounded-full border px-1 leading-[14px] text-foreground">Beta</span>
          </div>
        </div>
        <button
          className="icon-action ml-auto -mr-2 md:hidden!"
          aria-label="关闭侧栏"
          onClick={() => drawer.current?.close()}
        >
          <X />
        </button>
      </div>
      <div className="aos-sidebar-scroll">
        <nav className="grid gap-1 px-2 pb-5 pt-2" aria-label="应用">
          <button
            className="aos-row"
            aria-current={!chat ? 'page' : undefined}
            onClick={() => selectChat()}
          >
            <SquarePen /> 新对话
          </button>
          {actions.map(([name, Icon]) => (
            <button className="aos-row" key={name} onClick={() => openPanel(name)}>
              <Icon /> {name}
            </button>
          ))}
          <button className="aos-row" aria-expanded={studio} onClick={() => setStudio(!studio)}>
            <Shapes className="rounded-sm bg-primary p-0.5 text-primary-foreground" /> Studio
            <ChevronRight className={studio ? 'ml-auto rotate-90' : 'ml-auto'} />
          </button>
          {studio && (
            <button className="aos-row pl-8!" onClick={() => openPanel('探索')}>
              技能库
            </button>
          )}
          <button className="aos-row" onClick={() => openPanel('数据权限管理demo')}>
            <AppWindow /> 数据权限管理demo
          </button>
          <button className="aos-row" onClick={() => openPanel('OA')}>
            <AppWindow /> OA
          </button>
        </nav>
        <div className="grid grid-cols-1 gap-2 border-t px-2 py-2">
          <div className="flex items-center justify-between pl-2 text-xs font-medium text-muted-foreground">
            历史
            <button
              className="icon-action"
              aria-label="筛选历史"
              title="筛选历史"
              onClick={() => openPanel('搜索')}
            >
              <ListFilter />
            </button>
          </div>
          <div>
            <button
              className="aos-row font-semibold text-muted-foreground"
              aria-expanded={history}
              onClick={() => setHistory(!history)}
            >
              会话 ({chats.length})
            </button>
            {history &&
              chats.map((item) => (
                <button
                  className="aos-row"
                  key={item.id}
                  aria-current={item === chat ? 'page' : undefined}
                  onClick={() => selectChat(item)}
                >
                  <span className="truncate">{item.title}</span>
                </button>
              ))}
          </div>
          <div>
            <button
              className="aos-row font-semibold text-muted-foreground"
              aria-expanded={folders}
              onClick={() => setFolders(!folders)}
            >
              工作空间 ({workspaces.length})
            </button>
            {folders &&
              workspaces.map((name) => (
                <button
                  key={name}
                  className="aos-row"
                  aria-pressed={workspace === name}
                  onClick={() => {
                    selectChat()
                    setWorkspace(name)
                  }}
                >
                  <Folder className="text-muted-foreground" />
                  <span className="truncate">{name}</span>
                </button>
              ))}
          </div>
        </div>
      </div>
      <div className="p-2">
        <button className="aos-row min-h-12" onClick={() => openPanel('账号')}>
          <span className="grid size-8 place-items-center rounded-full border bg-muted text-muted-foreground">
            A
          </span>
          admin <ChevronsUpDown className="ml-auto" />
        </button>
      </div>
    </aside>
  )

  return (
    <main className="aos-work">
      {!collapsed && <div className="hidden md:block">{sidebar}</div>}
      <dialog
        className="aos-drawer"
        ref={drawer}
        onClick={(event) => {
          if (event.target === event.currentTarget) drawer.current?.close()
        }}
      >
        {sidebar}
      </dialog>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex h-12 shrink-0 items-center gap-2 border-b px-2">
          <button
            className="icon-action text-foreground!"
            aria-label="切换侧栏"
            onClick={() => {
              if (window.matchMedia('(min-width: 48rem)').matches) setCollapsed(!collapsed)
              else drawer.current?.showModal()
            }}
          >
            <PanelLeft />
          </button>
          <h1 className="mr-auto truncate border-l pl-3 leading-4">{chat?.title ?? '新对话'}</h1>
          <div className="flex gap-2">
            {tools.map(([name, Icon]) => (
              <button
                key={name}
                className="icon-action"
                aria-label={name}
                title={name}
                onClick={() => openPanel(name)}
              >
                <Icon />
              </button>
            ))}
          </div>
        </div>
        <div ref={scrollArea} className="min-h-0 flex-1 overflow-y-auto">
          {chat ? (
            <div
              className="mx-auto max-w-3xl space-y-8 p-4 sm:p-8"
              role="log"
              aria-label="对话记录"
            >
              {chat.messages.map(({ text, model, reply, files }, index) => (
                <div key={index} className="space-y-4 wrap-anywhere">
                  <div className="ml-auto w-fit max-w-[85%] rounded-xl bg-muted px-4 py-3 whitespace-pre-wrap">
                    {files.map((name) => (
                      <div className="font-medium" key={name}>
                        {name}
                      </div>
                    ))}
                    {text}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <WorkIcon /> {model} · 模拟回复
                  </div>
                  <p className="leading-6">{reply}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="aos-welcome">
              <WorkIcon />
              <h2 className="mt-4 text-center text-2xl font-semibold sm:text-[1.8125rem] sm:leading-9">
                今天你想完成什么？
              </h2>
              <p className="mt-2 text-center text-muted-foreground">
                描述你的目标。AI 将使用合适的 Work、Skills 和企业数据来完成任务
              </p>
              <div className="mt-8 grid gap-3 lg:grid-cols-2">
                {suggestions.map(({ title, prompt, Icon }) => (
                  <button key={title} className="aos-suggestion" onClick={() => edit(prompt)}>
                    <span className="grid size-10 shrink-0 place-items-center rounded-md bg-muted text-muted-foreground">
                      <Icon size={20} />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-medium">{title}</span>
                      <span className="mt-1 line-clamp-2 text-muted-foreground">{prompt}</span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
        <Composer
          key={active ?? chats.length}
          initialModel={chat?.messages.at(-1)?.model}
          draft={draft}
          onDraft={setDraft}
          workspace={workspace}
          onWorkspace={setWorkspace}
          onSend={send}
        />
      </div>
      <div data-example="aos/dialog">
        <Dialog
          open={panel !== null}
          onOpenChange={(open) => {
            if (!open) setPanel(null)
          }}
        >
          <DialogBackdrop />
          <DialogContent className="aos-panel">
            <DialogTitle>{panel}</DialogTitle>
            {panel === '搜索' && (
              <>
                <Input
                  aria-label="搜索会话"
                  placeholder="搜索会话"
                  value={query}
                  onValueChange={setQuery}
                />
                <div className="overflow-y-auto">
                  {!results.length && <p role="status">没有匹配的会话</p>}
                  {results.map((item) => (
                    <Button
                      data-variant="ghost"
                      key={item.id}
                      className="aos-row"
                      onClick={() => selectChat(item)}
                    >
                      <span className="truncate">{item.title}</span>
                    </Button>
                  ))}
                </div>
              </>
            )}
            {panel === '探索' && (
              <div className="overflow-y-auto">
                {suggestions.map(({ title, prompt, Icon }) => (
                  <Button
                    data-variant="ghost"
                    key={title}
                    className="aos-row"
                    onClick={() => edit(prompt)}
                  >
                    <Icon />
                    {title}
                  </Button>
                ))}
              </div>
            )}
            {panel && panels[panel] && <p className="text-muted-foreground">{panels[panel]}</p>}
            <DialogClose aria-label="关闭">
              <X />
            </DialogClose>
          </DialogContent>
        </Dialog>
      </div>
    </main>
  )
}
