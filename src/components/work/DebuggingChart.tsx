import { useState } from 'react'
import { fabric } from '../../content/projects'

const { debugging } = fabric
const fills = ['bg-line-strong', 'bg-text', 'bg-accent']

export function DebuggingChart() {
  const [stage, setStage] = useState<number>(debugging.stages.length - 1)

  const fillFor = (index: number) => {
    const reachedAt = debugging.stages.findIndex(({ answered }) => index < answered)
    return reachedAt <= stage ? fills[reachedAt] : 'border border-line'
  }

  return (
    <div>
      <h4 className="text-heading font-medium">{debugging.title}</h4>
      <p className="mt-4 text-lg leading-relaxed text-muted">{debugging.body}</p>
      <div aria-hidden className="mt-9 grid grid-cols-10 gap-[3px]">
        {Array.from({ length: debugging.total }, (_, index) => (
          <span key={index} className={`h-7 transition-colors duration-300 ${fillFor(index)}`} />
        ))}
      </div>
      <ol className="mt-5">
        {debugging.stages.map(({ answered, title, detail }, index) => (
          <li key={title} className="border-b border-line">
            <button
              type="button"
              aria-pressed={stage === index}
              onClick={() => setStage(index)}
              className="group grid w-full grid-cols-[4.75rem_1fr] gap-x-3 py-4 text-left"
            >
              <span className="flex items-center gap-2 self-start font-mono text-sm leading-6 tabular-nums">
                <span aria-hidden className={`size-2.5 ${stage >= index ? fills[index] : 'border border-line-strong'}`} />
                {answered}/{debugging.total}
              </span>
              <span>
                <span className="block font-medium group-hover:text-accent">{title}</span>
                <span className="mt-0.5 block text-muted">{detail}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
      <p className="mt-6 text-sm text-muted">{debugging.note}</p>
    </div>
  )
}
