import { beyond } from '../../content/person'
import { Reveal } from '../ui/Reveal'

export function Beyond() {
  return (
    <section aria-labelledby="beyond-title" className="section-space border-t border-line">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <h2 id="beyond-title" className="text-heading">
              {beyond.title}
            </h2>
            <p className="mt-4 max-w-sm text-muted">{beyond.intro}</p>
          </div>
        </div>
        <ul className="space-y-14 md:space-y-20 lg:col-span-8">
          {beyond.questions.map(({ question, context }) => (
            <li key={question}>
              <Reveal>
                <h3 className="text-title">{question}</h3>
                <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">{context}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
