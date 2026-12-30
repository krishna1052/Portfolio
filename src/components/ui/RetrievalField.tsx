import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery'
import { createField, isClear, retrieve, type Field, type FieldNode, type Retrieval } from './fieldModel'

const INTRO_MS = 5200
const INTRO_PATH = {
  wide: [{ x: 0.56, y: 0.16 }, { x: 0.8, y: 0.24 }, { x: 0.92, y: 0.5 }, { x: 0.83, y: 0.52 }],
  narrow: [{ x: 0.2, y: 0.35 }, { x: 0.75, y: 0.3 }, { x: 0.55, y: 0.6 }],
}

const smooth = (t: number) => t * t * (3 - 2 * t)

function pointOnPath(path: FieldNode[], progress: number): FieldNode {
  const scaled = Math.min(progress, 0.9999) * (path.length - 1)
  const index = Math.floor(scaled)
  const t = smooth(scaled - index)
  const [a, b] = [path[index], path[index + 1]]
  return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t }
}

/**
 * A working nearest-neighbour search. The pointer is the query, and graph edges
 * from the matches bring in nodes that similarity alone would miss.
 * It draws only while something is changing.
 */
export function RetrievalField({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    const host = canvas?.closest('section')
    const context = canvas?.getContext('2d')
    if (!canvas || !host || !context) return

    const styles = getComputedStyle(document.documentElement)
    const color = (name: string) => styles.getPropertyValue(`--color-${name}`).trim()
    const palette = { text: color('text'), accent: color('accent'), idle: color('line-strong'), bg: color('bg') }

    let width = 0
    let height = 0
    let narrow = false
    let textTop = 0
    let field: Field = { nodes: [], edges: [] }
    let result: Retrieval = { vector: new Set(), graphEdges: new Set(), graphNodes: new Set() }
    let query: FieldNode = { x: 0, y: 0 }
    let target: FieldNode = query
    let nodeLevel: number[] = []
    let edgeLevel: number[] = []
    let introStart: number | null = null
    let frame = 0

    const line = (a: FieldNode, b: FieldNode, stroke: string, alpha: number, thickness: number) => {
      context.globalAlpha = alpha
      context.strokeStyle = stroke
      context.lineWidth = thickness
      context.beginPath()
      context.moveTo(a.x * width, a.y * height)
      context.lineTo(b.x * width, b.y * height)
      context.stroke()
    }
    const dot = (p: FieldNode, radius: number, fill: string, alpha: number) => {
      context.globalAlpha = alpha
      context.fillStyle = fill
      context.beginPath()
      context.arc(p.x * width, p.y * height, radius, 0, Math.PI * 2)
      context.fill()
    }

    const draw = (now: number) => {
      frame = 0
      let moving = false

      if (introStart !== null) {
        const progress = (now - introStart) / INTRO_MS
        target = pointOnPath(narrow ? INTRO_PATH.narrow : INTRO_PATH.wide, Math.max(0, progress))
        if (progress >= 1) introStart = null
        moving = true
      }

      const ease = reducedMotion ? 1 : 0.22
      query = { x: query.x + (target.x - query.x) * ease, y: query.y + (target.y - query.y) * ease }
      if (Math.hypot(target.x - query.x, target.y - query.y) > 0.0005) moving = true
      result = retrieve(field, query, width / height)

      const approach = (levels: number[], index: number, goal: number) => {
        const next = levels[index] + (goal - levels[index]) * (reducedMotion ? 1 : 0.14)
        if (Math.abs(goal - next) > 0.01) moving = true
        levels[index] = next
      }
      field.nodes.forEach((_, i) => approach(nodeLevel, i, result.vector.has(i) || result.graphNodes.has(i) ? 1 : 0))
      field.edges.forEach((_, i) => approach(edgeLevel, i, result.graphEdges.has(i) ? 1 : 0))

      context.clearRect(0, 0, width, height)
      field.edges.forEach(([from, to], i) => {
        line(field.nodes[from], field.nodes[to], palette.idle, 0.5, 0.75)
        if (edgeLevel[i] > 0.02) line(field.nodes[from], field.nodes[to], palette.text, edgeLevel[i] * 0.75, 1)
      })
      result.vector.forEach((i) => line(query, field.nodes[i], palette.accent, nodeLevel[i], 1.5))
      field.nodes.forEach((node, i) => {
        dot(node, 2.4, palette.idle, 1)
        if (nodeLevel[i] > 0.02) {
          dot(node, 2.4 + nodeLevel[i] * 1.8, result.vector.has(i) ? palette.accent : palette.text, nodeLevel[i])
        }
      })
      dot(query, 9, palette.bg, 1)
      dot(query, 6.5, palette.accent, 1)
      context.globalAlpha = 1

      if (moving) schedule()
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw)
    }

    const resize = () => {
      const bounds = canvas.getBoundingClientRect()
      if (!bounds.width || !bounds.height) return
      width = bounds.width
      height = bounds.height
      narrow = width < 768
      const heading = host.querySelector('h1')?.getBoundingClientRect()
      textTop = heading ? (heading.top - bounds.top - 24) / height : 0
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      field = createField(width, height, narrow, textTop)
      nodeLevel = field.nodes.map(() => 0)
      edgeLevel = field.edges.map(() => 0)
      const path = narrow ? INTRO_PATH.narrow : INTRO_PATH.wide
      if (introStart === null) query = target = path[path.length - 1]
      schedule()
    }

    const placeQuery = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect()
      const x = (event.clientX - bounds.left) / bounds.width
      const y = (event.clientY - bounds.top) / bounds.height
      if (x < 0 || x > 1 || y < 0.05 || y > 1 || isClear(x, y, narrow, textTop)) return
      introStart = null
      target = { x, y }
      schedule()
    }

    resize()
    if (!reducedMotion) {
      introStart = performance.now() + 500
      query = target = (narrow ? INTRO_PATH.narrow : INTRO_PATH.wide)[0]
    }

    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    host.addEventListener('pointermove', placeQuery)
    host.addEventListener('pointerdown', placeQuery)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      host.removeEventListener('pointermove', placeQuery)
      host.removeEventListener('pointerdown', placeQuery)
    }
  }, [reducedMotion])

  return <canvas ref={canvasRef} aria-hidden className={`block h-full w-full ${className}`} />
}
