import { useState } from 'react'
import { fabric } from '../../content/projects'
import { FlowDiagram } from '../ui/FlowDiagram'
import { Reveal } from '../ui/Reveal'
import { DebuggingChart } from './DebuggingChart'
import { RetrievalChart } from './RetrievalChart'

function Architecture() {
  const [activeId, setActiveId] = useState(fabric.flows[0].id)
  const flow = fabric.flows.find(({ id }) => id === activeId) ?? fabric.flows[0]

  return (
    <div className="mt-14 md:mt-20">
      <div role="group" aria-label="Choose a diagram" className="mb-6 flex gap-x-8 border-b border-line">
        {fabric.flows.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={id === activeId}
            onClick={() => setActiveId(id)}
            className={`-mb-px min-h-12 border-b-2 py-2 text-left font-medium transition-colors ${
              id === activeId ? 'border-accent' : 'border-transparent text-muted hover:text-text'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <FlowDiagram key={flow.id} flow={flow} />
    </div>
  )
}

export function FabricCase() {
  return (
    <article id={fabric.id} aria-labelledby="fabric-title" className="shell section-space">
      <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
        <h3 id="fabric-title" className="text-title lg:col-span-6">
          {fabric.title}
        </h3>
        <div className="lg:col-span-5 lg:col-start-8">
          <p className="text-lede">{fabric.lede}</p>
          <p className="mt-3 text-muted">{fabric.role}</p>
        </div>
      </Reveal>

      <Architecture />

      <div className="mt-20 grid gap-20 md:mt-28 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-6">
          <RetrievalChart />
        </Reveal>
        <Reveal className="lg:col-span-5 lg:col-start-8">
          <DebuggingChart />
        </Reveal>
      </div>

      <Reveal className="mt-20 grid gap-3 border-t border-line pt-8 lg:grid-cols-12 lg:gap-8">
        <h4 className="text-xl font-medium tracking-tight lg:col-span-5">{fabric.production.title}</h4>
        <p className="max-w-2xl text-lg leading-relaxed text-muted lg:col-span-7">{fabric.production.body}</p>
      </Reveal>
    </article>
  )
}
