import { useLayoutEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router'
import { ChevronRight } from 'lucide-react'
import { templates } from './catalog'

export function Playground({ query }: { query: string }) {
  const visible = templates.filter(
    ({ title, id }) => title.toLowerCase().includes(query) || id.includes(query),
  )
  if (!visible.length) {
    return (
      <p role="status" className="text-sm text-muted-foreground">
        没有匹配的模板
      </p>
    )
  }

  return (
    <ul className="divide-y rounded-xl border bg-card text-card-foreground">
      {visible.map(({ id, title, Icon }) => (
        <li key={id} className="first:rounded-t-xl last:rounded-b-xl">
          <Link
            to={`/playground/${id}`}
            className="flex items-center gap-3 rounded-[inherit] p-4 text-sm font-medium hover:bg-muted"
          >
            <Icon size="var(--icon-md)" />
            {title}
            <ChevronRight className="ml-auto text-muted-foreground" size="var(--icon-md)" />
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function TemplatePage() {
  const { templateId } = useParams()
  const template = templates.find(({ id }) => id === templateId)
  useLayoutEffect(() => {
    if (!template) return
    document.body.scrollTo(0, 0)
    const previousTitle = document.title
    document.title = template.title
    return () => {
      document.title = previousTitle
    }
  }, [template])

  if (!template) return <Navigate to="/playground" replace />
  const { Page, title } = template
  return <Page title={title} />
}
