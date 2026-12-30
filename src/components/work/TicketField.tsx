import { useInView } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { maintenance } from '../../content/projects'

const { tickets } = maintenance

/** Spreads the remaining dots irregularly across the grid. 37 is coprime with 100, so none repeat. */
const remaining = new Set(Array.from({ length: tickets.remaining }, (_, index) => (index * 37 + 13) % 100))

const options = [
  { value: false, label: tickets.withoutLabel },
  { value: true, label: tickets.withLabel },
]

function dotStyle(validated: boolean, cleared: boolean) {
  if (cleared) return 'scale-50 border-line-strong bg-transparent'
  return validated ? 'border-accent bg-accent' : 'border-text bg-text'
}

export function TicketField() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const [validated, setValidated] = useState(false)
  const touched = useRef(false)

  useEffect(() => {
    if (!inView) return
    const timer = setTimeout(() => {
      if (!touched.current) setValidated(true)
    }, 1100)
    return () => clearTimeout(timer)
  }, [inView])

  const choose = (value: boolean) => {
    touched.current = true
    setValidated(value)
  }

  return (
    <figure ref={ref}>
      <figcaption className="text-xl font-medium tracking-tight">{tickets.title}</figcaption>
      <div
        role="group"
        aria-label={tickets.title}
        className="mt-5 grid grid-cols-2 rounded-md border border-line-strong p-1"
      >
        {options.map(({ value, label }) => (
          <button
            key={label}
            type="button"
            aria-pressed={validated === value}
            onClick={() => choose(value)}
            className={`min-h-11 rounded-[3px] px-2 text-[0.9375rem] font-medium transition-colors ${
              validated === value ? 'bg-text text-bg' : 'text-muted hover:text-text'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <div aria-hidden className="mt-7 grid grid-cols-10 gap-y-3.5 sm:gap-y-4">
        {Array.from({ length: 100 }, (_, index) => (
          <span
            key={index}
            className={`size-3 justify-self-center rounded-full border transition-all duration-500 sm:size-3.5 ${dotStyle(
              validated,
              validated && !remaining.has(index),
            )}`}
            style={{ transitionDelay: `${((index * 37) % 100) * 7}ms` }}
          />
        ))}
      </div>
      <p aria-live="polite" className="mt-7 min-h-12 text-muted">
        {validated ? tickets.with : tickets.without}
      </p>
    </figure>
  )
}
