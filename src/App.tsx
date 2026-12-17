import { useLayoutEffect, useState } from 'react'
import { Link, Navigate, NavLink, Outlet, Route, Routes, useLocation, useOutletContext, useParams } from 'react-router'
import { ArrowUpRight, Layers, Moon, Search, Sun } from 'lucide-react'
import { examples, templates } from './catalog'
import { Foundations } from './Foundations'
import { Playground, TemplatePage } from './Playground'
import { groups } from './tokens'
import './index.css'

const total = groups.reduce((count, group) => count + group.tokens.length, 0)
const navigation = [
  { to: '/tokens', label: '设计变量', count: total },
  { to: '/components', label: '组件预览', count: examples.length },
  { to: '/playground', label: 'Playground', count: templates.length },
]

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
      {visible.map(({ id, title, name, Example }) => (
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

function usePageScroll(componentId?: string) {
  useLayoutEffect(() => {
    if (componentId) document.getElementById(componentId)?.scrollIntoView()
    else document.body.scrollTo(0, 0)
  }, [componentId])
}

function TokensPage() {
  const dark = useOutletContext<boolean>()
  const { query, searchField } = useSearchField('搜索变量')
  usePageScroll()
  return <Foundations query={query} dark={dark} search={searchField} />
}

function ExamplesPage({ playground = false }: { playground?: boolean }) {
  const { query, searchField } = useSearchField(playground ? '搜索模板' : '搜索组件')
  const { componentId } = useParams()
  usePageScroll(componentId)
  if (componentId && !examples.some((item) => item.id === componentId))
    return <Navigate to="/components" replace />
  return (
    <>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-semibold tracking-tight">
          {playground ? 'Playground' : 'Components'}
        </h1>
        {searchField}
      </div>

      {playground ? <Playground query={query} /> : <Gallery query={query} />}
    </>
  )
}

// Keep both #dialog and #/components/dialog bookmarks working.
function LegacyLink() {
  const { hash } = useLocation()
  const { componentId } = useParams()
  const path = hash.match(/^#\/?(components(?:\/[\w-]+)?|playground)\/?$/)?.[1]
  if (path) return <Navigate to={'/' + path} replace />
  const id = componentId ?? hash.replace(/^#\/?/, '')
  const match = examples.find((item) => item.id === id)
  return <Navigate to={match ? '/components/' + match.id : '/tokens'} replace />
}

function CatalogLayout() {
  const { pathname } = useLocation()
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  function toggleTheme() {
    document.documentElement.classList.toggle('dark', !dark)
    localStorage.setItem('ui-sdk-theme', dark ? 'light' : 'dark')
    setDark(!dark)
  }

  const themeLabel = dark ? '切换到浅色' : '切换到深色'
  return (
    <>
      <header className="sticky top-0 z-20 border-b border-border bg-background text-foreground">
        <div className="mx-auto flex h-14 max-w-7xl items-center gap-(--space-2) px-(--space-2) sm:gap-(--space-8) sm:px-(--space-8)">
          <Link
            className="flex shrink-0 items-center gap-(--space-2) rounded-md text-base leading-(--leading-title) font-semibold tracking-tight"
            to="/tokens"
            aria-label="UI SDK"
          >
            <span className="grid size-(--control-sm) place-items-center rounded-md bg-primary text-primary-foreground">
              <Layers size="var(--icon-md)" />
            </span>
            <span className="hidden sm:inline">UI SDK</span>
          </Link>
          <nav aria-label="主导航" className="flex h-full flex-1 justify-evenly gap-(--space-2) sm:flex-none sm:gap-(--space-6)">
            {navigation.map(({ to, label, count }) => (
              <NavLink key={to} className="nav-item" to={to}>
                {label}
                <span className="hidden rounded-sm bg-secondary px-(--control-gap) text-xs leading-(--leading-body) text-secondary-foreground sm:inline">
                  {count}
                </span>
              </NavLink>
            ))}
          </nav>
          <button
            className="icon-action ml-auto"
            aria-label={themeLabel}
            title={themeLabel}
            onClick={toggleTheme}
          >
            {dark ? <Sun size="var(--icon-md)" /> : <Moon size="var(--icon-md)" />}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:p-8">
        <Outlet key={pathname} context={dark} />
      </main>
    </>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/playground/:templateId" element={<TemplatePage />} />
      <Route element={<CatalogLayout />}>
        <Route path="/tokens" element={<TokensPage />} />
        <Route path="/components/:componentId?" element={<ExamplesPage />} />
        <Route path="/playground" element={<ExamplesPage playground />} />
      </Route>
      <Route path="/" element={<LegacyLink />} />
      <Route path="/:componentId" element={<LegacyLink />} />
      <Route path="*" element={<Navigate to="/tokens" replace />} />
    </Routes>
  )
}
