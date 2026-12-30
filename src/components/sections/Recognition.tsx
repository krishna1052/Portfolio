import xconfLarge from '../../assets/xconf-1200.webp'
import xconfSmall from '../../assets/xconf-640.webp'
import { courses, education, hackathons, speaking } from '../../content/recognition'
import { Reveal } from '../ui/Reveal'

function Speaking() {
  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
      <Reveal className="lg:order-2 lg:col-span-6 lg:col-start-7">
        <img
          src={xconfLarge}
          srcSet={`${xconfSmall} 640w, ${xconfLarge} 1200w`}
          sizes="(min-width: 64rem) 40rem, 90vw"
          width={1200}
          height={1600}
          loading="lazy"
          decoding="async"
          alt={speaking.photoAlt}
          className="aspect-[4/5] h-auto w-full rounded-md object-cover object-bottom"
        />
      </Reveal>
      <Reveal className="lg:col-span-5 lg:self-end">
        <h2 id="recognition-title" className="text-title">
          {speaking.title}
        </h2>
        <p className="mt-7 text-lede">{speaking.body}</p>
        <p className="mt-5 text-muted">{speaking.event}</p>
      </Reveal>
    </div>
  )
}

function Hackathons() {
  return (
    <Reveal className="mt-24 md:mt-36">
      <h3 className="text-heading">Hackathons</h3>
      <ul className="mt-6 border-b border-line">
        {hackathons.map(({ year, result, title, detail }) => (
          <li key={title} className="grid gap-2 border-t border-line py-7 lg:grid-cols-12 lg:gap-8">
            <p className="text-xl font-medium tracking-tight lg:col-span-5">
              {title} <span className="font-normal text-muted">{year}</span>
            </p>
            <p className={`lg:col-span-2 ${result.includes('place') ? 'text-accent' : 'text-muted'}`}>{result}</p>
            <p className="max-w-xl text-muted lg:col-span-5">{detail}</p>
          </li>
        ))}
      </ul>
    </Reveal>
  )
}

function Learning() {
  return (
    <div className="mt-20 grid gap-16 lg:grid-cols-12 lg:gap-8">
      <Reveal className="lg:col-span-5">
        <h3 className="text-heading">Education</h3>
        <p className="mt-6 text-xl font-medium tracking-tight">{education.degree}</p>
        <p className="mt-2 text-muted">{education.school}</p>
        <p className="mt-1 text-muted">
          {education.year}, {education.grade}
        </p>
      </Reveal>
      <Reveal className="lg:col-span-7">
        <h3 className="text-heading">Courses and training</h3>
        <ul className="mt-6">
          {courses.map(({ year, title, by }) => (
            <li key={title} className="grid grid-cols-[4rem_1fr] border-t border-line py-4">
              <span className="font-mono text-sm leading-6 text-muted">{year}</span>
              <span>
                {title}, <span className="text-muted">{by}</span>
              </span>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  )
}

export function Recognition() {
  return (
    <section id="recognition" aria-labelledby="recognition-title" className="section-space border-t border-line">
      <div className="shell">
        <Speaking />
        <Hackathons />
        <Learning />
      </div>
    </section>
  )
}
