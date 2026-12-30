import * as m from 'motion/react-m'
import { modernization } from '../../content/projects'
import { Reveal } from '../ui/Reveal'

const { harness, foundations } = modernization

function HarnessSteps() {
  return (
    <ol className="mt-10 grid gap-x-6 sm:grid-cols-2 lg:grid-cols-4">
      {harness.steps.map(({ label, tech, detail }, index) => (
        <li key={label} className="relative pb-9 pt-5">
          <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-line-strong">
            <m.div
              className="h-0.5 origin-left bg-accent"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: index * 0.45, ease: 'easeInOut' }}
            />
          </div>
          <p className="text-xl font-medium tracking-tight">{label}</p>
          <p className="mt-1 font-mono text-sm text-muted">{tech}</p>
          <p className="mt-4 max-w-64 text-muted">{detail}</p>
        </li>
      ))}
    </ol>
  )
}

export function ModernizationCase() {
  return (
    <article id={modernization.id} aria-labelledby="modernization-title" className="shell section-space">
      <Reveal className="max-w-3xl">
        <h3 id="modernization-title" className="text-title">
          {modernization.title}
        </h3>
        <p className="mt-6 text-lede">{modernization.lede}</p>
      </Reveal>

      <Reveal className="mt-16 md:mt-20">
        <h4 className="text-heading font-medium">{harness.title}</h4>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">{harness.body}</p>
        <HarnessSteps />
      </Reveal>

      <Reveal className="mt-12 grid gap-6 md:mt-16 lg:grid-cols-12 lg:gap-8">
        <h4 className="text-heading font-medium lg:col-span-5">{foundations.title}</h4>
        <dl className="lg:col-span-7">
          {foundations.items.map(({ term, detail }) => (
            <div key={term} className="grid gap-1 border-t border-line py-5 sm:grid-cols-[12rem_1fr]">
              <dt className="font-medium">{term}</dt>
              <dd className="text-muted">{detail}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </article>
  )
}
