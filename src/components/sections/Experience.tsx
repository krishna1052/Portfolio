import { useScroll } from 'motion/react'
import * as m from 'motion/react-m'
import { useRef } from 'react'
import { roles } from '../../content/experience'
import type { Role, Workstream } from '../../content/types'
import { Disclosure } from '../ui/Disclosure'
import { Reveal } from '../ui/Reveal'

function WorkstreamItem({ item, defaultOpen }: { item: Workstream; defaultOpen: boolean }) {
  return (
    <Disclosure title={item.title} summary={item.summary} defaultOpen={defaultOpen}>
      <ul className="max-w-2xl space-y-2.5">
        {item.details.map((detail) => (
          <li
            key={detail}
            className="relative pl-5 before:absolute before:left-0 before:top-[0.75em] before:h-px before:w-2.5 before:bg-line-strong"
          >
            {detail}
          </li>
        ))}
      </ul>
      {item.tech.length > 0 && <p className="mt-5 font-mono text-sm text-muted">{item.tech.join(', ')}</p>}
      {item.href && (
        <a href={item.href} className="link-line mt-3 inline-flex min-h-11 items-center">
          Read the case study<span className="sr-only">: {item.title}</span>
        </a>
      )}
    </Disclosure>
  )
}

function RoleEntry({ role, current }: { role: Role; current: boolean }) {
  return (
    <li className="relative grid gap-6 pl-8 md:pl-12 lg:grid-cols-12 lg:gap-8 lg:pl-16">
      <span
        aria-hidden
        className={`absolute -left-[5px] top-1 size-[11px] rounded-full ${current ? 'bg-accent' : 'bg-text'}`}
      />
      <Reveal className="lg:col-span-4">
        <p className="font-mono text-sm text-muted">
          {role.start} – {role.end}
        </p>
        <h3 className="mt-2 text-heading">{role.title}</h3>
        <p className="mt-1 text-muted">
          {role.organisation}, {role.location}
        </p>
      </Reveal>
      <Reveal className="lg:col-span-8">
        <p className="mb-8 max-w-2xl text-lede">{role.summary}</p>
        {role.workstreams.map((item, index) => (
          <WorkstreamItem key={item.title} item={item} defaultOpen={current && index === 0} />
        ))}
      </Reveal>
    </li>
  )
}

export function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ['start 65%', 'end 65%'] })

  return (
    <section id="experience" aria-labelledby="experience-title" className="section-space border-t border-line">
      <div className="shell">
        <Reveal>
          <h2 id="experience-title" className="text-title">
            Experience
          </h2>
        </Reveal>
        <div ref={timelineRef} className="relative mt-14 ml-1.5 md:mt-20">
          <div aria-hidden className="absolute inset-y-0 left-0 w-px bg-line">
            <m.div className="h-full w-px origin-top bg-accent" style={{ scaleY: scrollYProgress }} />
          </div>
          <ol className="space-y-20 md:space-y-28">
            {roles.map((role, index) => (
              <RoleEntry key={role.title} role={role} current={index === 0} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
