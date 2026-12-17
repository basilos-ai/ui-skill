import { useState } from 'react'
import { Switch, SwitchThumb } from '@ui-sdk/react/switch'
import {
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
} from '@ui-sdk/react/segmented-control'
import {
  ChevronDown,
  ChevronRight,
  ChevronsUpDown,
  Folder,
  Search,
  SquareLibrary,
  X,
} from 'lucide-react'
import { iconFor, sections, type Asset } from './data'

type SidebarProps = {
  assets: Asset[]
  current: string
  space: string
  open: (id: string) => void
  expanded: string[]
  toggle: (id: string) => void
  search: string
  onSearch: (value: string) => void
  onAccount: () => void
  onClose: () => void
}

export function SearchField({
  label,
  value,
  onChange,
  placeholder = '搜索...',
}: {
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
}) {
  return (
    <label className="lib-search">
      <Search />
      <input
        type="search"
        aria-label={label}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  )
}

export function Sidebar({
  assets,
  current,
  space,
  open,
  expanded,
  toggle,
  search,
  onSearch,
  onAccount,
  onClose,
}: SidebarProps) {
  const [showMore, setShowMore] = useState(false)
  const [showFiles, setShowFiles] = useState(true)
  const [query, setQuery] = useState('')
  const filter = query.trim().toLowerCase()

  function tree(id: string, asset?: Asset, matchParent = false): React.ReactNode {
    const name = asset?.name ?? 'Root'
    const folder = !asset || asset.folder
    const Icon = asset ? iconFor(asset) : Folder
    const isOpen = !!filter || expanded.includes(id)
    const matches = matchParent || name.toLowerCase().includes(filter)
    const children =
      folder && isOpen
        ? assets
            .filter((a) => a.parent === id && (a.folder || showFiles))
            .sort((a, b) => Number(!!b.folder) - Number(!!a.folder))
            .map((child) => tree(child.id, child, matches))
            .filter(Boolean)
        : []
    if (asset && !matches && !children.length) return null
    return (
      <li key={id}>
        <div className="lib-tree-row" data-active={current === id}>
          {folder && (
            <button
              aria-label={(isOpen ? '收起' : '展开') + name}
              aria-expanded={isOpen}
              onClick={() => {
                if (filter) setQuery('')
                toggle(id)
              }}
            >
              {isOpen ? <ChevronDown /> : <ChevronRight />}
            </button>
          )}
          <button className="flex min-w-0 flex-1 items-center gap-2" onClick={() => open(id)}>
            <Icon />
            <span className="truncate">{name}</span>
          </button>
        </div>
        {children.length > 0 && <ul>{children}</ul>}
      </li>
    )
  }

  return (
    <aside className="lib-sidebar">
      <div className="flex h-16 shrink-0 items-center gap-2 pl-4 pr-2">
        <span className="lib-brand">
          <SquareLibrary />
        </span>
        <div className="mr-auto">
          <h1 className="font-medium">Library</h1>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            AgentOS 1.01{' '}
            <span className="rounded-full border px-1 leading-[14px] text-foreground">Beta</span>
          </div>
        </div>
        <button
          aria-label="切换空间"
          className="lib-icon"
          onClick={() => open(space === 'team' ? 'mine' : 'team')}
        >
          <ChevronsUpDown />
        </button>
        <button className="md:hidden" aria-label="关闭侧栏" onClick={onClose}>
          <X />
        </button>
      </div>
      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-3 pt-2">
        <form
          onSubmit={(e) => {
            e.preventDefault()
            onClose()
          }}
        >
          <SearchField label="搜索全部资源" value={search} onChange={onSearch} />
        </form>
        <nav className="mt-2 grid gap-1 border-b pb-3" aria-label="资源分类">
          {sections.slice(0, showMore ? sections.length : 4).map(({ id, name, Icon }) => (
            <button
              key={id}
              aria-current={id === current ? 'page' : undefined}
              onClick={() => open(id)}
            >
              <Icon />
              {name}
            </button>
          ))}
          <button
            className="text-muted-foreground"
            aria-expanded={showMore}
            onClick={() => setShowMore(!showMore)}
          >
            <ChevronDown className={showMore ? 'rotate-180' : ''} />
            {showMore ? '收起' : '再显示 3 项'}
          </button>
        </nav>
        <div data-example="library/space" className="lib-space mt-3">
          <SegmentedControl
            aria-label="资源空间"
            value={space}
            onValueChange={(value) => value && open(value)}
          >
            <SegmentedControlIndicator />
            <SegmentedControlItem value="mine">我的空间</SegmentedControlItem>
            <SegmentedControlItem value="team">团队空间</SegmentedControlItem>
          </SegmentedControl>
        </div>
        <label className="flex h-10 shrink-0 cursor-pointer items-center justify-between px-1 text-muted-foreground">
          显示文件
          <span data-example="library/switch" className="flex">
            <Switch checked={showFiles} onCheckedChange={setShowFiles}>
              <SwitchThumb />
            </Switch>
          </span>
        </label>
        <SearchField label="搜索资源树" value={query} onChange={setQuery} />
        <ul className="lib-tree" aria-label="资源树">
          {tree(space)}
        </ul>
      </div>
      <button
        className="flex h-16 shrink-0 items-center gap-2 px-4 hover:bg-sidebar-accent"
        onClick={onAccount}
      >
        <span className="grid size-8 place-items-center rounded-full border bg-muted text-muted-foreground">
          A
        </span>
        admin <ChevronsUpDown className="ml-auto" />
      </button>
    </aside>
  )
}
