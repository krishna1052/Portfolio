import { heroField, person } from '../../content/person'
import { ExternalLink } from '../ui/ExternalLink'
import { ResumeLink } from '../ui/ResumeLink'
import { RetrievalField } from '../ui/RetrievalField'

function FieldCaption() {
  return (
    <div className="text-[0.8125rem] text-muted md:max-w-60 md:text-sm">
      <p>{heroField.caption}</p>
      <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 md:block">
        <li className="flex items-center gap-2">
          <span aria-hidden className="h-0.5 w-5 bg-accent" />
          {heroField.vector}
        </li>
        <li className="flex items-center gap-2">
          <span aria-hidden className="h-px w-5 bg-text" />
          {heroField.graph}
        </li>
      </ul>
    </div>
  )
}

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-svh flex-col pt-16 md:justify-end md:pt-0">
      <div className="relative h-[27svh] min-h-48 touch-pan-y md:absolute md:inset-0 md:h-auto">
        <RetrievalField className="absolute inset-0" />
      </div>

      <div className="shell relative pb-10 pt-3 md:pb-14 md:pt-40">
        <div className="mb-6 md:hidden">
          <FieldCaption />
        </div>
        <h1 className="text-display">
          {person.nameLines.map((line, index) => (
            <span key={line} className="line-mask">
              <span style={{ animationDelay: `${index * 90}ms` }}>{line} </span>
            </span>
          ))}
        </h1>
        <div className="mt-7 flex items-end justify-between gap-10 md:mt-9">
          <div className="fade-up max-w-2xl" style={{ animationDelay: '250ms' }}>
            <p className="text-heading font-medium">{person.headline}</p>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">{person.intro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="inline-flex min-h-11 items-center rounded-md bg-text px-5 font-medium text-bg transition-colors hover:bg-accent"
              >
                See my work
              </a>
              <ResumeLink />
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-x-6">
              <ExternalLink href={person.linkedin}>LinkedIn</ExternalLink>
              <ExternalLink href={person.github}>GitHub</ExternalLink>
              <a href={`mailto:${person.email}`} className="link-line inline-flex min-h-11 items-center">
                {person.email}
              </a>
            </div>
          </div>
          <div className="hidden shrink-0 md:block">
            <FieldCaption />
          </div>
        </div>
      </div>
    </section>
  )
}
