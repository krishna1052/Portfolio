import { useLayoutEffect, useRef, useState } from 'react'

/** Draws a curve from each skill to the work it was used in. Wide layouts only. */
export function SkillLinks({ links }: { links: ReadonlyArray<readonly [skill: string, work: string]> }) {
  const svgRef = useRef<SVGSVGElement>(null)
  const [paths, setPaths] = useState<string[]>([])
  const key = links.map((link) => link.join('>')).join('|')

  useLayoutEffect(() => {
    const container = svgRef.current?.parentElement
    if (!container) return

    const measure = () => {
      const origin = container.getBoundingClientRect()
      const next = key.split('|').flatMap((link) => {
        const [skill, work] = link.split('>')
        const from = container.querySelector(`[data-skill="${skill}"]`)?.getBoundingClientRect()
        const to = container.querySelector(`[data-work="${work}"]`)?.getBoundingClientRect()
        if (!from || !to?.width) return []
        const onLeft = from.left < to.left
        const x1 = (onLeft ? from.right + 10 : from.left - 10) - origin.left
        const y1 = from.top + from.height / 2 - origin.top
        const x2 = (onLeft ? to.left : to.right) - origin.left
        const y2 = to.top + to.height / 2 - origin.top
        const bend = (x2 - x1) * 0.65
        return `M${x1} ${y1} C${x1 + bend} ${y1} ${x2 - bend} ${y2} ${x2} ${y2}`
      })
      setPaths(next)
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(container)
    return () => observer.disconnect()
  }, [key])

  return (
    <svg ref={svgRef} aria-hidden className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block">
      {paths.map((d) => (
        <path key={d} d={d} fill="none" strokeWidth={1.25} className="stroke-accent" />
      ))}
    </svg>
  )
}
