import { fabric } from '../../content/projects'

const { retrieval } = fabric

export function RetrievalChart() {
  return (
    <div>
      <h4 className="text-heading font-medium">{retrieval.title}</h4>
      <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">{retrieval.body}</p>
      <ul className="mt-9 space-y-7">
        {retrieval.strategies.map(({ id, name, found, latency }) => {
          const best = id === 'hybrid'
          return (
            <li key={id}>
              <div className="flex items-baseline justify-between gap-4">
                <span className={best ? 'font-medium' : 'text-muted'}>{name}</span>
                <span className="font-mono text-sm tabular-nums">
                  {found}/{retrieval.total}
                  <span className="ml-4 inline-block w-16 text-right text-muted">{latency} ms</span>
                </span>
              </div>
              <div aria-hidden className="mt-2.5 flex gap-[3px]">
                {Array.from({ length: retrieval.total }, (_, index) => (
                  <span
                    key={index}
                    className={`h-7 flex-1 ${
                      index >= found ? 'border border-line' : best ? 'bg-accent' : 'bg-line-strong'
                    }`}
                  />
                ))}
              </div>
            </li>
          )
        })}
      </ul>
      <p className="mt-6 max-w-xl text-sm text-muted">{retrieval.note}</p>
    </div>
  )
}
