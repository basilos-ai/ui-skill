import { examples } from './catalog'
import './index.css'

export default function App() {
  return (
    <article className="w-full xl:mx-auto xl:max-w-2xl min-[100rem]:max-w-3xl px-6 pt-8 pb-24 sm:px-8 lg:px-10 lg:pt-10">
      {examples.map(({ id, title, name, Example }) => (
        <section key={id} id={id} aria-labelledby={id + '-title'}>
          <h2 id={id + '-title'}>{title}</h2>
          <div
            data-example={name}
            className="flex min-w-0 flex-1 flex-col items-center justify-center overflow-x-auto px-6 text-foreground sm:px-10 min-h-56 py-12"
          >
            <div className="flex w-full max-w-full min-w-0 flex-col items-start gap-3">
              <Example />
            </div>
          </div>
        </section>
      ))}
    </article>
  )
}
