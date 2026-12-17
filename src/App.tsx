import { useLayoutEffect, useState } from 'react'
import { Link, Navigate, NavLink, Route, Routes, useLocation, useParams } from 'react-router'
import { ArrowUpRight, Layers, Moon, Search, Sun } from 'lucide-react'
import { examples } from './catalog'
import { Foundations } from './Foundations'
import { groups } from './tokens'
import './index.css'

const total = groups.reduce((count, group) => count + group.tokens.length, 0)

function Gallery({ query }: { query: string }) {
  const visible = examples.filter(({ id, title, label }) =>
    [id, title, label].join(' ').toLowerCase().includes(query),
  )
  if (!visible.length)
    return (
      <p role="status" className="text-muted-foreground">
        没有匹配的组件
      </p>
    )
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {visible.map(({ id, title, label, name, Example }) => (
        <section
          key={id}
          id={id}
          aria-labelledby={id + '-title'}
          className="flex min-w-0 scroll-mt-20 flex-col rounded-xl border bg-card text-card-foreground last:odd:md:max-xl:col-span-full data-[wide=true]:col-span-full"
          data-wide={id === 'waterfall'}
        >
          <div
            lang="en"
            data-example={name}
            className="flex min-h-48 min-w-0 grow flex-col items-center justify-center overflow-x-auto px-4 py-8 sm:px-6"
          >
            <div className="flex w-full max-w-full min-w-0 flex-col items-start gap-3">
              <Example />
            </div>
          </div>
          <footer className="flex items-center gap-2 border-t px-4 py-3">
            <h2 id={id + '-title'} className="text-base font-medium">
              {title}
            </h2>
            <span className="text-xs text-muted-foreground">{label}</span>
            <a
              className="icon-action ml-auto"
              href={`https://ui-sdk.dev/docs/react/components/${id}`}
              aria-label={`查看 ${title} 官方文档`}
              title="查看官方文档"
              target="_blank"
              rel="noreferrer"
            >
              <ArrowUpRight size={16} />
            </a>
          </footer>
        </section>
      ))}
    </div>
  )
}

function useSearchField(placeholder: string) {
  const [search, setSearch] = useState('')
  const searchField = (
    <label className="flex h-8 min-w-0 items-center gap-2 rounded-md border border-input px-2.5 text-sm text-muted-foreground focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 sm:w-56 dark:bg-input/30">
      <Search size={16} />
      <input
        className="min-w-0 flex-1 text-foreground outline-none placeholder:text-muted-foreground"
        type="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        aria-label={placeholder}
        placeholder={placeholder}
      />
    </label>
  )
  return { query: search.trim().toLowerCase(), searchField }
}

function TokensPage({ dark }: { dark: boolean }) {
  const { query, searchField } = useSearchField('搜索变量')
  useLayoutEffect(() => {
    document.body.scrollTo(0, 0)
  }, [])
  return <Foundations query={query} dark={dark} search={searchField} />
}

function ComponentsPage() {
  const { query, searchField } = useSearchField('搜索组件')
  const { componentId } = useParams()
  useLayoutEffect(() => {
    if (componentId) document.getElementById(componentId)?.scrollIntoView()
    else document.body.scrollTo(0, 0)
  }, [componentId])
  if (componentId && !examples.some((item) => item.id === componentId))
    return <Navigate to="/components" replace />
  return (
    <>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Components</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            UI SDK 的 {examples.length} 个交互示例，共用 Workbench 与 Studio 主题。
          </p>
        </div>
        {searchField}
      </div>

      <Gallery query={query} />
    </>
  )
}

// Existing bookmarks use short hashes such as #dialog.
function LegacyLink() {
  const { componentId } = useParams()
  const match = examples.find((item) => item.id === componentId)
  return <Navigate to={match ? '/components/' + match.id : '/tokens'} replace />
}

export default function App() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  const { pathname } = useLocation()
  function toggleTheme() {
    document.documentElement.classList.toggle('dark', !dark)
    localStorage.setItem('ui-sdk-theme', dark ? 'light' : 'dark')
    setDark(!dark)
  }

  const themeLabel = dark ? '切换到浅色' : '切换到深色'
  return (
    <>
      <header className="sticky top-0 z-20 border-b bg-background">
        <div className="mx-auto flex h-14 max-w-7xl items-center gap-4 px-4 sm:gap-9 sm:px-8">
          <Link
            className="flex shrink-0 items-center gap-2 font-semibold tracking-tight"
            to="/tokens"
            aria-label="UI SDK"
          >
            <span className="grid size-7 place-items-center rounded-md bg-primary text-primary-foreground">
              <Layers size={17} />
            </span>
            <span className="hidden sm:inline">UI SDK</span>
          </Link>
          <nav aria-label="主导航" className="flex h-full items-stretch gap-4 sm:gap-6">
            <NavLink className="nav-item" to="/tokens">
              设计变量
              <span className="max-[360px]:hidden rounded-sm bg-secondary px-1.5 text-xs leading-5 text-secondary-foreground">
                {total}
              </span>
            </NavLink>
            <NavLink className="nav-item" to="/components">
              组件预览
              <span className="max-[360px]:hidden rounded-sm bg-secondary px-1.5 text-xs leading-5 text-secondary-foreground">
                {examples.length}
              </span>
            </NavLink>
          </nav>
          <button
            className="icon-action ml-auto"
            aria-label={themeLabel}
            title={themeLabel}
            onClick={toggleTheme}
          >
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:p-8">
        <Routes key={pathname}>
          <Route path="/tokens" element={<TokensPage dark={dark} />} />
          <Route path="/components/:componentId?" element={<ComponentsPage />} />
          <Route path="/:componentId" element={<LegacyLink />} />
          <Route path="*" element={<Navigate to="/tokens" replace />} />
        </Routes>
      </main>
    </>
  )
}
