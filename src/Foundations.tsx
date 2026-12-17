import { useEffect, useState, type ReactNode } from 'react'
import { Check, ChevronDown, Copy, Download } from 'lucide-react'
import { groups, type Token } from './tokens'
import designGuide from '../DESIGIN.md?url'

const shortTitles: Record<string, string> = {
  surface: '基础',
  action: '状态',
  sidebar: '侧栏',
  feedback: '通知',
  type: '字体',
  size: '尺寸',
  breakpoint: '断点',
}
const categories = [{ id: 'all', title: '全部' }, ...groups]

function Preview({ id, token, dark }: { id: string; token: Token; dark: boolean }) {
  const [name, , value, alternate] = token
  const css = 'var(--' + name + ')'
  if (alternate) {
    return (
      <>
        <span className="size-full rounded-md bg-background" data-palette={dark ? 'dark' : 'light'}>
          <span
            className="block size-full rounded-md ring-1 ring-foreground/10 ring-inset"
            style={{ backgroundColor: css }}
          />
        </span>
        <span className="absolute -right-0.5 -bottom-0.5 size-4 rounded-full border-2 border-card bg-card">
          <span
            className="block size-full rounded-full bg-background"
            data-palette={dark ? 'light' : 'dark'}
          >
            <span
              className="block size-full rounded-full ring-1 ring-foreground/10 ring-inset"
              style={{ backgroundColor: css }}
            />
          </span>
        </span>
      </>
    )
  }
  switch (id) {
    case 'type': {
      const property = name.startsWith('font-weight')
        ? 'fontWeight'
        : name.startsWith('font')
          ? 'fontFamily'
          : name.startsWith('leading')
            ? 'lineHeight'
            : 'fontSize'
      return (
        <span className="rounded-sm bg-muted px-1" style={{ [property]: css }}>
          Aa
        </span>
      )
    }
    case 'radius':
      return <span className="size-full border border-ring bg-muted" style={{ borderRadius: css }} />
    case 'shadow':
      return <span className="size-8 rounded-md border bg-card" style={{ boxShadow: css }} />
    case 'motion':
      return (
        <span className="flex h-5 w-full items-center rounded-md bg-muted px-1">
          <span
            className="size-3 rounded-sm bg-primary transition-transform group-hover:translate-x-5 group-focus-visible:translate-x-5 motion-reduce:transition-none"
            style={{
              transitionDuration: name.startsWith('duration') ? value : 'var(--duration-icon)',
              transitionTimingFunction: 'var(--ease-action)',
              scale: name.startsWith('icon-') ? value : undefined,
            }}
          />
        </span>
      )
    case 'breakpoint':
      return (
        <span
          className="h-6 rounded-sm border-2 border-foreground bg-muted"
          style={{ width: parseFloat(value) + '%' }}
        />
      )
    case 'space':
      return <span className="h-6 border-x border-ring bg-muted" style={{ width: css }} />
    default:
      return <span className="w-8 rounded-sm bg-primary" style={{ height: css }} />
  }
}

export function Foundations({
  query,
  dark,
  search,
}: {
  query: string
  dark: boolean
  search: ReactNode
}) {
  const [active, setActive] = useState('all')
  const [copied, setCopied] = useState('')
  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(''), 1500)
    return () => window.clearTimeout(timer)
  }, [copied])

  async function copy(name: string) {
    const ref = 'var(--' + name + ')'
    try {
      await navigator.clipboard.writeText(ref)
      setCopied(name)
    } catch {
      window.prompt('复制 CSS 引用', ref)
    }
  }

  const visible = groups
    .filter((group) => active === 'all' || active === group.id)
    .map((group) => ({
      ...group,
      tokens: group.tokens.filter(([name, ...details]) =>
        [group.title, shortTitles[group.id], group.id, 'var(--' + name + ')', ...details]
          .join(' ')
          .toLowerCase()
          .includes(query),
      ),
    }))
    .filter((group) => group.tokens.length)

  return (
    <>
      <h1 className="sr-only">设计变量</h1>
      <div className="mb-6 flex items-center gap-2">
        <nav aria-label="变量分类" className="hidden h-8 rounded-lg bg-muted p-[3px] lg:flex">
          {categories.map(({ id, title }) => (
            <button
              type="button"
              key={id}
              aria-pressed={active === id}
              onClick={() => setActive(id)}
              className="cursor-pointer rounded-md border border-transparent px-2 text-sm font-medium whitespace-nowrap text-muted-foreground hover:text-foreground aria-pressed:bg-background aria-pressed:text-foreground aria-pressed:shadow-sm xl:px-3 dark:aria-pressed:border-input dark:aria-pressed:bg-input/30"
            >
              {shortTitles[id] ?? title}
            </button>
          ))}
        </nav>
        <label className="relative flex h-8 shrink-0 items-center lg:hidden">
          <select
            aria-label="变量分类"
            className="h-full cursor-pointer appearance-none rounded-md border border-input bg-card pr-7 pl-2.5 text-sm focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
            value={active}
            onChange={(e) => setActive(e.target.value)}
          >
            {categories.map(({ id, title }) => (
              <option key={id} value={id}>
                {title}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-2 text-muted-foreground"
            size={14}
          />
        </label>
        <div className="ml-auto min-w-0 flex-1 sm:flex-none">{search}</div>
        <a
          className="icon-action border bg-card"
          href={designGuide}
          download="DESIGIN.md"
          aria-label="下载设计规范"
          title="下载 DESIGIN.md"
        >
          <Download size={16} />
        </a>
      </div>
      <div className="space-y-7">
        {!visible.length && (
          <p role="status" className="text-sm text-muted-foreground">
            没有匹配的变量
          </p>
        )}
        {visible.map(({ id, title, tokens }) => (
          <section key={id} aria-label={title}>
            <h2 className="mb-3 text-base font-medium">{title}</h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {tokens.map((token) => {
                const [name, usage, value, other] = token
                const current = dark && other ? other : value
                const label = id === 'shadow' ? usage : current.split(',')[0]
                const detail = other ? `浅色  ${value}\n深色  ${other}` : value
                return (
                  <button
                    type="button"
                    key={name}
                    data-token={name}
                    onClick={() => copy(name)}
                    title={`${usage}\n${detail}\n复制 var(--${name})`}
                    aria-label={`复制 var(--${name})`}
                    className="group relative flex min-w-0 cursor-pointer items-center gap-3 rounded-xl border bg-card px-3 py-3.5 text-left text-card-foreground transition-colors hover:bg-muted/40 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                  >
                    <span
                      className="relative grid size-10 shrink-0 place-items-center"
                      aria-hidden="true"
                    >
                      <Preview id={id} token={token} dark={dark} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <code
                        className={`block leading-5 font-medium break-words ${name.length > 24 ? 'text-xs tracking-tight' : 'text-[13px]'}`}
                      >
                        --{name}
                      </code>
                      <code className="mt-0.5 block truncate text-xs text-muted-foreground group-hover:pr-5 group-focus-visible:pr-5">
                        {copied === name ? '已复制' : label}
                      </code>
                    </span>
                    {copied === name ? (
                      <Check className="absolute right-3 bottom-3.5" size={14} />
                    ) : (
                      <Copy
                        className="absolute right-3 bottom-3.5 hidden text-muted-foreground group-hover:block group-focus-visible:block"
                        size={14}
                      />
                    )}
                  </button>
                )
              })}
            </div>
          </section>
        ))}
      </div>
      <span className="sr-only" role="status">
        {copied && '已复制 var(--' + copied + ')'}
      </span>
    </>
  )
}
