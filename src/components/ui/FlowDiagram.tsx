import { Play } from 'lucide-react'
import { useInView } from 'motion/react'
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type PointerEvent, type RefObject } from 'react'
import type { Flow, FlowNode, Point } from '../../content/types'
import { useMediaQuery, usePrefersReducedMotion } from '../../hooks/useMediaQuery'

const STEP_MS = 520

interface Size {
  width: number
  height: number
}

const centre = ([column, row]: Point, [columns, rows]: Point, { width, height }: Size) => ({
  x: ((column + 0.5) / columns) * width,
  y: ((row + 0.5) / rows) * height,
})

/** A curve between two nodes, and the position and angle of the arrow at its midpoint. */
function edgeGeometry(from: Point, to: Point, grid: Point, size: Size, vertical: boolean) {
  const a = centre(from, grid, size)
  const b = centre(to, grid, size)
  const midX = (a.x + b.x) / 2
  const midY = (a.y + b.y) / 2
  const [dx, dy] = [b.x - a.x, b.y - a.y]
  const angle = (vertical ? Math.atan2(dy, 2 * dx) : Math.atan2(2 * dy, dx)) * (180 / Math.PI)
  return {
    path: vertical
      ? `M${a.x} ${a.y} C${a.x} ${midY} ${b.x} ${midY} ${b.x} ${b.y}`
      : `M${a.x} ${a.y} C${midX} ${a.y} ${midX} ${b.y} ${b.x} ${b.y}`,
    arrow: `translate(${midX} ${midY}) rotate(${angle})`,
  }
}

function useElementSize(ref: RefObject<HTMLElement | null>): Size {
  const [size, setSize] = useState<Size>({ width: 0, height: 0 })
  useLayoutEffect(() => {
    const element = ref.current
    if (!element) return
    const measure = () => setSize({ width: element.clientWidth, height: element.clientHeight })
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref])
  return size
}

/** Lights nodes up in order, once when first seen and again on request. */
function useTrace(lastStep: number, inView: boolean) {
  const reducedMotion = usePrefersReducedMotion()
  const [step, setStep] = useState<number | null>(null)
  const played = useRef(false)

  const start = useCallback(() => setStep(0), [])
  const stop = useCallback(() => setStep(null), [])

  useEffect(() => {
    if (!inView || played.current || reducedMotion) return
    played.current = true
    setStep(0)
  }, [inView, reducedMotion])

  useEffect(() => {
    if (step === null) return
    const finished = step >= lastStep
    const timer = setTimeout(() => setStep(finished ? null : step + 1), finished ? 1400 : STEP_MS)
    return () => clearTimeout(timer)
  }, [step, lastStep])

  return { step, start, stop }
}

export function FlowDiagram({ flow }: { flow: Flow }) {
  const wide = useMediaQuery('(min-width: 900px)')
  const containerRef = useRef<HTMLDivElement>(null)
  const size = useElementSize(containerRef)
  const inView = useInView(containerRef, { once: true, amount: 0.5 })
  const { step, start, stop } = useTrace(Math.max(...flow.nodes.map((node) => node.step)), inView)
  const [pinned, setPinned] = useState<string | null>(null)
  const [hovered, setHovered] = useState<string | null>(null)

  const grid = wide ? flow.grid : flow.gridNarrow
  const position = (node: FlowNode) => (wide ? node.at : node.atNarrow)
  const byId = new Map(flow.nodes.map((node) => [node.id, node]))
  const focusId = hovered ?? pinned
  const focus = focusId ? byId.get(focusId) : undefined

  const nodeActive = (node: FlowNode) => (focusId ? node.id === focusId : step !== null && node.step <= step)
  const edgeActive = (from: string, to: string) =>
    focusId ? from === focusId || to === focusId : step !== null && (byId.get(to)?.step ?? 0) <= step

  const onHover = (id: string | null) => (event: PointerEvent) => {
    if (event.pointerType === 'mouse') setHovered(id)
  }

  return (
    <div>
      <div
        ref={containerRef}
        role="group"
        aria-label={`Diagram: ${flow.label}`}
        className="relative"
        style={{ height: `${grid[1] * (wide ? 7.25 : 5.75)}rem` }}
      >
        <svg aria-hidden className="absolute inset-0 h-full w-full">
          {flow.edges.map(([from, to]) => {
            const source = byId.get(from)
            const target = byId.get(to)
            if (!source || !target) return null
            const active = edgeActive(from, to)
            const { path, arrow } = edgeGeometry(position(source), position(target), grid, size, !wide)
            return (
              <g
                key={`${from}-${to}`}
                fill="none"
                strokeWidth={active ? 2 : 1}
                className={`transition-[stroke] duration-300 ${active ? 'stroke-accent' : 'stroke-line-strong'}`}
              >
                <path d={path} />
                <path d="M-4 -4.5 L2 0 L-4 4.5" strokeWidth={1.5} transform={arrow} />
              </g>
            )
          })}
        </svg>
        {flow.nodes.map((node) => {
          const { x, y } = centre(position(node), grid, { width: 100, height: 100 })
          const active = nodeActive(node)
          return (
            <button
              key={node.id}
              type="button"
              aria-pressed={pinned === node.id}
              onPointerEnter={onHover(node.id)}
              onPointerLeave={onHover(null)}
              onClick={() => {
                stop()
                setPinned((current) => (current === node.id ? null : node.id))
              }}
              className={`absolute flex min-h-14 w-[min(9.75rem,47%)] -translate-x-1/2 -translate-y-1/2 flex-col justify-center rounded-md border bg-raised px-3 py-2 text-left leading-tight transition-colors duration-300 min-[900px]:w-[min(9.75rem,14.6%)] min-[900px]:min-w-32 ${
                active ? 'border-accent' : 'border-line-strong hover:border-text'
              }`}
              style={{ left: `${x}%`, top: `${y}%` }}
            >
              <span className="text-[0.9375rem] font-medium">{node.label}</span>
              {node.tech && <span className="mt-0.5 text-[0.8125rem] text-muted">{node.tech}</span>}
            </button>
          )
        })}
      </div>

      <div className="mt-6 flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-start sm:justify-between sm:gap-10">
        <p aria-live="polite" className="min-h-[5.25rem] max-w-2xl sm:min-h-14">
          {focus ? (
            <>
              <strong className="font-medium">{focus.label}.</strong> <span className="text-muted">{focus.detail}</span>
            </>
          ) : (
            <span className="text-muted">{flow.summary} Select any part to see what it does.</span>
          )}
        </p>
        <button
          type="button"
          onClick={() => {
            setPinned(null)
            start()
          }}
          className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-md border border-line-strong px-4 font-medium transition-colors hover:border-text"
        >
          <Play aria-hidden size={14} />
          Trace the path
        </button>
      </div>
    </div>
  )
}
