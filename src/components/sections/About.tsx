import portraitLarge from '../../assets/portrait-1040.webp'
import portraitSmall from '../../assets/portrait-560.webp'
import { about } from '../../content/person'
import { Reveal } from '../ui/Reveal'

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-space border-t border-line">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-x-8">
        <Reveal className="lg:col-span-5">
          <img
            src={portraitLarge}
            srcSet={`${portraitSmall} 560w, ${portraitLarge} 1040w`}
            sizes="(min-width: 64rem) 34rem, 90vw"
            width={1040}
            height={1186}
            loading="lazy"
            decoding="async"
            alt={about.portraitAlt}
            className="h-auto w-full max-w-md rounded-md lg:max-w-none"
          />
        </Reveal>
        <div className="lg:col-span-6 lg:col-start-7 lg:self-end">
          <Reveal>
            <h2 id="about-title" className="text-title">
              {about.statement}
            </h2>
          </Reveal>
          <Reveal className="mt-10 max-w-xl space-y-5 text-lg leading-relaxed text-muted" delay={0.08}>
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
