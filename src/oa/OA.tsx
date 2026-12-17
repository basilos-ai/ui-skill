import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogTitle,
} from '@ui-sdk/react/dialog'
import { Avatar, AvatarFallback } from '@ui-sdk/react/avatar'
import { Button } from '@ui-sdk/react/button'
import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandItemIcon,
  CommandList,
} from '@ui-sdk/react/command'
import { Field, FieldLabel } from '@ui-sdk/react/field'
import { Input } from '@ui-sdk/react/input'
import {
  Bell,
  ChartColumn,
  FilePlus2,
  Inbox,
  Moon,
  PanelLeft,
  RotateCcw,
  Save,
  Search,
  Settings,
  SquareCheckBig,
  Sun,
  X,
} from 'lucide-react'
import { platform, purchase, user, type Approval } from './data'
import { Notifications, Workbench } from './Overview'
import { NewApproval } from './NewApproval'
import { Analytics } from './Analytics'

const groups = [
  {
    title: '日常办公',
    items: [
      { label: '审批工作台', id: 'home', Icon: Inbox },
      { label: '发起审批', id: 'new', Icon: FilePlus2 },
      { label: '站内信', id: 'notifications', Icon: Bell },
    ],
  },
  {
    title: '管理后台',
    items: [
      { label: '统计分析', id: 'analytics', Icon: ChartColumn },
      { label: '系统设置', id: 'settings', Icon: Settings },
    ],
  },
]
const pages = groups.flatMap((group) => group.items)
const pathFor = (id: string) => (id === 'home' ? '/playground/oa' : '/playground/oa?view=' + id)

export function OA() {
  const [params, setParams] = useSearchParams()
  const page = pages.find((item) => item.id === params.get('view')) ?? pages[0]
  const [name, setName] = useState(platform)
  const [unread, setUnread] = useState(true)
  const [records, setRecords] = useState<Approval[]>([purchase])
  const [favorites, setFavorites] = useState<string[]>([])
  const [collapsed, setCollapsed] = useState(false)
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  const [search, setSearch] = useState(false)
  const drawer = useRef<HTMLDialogElement>(null)
  const area = useRef<HTMLDivElement>(null)

  function openSearch() {
    drawer.current?.close()
    setSearch(true)
  }
  useEffect(() => {
    area.current?.scrollTo(0, 0)
  }, [page])
  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if (event.isComposing || event.defaultPrevented || search) return
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        openSearch()
      } else if (
        event.key === '/' &&
        page.id === 'home' &&
        !(event.target instanceof HTMLInputElement)
      ) {
        event.preventDefault()
        document.getElementById('oa-search')?.focus()
      }
    }
    window.addEventListener('keydown', shortcut)
    return () => window.removeEventListener('keydown', shortcut)
  }, [page, search])
  useEffect(() => {
    document.title = page.label + ' - ' + name
  }, [page, name])
  function toggleDark() {
    document.documentElement.classList.toggle('dark', !dark)
    localStorage.setItem('ui-sdk-theme', dark ? 'light' : 'dark')
    setDark(!dark)
  }
  function submit(item: Approval) {
    setRecords([item, ...records])
    setParams({ view: 'home', tab: 'mine' })
  }
  const sidebar = (
    <aside className="flex h-dvh w-64 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground">
      <div className="flex items-center gap-2 p-4">
        <Link
          to={pathFor('home')}
          onClick={() => drawer.current?.close()}
          className="flex min-w-0 items-center gap-2 font-medium"
        >
          <span className="grid size-(--control-md) shrink-0 place-items-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground">
            <SquareCheckBig size="var(--icon-md)" />
          </span>
          <span className="truncate" title={name}>
            {name}
          </span>
        </Link>
        <button
          className="icon-action ml-auto md:hidden!"
          onClick={() => drawer.current?.close()}
          aria-label="关闭侧栏"
        >
          <X size="var(--icon-md)" />
        </button>
      </div>
      <nav aria-label="OA 导航" className="mt-2 min-h-0 flex-1 space-y-4 overflow-auto px-3">
        {groups.map((group) => (
          <section key={group.title} className="grid gap-1">
            <h2 className="px-2 py-1 text-xs font-medium text-muted-foreground">{group.title}</h2>
            {group.items.map(({ label, id, Icon }) => (
              <Link
                key={id}
                to={pathFor(id)}
                className="flex h-(--control-md) items-center gap-2 rounded-md px-2 hover:bg-sidebar-accent aria-[current=page]:bg-sidebar-accent aria-[current=page]:text-sidebar-accent-foreground"
                aria-current={id === page.id ? 'page' : undefined}
                onClick={() => drawer.current?.close()}
              >
                <Icon size="var(--icon-md)" />
                {label}
                {id === 'notifications' && unread && (
                  <span data-example="oa/unread" className="ml-auto">
                    <span data-slot="badge">1</span>
                  </span>
                )}
              </Link>
            ))}
          </section>
        ))}
      </nav>
      <div data-example="oa/account" className="flex items-center gap-2 p-4">
        <Avatar>
          <AvatarFallback>A</AvatarFallback>
        </Avatar>
        <span className="truncate">{user}</span>
      </div>
    </aside>
  )

  return (
    <main className="oa-app flex h-dvh overflow-hidden bg-background text-sm leading-(--leading-body) text-foreground">
      {!collapsed && <div className="hidden md:block">{sidebar}</div>}
      <dialog
        ref={drawer}
        aria-label="OA 侧栏"
        className="m-0 h-dvh max-h-none bg-sidebar text-sidebar-foreground backdrop:bg-black/10"
        onClick={(event) => {
          if (event.target === event.currentTarget) drawer.current?.close()
        }}
      >
        {sidebar}
      </dialog>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex h-11 shrink-0 items-center gap-1.5 border-b px-1.5">
          <button
            className="icon-action text-foreground!"
            aria-label="切换侧栏"
            onClick={() => {
              if (window.matchMedia('(min-width:48rem)').matches) setCollapsed(!collapsed)
              else drawer.current?.showModal()
            }}
          >
            <PanelLeft size="var(--icon-md)" />
          </button>
          <h1 className="flex min-w-0 items-center gap-2 border-l pl-4 leading-4">
            <page.Icon size="var(--icon-md)" />
            <span className="truncate">{page.label}</span>
          </h1>
          <div className="ml-auto" data-example="oa/shortcut">
            <Button data-variant="ghost" aria-label="搜索页面" onClick={openSearch}>
              <Search />
              <kbd className="hidden sm:inline" data-slot="kbd">
                Ctrl / ⌘ K
              </kbd>
            </Button>
          </div>
          <button
            className="icon-action"
            aria-label={dark ? '切换到浅色' : '切换到深色'}
            onClick={toggleDark}
          >
            {dark ? <Sun size="var(--icon-md)" /> : <Moon size="var(--icon-md)" />}
          </button>
        </div>
        <div ref={area} className="min-h-0 flex-1 overflow-auto p-4">
          <div className="flex flex-col gap-4" key={params.toString()}>
            {page.id === 'home' && (
              <Workbench
                records={records}
                submitted={params.get('tab') === 'mine'}
                start={() => setParams({ view: 'new' })}
              />
            )}
            {page.id === 'new' && (
              <NewApproval favorites={favorites} onFavorites={setFavorites} onSubmit={submit} />
            )}
            {page.id === 'notifications' && (
              <Notifications unread={unread} markRead={() => setUnread(false)} />
            )}
            {page.id === 'analytics' && <Analytics records={records} />}
            {page.id === 'settings' && <GeneralSettings name={name} onSave={setName} />}
          </div>
        </div>
      </div>
      <div data-example="oa/dialog">
        <Dialog open={search} onOpenChange={setSearch}>
          <DialogBackdrop />
          <DialogContent>
            <DialogTitle>搜索页面</DialogTitle>
            <Command autoHighlight>
              <div data-slot="row">
                <Search />
                <CommandInput aria-label="搜索页面" placeholder="输入页面名称" />
              </div>
              <CommandEmpty>没有匹配的页面</CommandEmpty>
              <CommandList>
                {pages.map(({ id, label, Icon }) => (
                  <CommandItem
                    key={id}
                    value={label}
                    onSelect={() => {
                      setParams(id === 'home' ? {} : { view: id })
                      setSearch(false)
                    }}
                  >
                    <CommandItemIcon>
                      <Icon />
                    </CommandItemIcon>
                    <span>{label}</span>
                  </CommandItem>
                ))}
              </CommandList>
            </Command>
            <DialogClose aria-label="关闭">
              <X />
            </DialogClose>
          </DialogContent>
        </Dialog>
      </div>
    </main>
  )
}

function GeneralSettings({ name, onSave }: { name: string; onSave: (name: string) => void }) {
  const [draft, setDraft] = useState(name)
  const [notice, setNotice] = useState('')
  function save(next: string) {
    setDraft(next)
    onSave(next)
    setNotice('已保存')
  }
  return (
    <section data-example="oa/settings" className="max-w-xl space-y-4">
      <h2 className="text-base font-medium leading-(--leading-title)">通用设置</h2>
      <form
        className="space-y-3"
        onSubmit={(event) => {
          event.preventDefault()
          if (draft.trim()) save(draft.trim())
        }}
      >
        <Field>
          <FieldLabel>平台显示名称</FieldLabel>
          <Input
            required
            maxLength={40}
            value={draft}
            onValueChange={(value) => {
              setDraft(value)
              setNotice('')
            }}
          />
        </Field>
        <div className="flex flex-wrap items-center gap-2">
          <Button type="submit" disabled={!draft.trim()}>
            <Save />
            保存通用设置
          </Button>
          <Button type="button" data-variant="outline" onClick={() => save(platform)}>
            <RotateCcw />
            恢复默认
          </Button>
          <span role="status" className="text-xs text-muted-foreground">
            {notice}
          </span>
        </div>
      </form>
    </section>
  )
}
