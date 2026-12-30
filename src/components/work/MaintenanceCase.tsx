import { maintenance } from '../../content/projects'
import { FlowDiagram } from '../ui/FlowDiagram'
import { Reveal } from '../ui/Reveal'
import { TicketField } from './TicketField'

export function MaintenanceCase() {
  return (
    <article id={maintenance.id} aria-labelledby="maintenance-title" className="theme-paper section-space">
      <div className="shell">
        <Reveal>
          <p className="text-lg font-medium text-accent">{maintenance.client}</p>
          <h3 id="maintenance-title" className="mt-3 text-display">
            {maintenance.title}
          </h3>
          <p className="mt-7 max-w-2xl text-heading">{maintenance.lede}</p>
        </Reveal>

        <div className="mt-16 grid gap-16 md:mt-24 lg:grid-cols-12 lg:gap-8">
          <Reveal className="space-y-6 text-lg leading-relaxed lg:col-span-6">
            {maintenance.story.map((paragraph) => (
              <p key={paragraph} className="max-w-[38rem]">
                {paragraph}
              </p>
            ))}
          </Reveal>
          <Reveal className="lg:col-span-5 lg:col-start-8">
            <TicketField />
          </Reveal>
        </div>

        <div className="mt-20 md:mt-28">
          <h4 className="mb-8 text-heading font-medium">{maintenance.flow.label}</h4>
          <FlowDiagram flow={maintenance.flow} />
        </div>

        <Reveal className="mt-20 border-t border-text pt-8 md:mt-28 lg:grid lg:grid-cols-12 lg:gap-8">
          <p className="text-muted lg:col-span-3">What I took from it</p>
          <p className="mt-3 max-w-4xl text-title font-medium lg:col-span-9 lg:mt-0">{maintenance.lesson}</p>
        </Reveal>
      </div>
    </article>
  )
}
