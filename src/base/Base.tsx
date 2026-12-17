import { useRef, useState } from 'react'
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@ui-sdk/react/menu'
import {
  BookOpenText,
  Check,
  ChevronsUpDown,
  LocateFixed,
  PanelLeft,
  PanelsTopLeft,
  Settings,
  Table2,
  Workflow,
  X,
} from 'lucide-react'
import { DatabaseList } from './DatabaseList'

const baseSection = { title: '多维表格', Icon: Table2 }
const sections = [
  { title: '工作流', Icon: Workflow },
  { title: '知识库', Icon: BookOpenText },
  baseSection,
  { title: '授权管理', Icon: Settings },
  { title: '触发器', Icon: LocateFixed },
]

function IdentityMenu({ account = false }: { account?: boolean }) {
  const name = account ? 'admin' : 'studio demo'
  return (
    <div data-example="base/identity" className="p-2">
      <Menu>
        <MenuTrigger
          className="base-identity"
          data-variant="ghost"
          aria-label={account ? '当前账号' : '当前工作区'}
        >
          {account ? (
            <span className="grid size-8 place-items-center rounded-full border bg-sidebar text-muted-foreground">
              A
            </span>
          ) : (
            <span className="grid size-8 place-items-center rounded-md bg-sidebar-primary text-sidebar-primary-foreground">
              <PanelsTopLeft />
            </span>
          )}
          <span className="text-left leading-4">
            <span className={account ? '' : 'font-medium'}>{name}</span>
            {!account && (
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                AgentOS 1.01
                <span className="rounded-full border px-1 leading-[14px] text-foreground">
                  Beta
                </span>
              </span>
            )}
          </span>
          <ChevronsUpDown className="ml-auto" />
        </MenuTrigger>
        <MenuContent>
          <MenuItem value={name}>
            {name}
            <Check className="ml-auto" />
          </MenuItem>
        </MenuContent>
      </Menu>
    </div>
  )
}

export function Base() {
  const [section, setSection] = useState(baseSection)
  const [collapsed, setCollapsed] = useState(false)
  const drawer = useRef<HTMLDialogElement>(null)
  const sidebar = (
    <aside className="flex h-dvh w-64 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground">
      <div className="flex items-center">
        <div className="min-w-0 flex-1">
          <IdentityMenu />
        </div>
        <button
          className="icon-action mr-2 md:hidden!"
          aria-label="关闭侧栏"
          onClick={() => drawer.current?.close()}
        >
          <X size="var(--icon-md)" />
        </button>
      </div>
      <nav className="mt-2 grid flex-1 auto-rows-min gap-1 overflow-auto px-3" aria-label="Studio">
        {sections.map((item) => (
          <button
            key={item.title}
            className="flex h-(--control-md) cursor-pointer items-center gap-2 rounded-md px-2 hover:bg-sidebar-accent aria-[current=page]:bg-sidebar-accent aria-[current=page]:text-sidebar-accent-foreground"
            aria-current={section === item ? 'page' : undefined}
            onClick={() => {
              setSection(item)
              drawer.current?.close()
            }}
          >
            <item.Icon size="var(--icon-md)" />
            {item.title}
          </button>
        ))}
      </nav>
      <IdentityMenu account />
    </aside>
  )

  return (
    <main className="studio-base flex h-dvh overflow-hidden bg-background text-sm leading-(--leading-body) text-foreground">
      {!collapsed && <div className="hidden md:block">{sidebar}</div>}
      <dialog
        ref={drawer}
        aria-label="Studio 侧栏"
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
              if (window.matchMedia('(min-width: 48rem)').matches) setCollapsed(!collapsed)
              else drawer.current?.showModal()
            }}
          >
            <PanelLeft size="var(--icon-md)" />
          </button>
          <h1 className="flex items-center gap-2 border-l pl-4 leading-4">
            <section.Icon size="var(--icon-md)" />
            {section.title}
          </h1>
        </div>
        <div className="min-h-0 flex-1 overflow-auto p-4" hidden={section !== baseSection}>
          <DatabaseList />
        </div>
        {section !== baseSection && (
          <p role="status" className="m-auto text-muted-foreground">
            暂无{section.title}数据
          </p>
        )}
      </div>
    </main>
  )
}
