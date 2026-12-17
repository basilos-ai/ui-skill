import { useRef, useState } from 'react'
import { Button } from '@ui-sdk/react/button'
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogTitle,
} from '@ui-sdk/react/dialog'
import { Input } from '@ui-sdk/react/input'
import {
  ArrowUpDown,
  ChevronRight,
  Ellipsis,
  FileCog,
  Folder,
  House,
  PanelLeft,
  Plus,
  RefreshCw,
  Share2,
  Upload,
  X,
} from 'lucide-react'
import {
  views,
  columns,
  extraTabs,
  iconFor,
  initialAssets,
  initialTabs,
  pathTo,
  roots,
  timestamp,
  type Asset,
} from './data'
import { Resources, Tick, type ResourceAction, type SortKey } from './Resources'
import { SearchField, Sidebar } from './Sidebar'

type Panel =
  | '新建文件夹'
  | '重命名'
  | '传输'
  | '分享'
  | '选择列'
  | '知识库同步'
  | '文件详情'
  | '打开的标签'
  | '账号'
  | '规则'

export function Library() {
  const [assets, setAssets] = useState(initialAssets)
  const [tabs, setTabs] = useState(initialTabs)
  const [current, setCurrent] = useState('team')
  const [expanded, setExpanded] = useState(roots)
  const [recentOrder, setRecentOrder] = useState(false)
  const [recent, setRecent] = useState(['company', 'replay', 'test'])
  const [space, setSpace] = useState('team')
  const [hidden, setHidden] = useState(false)
  const [search, setSearch] = useState('')
  const [globalSearch, setGlobalSearch] = useState('')
  const [selected, setSelected] = useState<string[]>([])
  const [visible, setVisible] = useState(columns)
  const [sortKey, setSortKey] = useState<SortKey>('name')
  const [descending, setDescending] = useState(true)
  const [view, setView] = useState('列表')
  const [panel, setPanel] = useState<Panel | null>(null)
  const [target, setTarget] = useState<Asset>()
  const [name, setName] = useState('')
  const [transfers, setTransfers] = useState(['Replay_Testimonial.docx'])
  const [copied, setCopied] = useState(false)
  const drawer = useRef<HTMLDialogElement>(null)
  const upload = useRef<HTMLInputElement>(null)

  const assetFor = (id: string) => assets.find((item) => item.id === id)
  const label = (id: string) =>
    assetFor(id)?.name ?? extraTabs.find((tab) => tab.id === id)?.name ?? 'Root'
  const tabTitle = (id: string) =>
    id === 'team' ? '资源管理' : id === 'mine' ? '我的空间' : label(id)
  const path = pathTo(current, assets)
  const folder = roots.includes(path[0]) ? current : space
  const matches = (item: Asset) => {
    if (globalSearch.trim())
      return item.name.toLowerCase().includes(globalSearch.trim().toLowerCase())
    switch (current) {
      case 'recent':
        return recent.includes(item.id)
      case 'shared':
        return item.shared
      case 'favorites':
        return item.favorite
      case 'boards':
        return item.name.endsWith('.canvas')
      case 'folders':
        return item.folder
      case 'files':
        return !item.folder
      case 'projects':
        return ['tp', 'test', 'sol'].includes(item.id)
      default:
        return item.parent === current
    }
  }
  const items = assets.filter(
    (item) => matches(item) && item.name.toLowerCase().includes(search.trim().toLowerCase()),
  )
  items.sort((a, b) => {
    if (recentOrder && !globalSearch) return recent.indexOf(a.id) - recent.indexOf(b.id)
    const order = Number(!!b.folder) - Number(!!a.folder)
    if (order || a[sortKey] === b[sortKey]) return order
    return (descending ? -1 : 1) * (a[sortKey] < b[sortKey] ? -1 : 1)
  })

  function show(next: Panel, item?: Asset) {
    drawer.current?.close()
    setTarget(item)
    setName(next === '重命名' ? (item?.name ?? '') : '')
    setCopied(false)
    setPanel(next)
  }

  function open(id: string) {
    drawer.current?.close()
    setPanel(null)
    if (id === 'rules') return show('规则')
    const asset = assetFor(id)
    if (asset) {
      setRecent((prev) => [id, ...prev.filter((other) => other !== id)])
      if (!asset.folder) return show('文件详情', asset)
    }
    const route = pathTo(id, assets)
    if (roots.includes(route[0])) setSpace(route[0])
    setExpanded((prev) => [...new Set([...prev, ...route])])
    setRecentOrder(id === 'recent')
    setCurrent(id)
    setTabs((prev) => (prev.includes(id) ? prev : [...prev, id]))
    setSelected([])
    setSearch('')
    setGlobalSearch('')
    requestAnimationFrame(() =>
      document
        .querySelector('.lib-tabs [aria-current]')
        ?.scrollIntoView({ block: 'nearest', inline: 'nearest' }),
    )
  }

  function closeTab(id: string) {
    const next = tabs.filter((tab) => tab !== id)
    setTabs(next)
    if (id === current)
      open(next.find((tab) => roots.includes(tab) || assetFor(tab)?.folder) ?? space)
  }

  function action(type: ResourceAction, asset: Asset) {
    if (type === '打开') open(asset.id)
    else if (type === '收藏') {
      setAssets(
        assets.map((item) => (item === asset ? { ...item, favorite: !item.favorite } : item)),
      )
      setSelected(selected.filter((id) => id !== asset.id))
    } else show(type, asset)
  }

  function changeSearch(value: string, all = false) {
    setSearch(all ? '' : value)
    setGlobalSearch(all ? value : '')
    setSelected([])
  }

  function prepareFolder() {
    if (current !== folder || globalSearch) open(folder)
    changeSearch('')
  }

  function importFiles(files: FileList | null) {
    if (!files?.length) return
    const names = new Set(assets.filter((item) => item.parent === folder).map((item) => item.name))
    const added = Array.from(files, (file) => {
      const dot = file.name.lastIndexOf('.')
      const base = dot > 0 ? file.name.slice(0, dot) : file.name
      const ext = dot > 0 ? file.name.slice(dot) : ''
      let name = file.name
      for (let i = 1; names.has(name); i++) name = base + ' (' + i + ')' + ext
      names.add(name)
      return { name, id: crypto.randomUUID(), date: timestamp(), parent: folder, size: file.size }
    })
    prepareFolder()
    setAssets([...added, ...assets])
    setTransfers([...added.map((item) => item.name), ...transfers])
    setSelected(added.map((item) => item.id))
  }

  const duplicate = assets.some(
    (item) =>
      item.parent === (target?.parent ?? folder) && item !== target && item.name === name.trim(),
  )
  function saveName() {
    if (!name.trim() || duplicate) return
    if (target) {
      setAssets(assets.map((item) => (item === target ? { ...item, name: name.trim() } : item)))
      changeSearch('')
    } else {
      prepareFolder()
      const created = {
        id: crypto.randomUUID(),
        name: name.trim(),
        parent: folder,
        folder: true,
        date: timestamp(),
      }
      setAssets([created, ...assets])
      setSelected([created.id])
    }
    setPanel(null)
  }
  const sharePaths = (target ? [target.id] : selected.length ? selected : [folder])
    .map((id) => pathTo(id, assets).map(label).join(' / '))
    .join('\n')
  const sidebar = (
    <Sidebar
      assets={assets}
      current={current}
      space={space}
      open={open}
      expanded={expanded}
      toggle={(id) =>
        setExpanded(
          expanded.includes(id) ? expanded.filter((item) => item !== id) : [...expanded, id],
        )
      }
      search={globalSearch}
      onSearch={(value) => changeSearch(value, true)}
      onAccount={() => show('账号')}
      onClose={() => drawer.current?.close()}
    />
  )

  return (
    <main className="library">
      {!hidden && <div className="hidden md:block">{sidebar}</div>}
      <dialog
        className="lib-drawer"
        ref={drawer}
        aria-label="资源导航"
        onClick={(e) => {
          if (e.target === e.currentTarget) drawer.current?.close()
        }}
      >
        {sidebar}
      </dialog>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="lib-bar">
          <button
            className="lib-icon"
            aria-label="切换侧栏"
            onClick={() => {
              if (window.matchMedia('(min-width: 48rem)').matches) setHidden(!hidden)
              else drawer.current?.showModal()
            }}
          >
            <PanelLeft />
          </button>
          <button className="lib-icon" aria-label="首页" onClick={() => open(space)}>
            <House />
          </button>
          <nav className="lib-tabs" aria-label="打开的资源">
            {tabs.map((id) => {
              const item = assetFor(id)
              const Icon = item
                ? iconFor(item)
                : (extraTabs.find((tab) => tab.id === id)?.Icon ?? Folder)
              return (
                <div key={id} aria-current={id === current ? 'page' : undefined}>
                  <button title={tabTitle(id)} onClick={() => open(id)}>
                    <Icon />
                    <span className="truncate">{tabTitle(id)}</span>
                  </button>
                  <button aria-label={'关闭 ' + tabTitle(id)} onClick={() => closeTab(id)}>
                    <X />
                  </button>
                </div>
              )
            })}
          </nav>
          <button className="lib-icon" aria-label="打开的标签" onClick={() => show('打开的标签')}>
            <Ellipsis />
          </button>
        </div>
        <nav className="lib-path" aria-label="当前位置">
          {globalSearch.trim() ? (
            <button className="flex items-center gap-2" onClick={() => changeSearch('')}>
              搜索结果
              <X />
            </button>
          ) : (
            path.map((id, i) => (
              <span key={id} className="flex items-center gap-2">
                {i > 0 && <ChevronRight />}
                <button onClick={() => open(id)}>{label(id)}</button>
              </span>
            ))
          )}
        </nav>
        <section aria-label="资源管理" className="flex min-h-0 flex-1 flex-col gap-4 p-4">
          <div className="lib-toolbar">
            <Button className="lib-btn lib-primary" onClick={() => show('新建文件夹')}>
              <Plus />
              新建文件夹
            </Button>
            <Button className="lib-btn" onClick={() => show('知识库同步')}>
              <RefreshCw />
              知识库同步
            </Button>
            <Button
              className="lib-btn"
              title="本地演示，仅添加文件名和大小"
              onClick={() => upload.current?.click()}
            >
              <Upload />
              上传
            </Button>
            <input
              ref={upload}
              type="file"
              multiple
              hidden
              onChange={(event) => {
                importFiles(event.target.files)
                event.target.value = ''
              }}
            />
            <Button className="lib-btn relative" onClick={() => show('传输')}>
              <ArrowUpDown />
              传输
              <span className="lib-count">{transfers.length}</span>
            </Button>
            <Button className="lib-btn" onClick={() => show('分享')}>
              <Share2 />
              分享
            </Button>
            <SearchField
              label="搜索当前资源"
              placeholder="搜索"
              value={search}
              onChange={changeSearch}
            />
            <div className="ml-auto flex items-center gap-2">
              <Button className="lib-btn" onClick={() => show('选择列')}>
                <FileCog />
                选择列
              </Button>
              <div className="lib-views" role="group" aria-label="视图">
                {views.map(({ Icon, name }) => (
                  <button
                    key={name}
                    aria-label={name + '视图'}
                    title={name + '视图'}
                    aria-pressed={view === name}
                    onClick={() => setView(name)}
                  >
                    <Icon />
                  </button>
                ))}
              </div>
            </div>
          </div>
          <Resources
            key={current}
            items={items}
            selected={selected}
            onSelect={setSelected}
            sortKey={sortKey}
            descending={descending}
            sortBy={(key) => {
              setRecentOrder(false)
              setDescending(sortKey === key ? !descending : true)
              setSortKey(key)
            }}
            columns={visible}
            onAction={action}
            view={view}
          />
        </section>
      </div>
      <div data-example="library/dialog">
        <Dialog
          open={!!panel}
          onOpenChange={(value) => {
            if (!value) setPanel(null)
          }}
        >
          <DialogBackdrop />
          <DialogContent className="lib-dialog">
            <DialogTitle>{panel}</DialogTitle>
            {(panel === '新建文件夹' || panel === '重命名') && (
              <form
                className="grid gap-3"
                onSubmit={(e) => {
                  e.preventDefault()
                  saveName()
                }}
              >
                <Input
                  aria-label="名称"
                  placeholder="输入名称"
                  value={name}
                  onValueChange={setName}
                />
                {duplicate && (
                  <p role="alert" className="text-destructive">
                    该名称已存在
                  </p>
                )}
                <div className="flex justify-end gap-2">
                  <DialogClose>取消</DialogClose>
                  <Button type="submit" disabled={!name.trim() || duplicate}>
                    确定
                  </Button>
                </div>
              </form>
            )}
            {panel === '选择列' && (
              <div className="grid grid-cols-2 gap-3 overflow-y-auto p-1">
                {columns.map((col) => (
                  <label key={col} className="flex cursor-pointer items-center gap-2">
                    <Tick
                      label={col}
                      checked={visible.includes(col)}
                      onChange={() =>
                        setVisible(
                          columns.filter((c) =>
                            c === col ? !visible.includes(c) : visible.includes(c),
                          ),
                        )
                      }
                    />
                    {col}
                  </label>
                ))}
              </div>
            )}
            {panel === '文件详情' && target && (
              <div className="space-y-3 wrap-anywhere">
                <p>{target.name}</p>
                <p className="text-muted-foreground">{target.date}</p>
                {target.size !== undefined && <p>{target.size.toLocaleString()} B</p>}
                <Button
                  onClick={() => {
                    setPanel(null)
                    open(target.parent)
                  }}
                >
                  打开所在文件夹
                </Button>
              </div>
            )}
            {panel === '打开的标签' && (
              <div className="grid overflow-y-auto">
                {tabs.map((id) => (
                  <Button data-variant="ghost" key={id} onClick={() => open(id)}>
                    {tabTitle(id)}
                  </Button>
                ))}
              </div>
            )}
            {panel === '传输' && (
              <div className="space-y-3 overflow-y-auto">
                {transfers.map((file, index) => (
                  <div key={index} className="flex justify-between gap-2">
                    <span className="truncate">{file}</span>
                    <span className="shrink-0 text-muted-foreground">已完成</span>
                  </div>
                ))}
              </div>
            )}
            {panel === '分享' && (
              <>
                <p className="overflow-auto whitespace-pre-wrap wrap-anywhere">{sharePaths}</p>
                <Button
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(sharePaths)
                      setCopied(true)
                    } catch {
                      window.prompt('复制资源路径', sharePaths)
                    }
                  }}
                >
                  {copied ? '已复制' : '复制资源路径'}
                </Button>
              </>
            )}
            {panel === '知识库同步' && (
              <>
                <p>{selected.length || items.length} 项资源 · 本地演示</p>
                <Button
                  disabled={!items.length}
                  onClick={() => {
                    setTransfers([
                      '知识库同步 · ' + (selected.length || items.length) + ' 项资源',
                      ...transfers,
                    ])
                    show('传输')
                  }}
                >
                  模拟同步
                </Button>
              </>
            )}
            {panel === '规则' && <p>同一文件夹中的资源名称不能重复</p>}
            {panel === '账号' && <p>admin · {space === 'team' ? '团队空间' : '我的空间'}</p>}
            <DialogClose aria-label="关闭">
              <X />
            </DialogClose>
          </DialogContent>
        </Dialog>
      </div>
    </main>
  )
}
