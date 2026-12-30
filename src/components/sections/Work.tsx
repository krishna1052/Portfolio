import { ArrowDown } from 'lucide-react'
import { capstone, workIndex } from '../../content/projects'
import { Reveal } from '../ui/Reveal'
import { FabricCase } from '../work/FabricCase'
import { MaintenanceCase } from '../work/MaintenanceCase'
import { ModernizationCase } from '../work/ModernizationCase'

function WorkIndex() {
  return (
    <ul className="mt-12 border-b border-line md:mt-16">
      {workIndex.map((item) => (
        <li key={item.href} className="border-t border-line">
          <a href={item.href} className="group grid gap-1 py-6 md:grid-cols-12 md:items-baseline md:gap-8">
            <span className="text-heading font-medium transition-colors group-hover:text-accent md:col-span-6">
              {item.title}
            </span>
            <span className="text-lg text-muted md:col-span-5">{item.result}</span>
            <ArrowDown
              aria-hidden
              size={20}
              className="hidden justify-self-end text-muted transition-transform group-hover:translate-y-1 md:block"
            />
          </a>
        </li>
      ))}
    </ul>
  )
}

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="border-t border-line">
      <div className="shell pt-[clamp(5.5rem,12vw,11rem)]">
        <Reveal>
          <h2 id="work-title" className="text-title">
            Selected work
          </h2>
          <WorkIndex />
        </Reveal>
      </div>
      <FabricCase />
      <MaintenanceCase />
      <ModernizationCase />
      <div className="shell pb-[clamp(5.5rem,12vw,11rem)]">
        <Reveal className="grid gap-4 border-t border-line pt-8 lg:grid-cols-12 lg:gap-8">
          <h3 className="text-heading lg:col-span-5">
            {capstone.title} <span className="font-normal text-muted">{capstone.year}</span>
          </h3>
          <p className="max-w-2xl text-lg leading-relaxed text-muted lg:col-span-7">{capstone.body}</p>
        </Reveal>
      </div>
    </section>
  )
}
