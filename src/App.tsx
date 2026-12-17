import { ArrowUpRight } from 'lucide-react'
import { examples } from './catalog'
import './index.css'

export default function App() {
  return (
    <main className="min-h-screen bg-neutral-50 px-4 py-7 sm:px-6 sm:py-10 dark:bg-neutral-950">
      <div className="mx-auto max-w-[1280px]">
        <header className="mb-6 flex items-center gap-3">
          <h1 className="text-2xl font-semibold tracking-tight">UI SDK</h1>
          <span className="text-sm text-neutral-500 dark:text-neutral-400" lang="zh-CN">
            {examples.length} 个组件
          </span>
        </header>
        <div className="grid gap-5 md:grid-cols-2 min-[72.5rem]:grid-cols-3">
          {examples.map(({ id, title, label, name, Example }) => (
            <section
              key={id}
              id={id}
              aria-labelledby={id + '-title'}
              data-round=""
              className="flex min-w-0 flex-col rounded-[14px] border border-neutral-200 bg-background shadow-xs last:col-span-full dark:border-neutral-800"
            >
              <div
                data-example={name}
                className="flex min-h-48 min-w-0 grow flex-col items-center justify-center overflow-x-auto px-4 py-8 text-foreground sm:px-5"
              >
                <div className="flex w-full max-w-full min-w-0 flex-col items-start gap-3">
                  <Example />
                </div>
              </div>
              <footer className="flex items-center gap-2.5 border-t border-neutral-200 px-5 py-3 dark:border-neutral-800">
                <h2 id={id + '-title'} className="font-semibold tracking-tight">
                  {title}
                </h2>
                <span lang="zh-CN" className="text-[13px] text-neutral-500 dark:text-neutral-400">
                  {label}
                </span>
                <a
                  className="ml-auto grid size-8 shrink-0 place-items-center text-neutral-500 hover:text-foreground dark:text-neutral-400"
                  href={`https://ui-sdk.dev/docs/react/components/${id}`}
                  aria-label={`${title} documentation`}
                  title="查看官方文档"
                  target="_blank"
                  rel="noreferrer"
                >
                  <ArrowUpRight size={18} />
                </a>
              </footer>
            </section>
          ))}
        </div>
      </div>
    </main>
  )
}
