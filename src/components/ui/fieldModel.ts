export interface FieldNode {
  x: number
  y: number
}

export interface Field {
  nodes: FieldNode[]
  edges: Array<[number, number]>
}

export interface Retrieval {
  vector: Set<number>
  graphEdges: Set<number>
  graphNodes: Set<number>
}

const NEIGHBOURS = 5

function seededRandom(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) >>> 0
    return seed / 4294967296
  }
}

/** The areas kept clear for the hero text and caption, in 0–1 coordinates. */
export function isClear(x: number, y: number, narrow: boolean, textTop: number) {
  if (narrow) return y > 0.96
  return y > 0.79 || (y > textTop && x < 0.67)
}

/** Builds clustered points, like an embedding space, joined by a sparse graph. */
export function createField(width: number, height: number, narrow: boolean, textTop: number): Field {
  const random = seededRandom(narrow ? 11 : 29)
  const aspect = width / height
  const count = narrow ? 54 : 120
  const centres = Array.from({ length: narrow ? 6 : 11 }, () => ({ x: random(), y: random() }))
  const nodes: FieldNode[] = []

  for (let attempt = 0; nodes.length < count && attempt < 6000; attempt++) {
    const centre = centres[attempt % centres.length]
    const angle = random() * Math.PI * 2
    const radius = Math.sqrt(-2 * Math.log(1 - random() * 0.99)) * 0.1
    const x = centre.x + (Math.cos(angle) * radius) / Math.min(aspect, 1.4)
    const y = centre.y + Math.sin(angle) * radius * 1.3
    if (x < 0.02 || x > 0.98 || y < 0.1 || y > 0.95 || isClear(x, y, narrow, textTop)) continue
    const crowded = nodes.some((node) => Math.hypot((node.x - x) * width, (node.y - y) * height) < (narrow ? 17 : 26))
    if (!crowded) nodes.push({ x, y })
  }

  const edges: Array<[number, number]> = []
  nodes.forEach((node, index) => {
    if (random() < 0.3) return
    const ranked = nodes
      .map((other, otherIndex) => ({ otherIndex, d: Math.hypot((other.x - node.x) * aspect, other.y - node.y) }))
      .sort((a, b) => a.d - b.d)
    // Skip the closest nodes: a graph is useful because it links things that are not similar.
    const target = ranked[7 + Math.floor(random() * 9)]
    if (target) edges.push([index, target.otherIndex])
  })
  return { nodes, edges }
}

export function retrieve(field: Field, query: FieldNode, aspect: number): Retrieval {
  const vector = new Set(
    field.nodes
      .map((node, index) => ({ index, d: Math.hypot((node.x - query.x) * aspect, node.y - query.y) }))
      .sort((a, b) => a.d - b.d)
      .slice(0, NEIGHBOURS)
      .map(({ index }) => index),
  )
  const graphEdges = new Set<number>()
  const graphNodes = new Set<number>()
  field.edges.forEach(([from, to], index) => {
    if (vector.has(from) === vector.has(to)) return
    graphEdges.add(index)
    graphNodes.add(vector.has(from) ? to : from)
  })
  return { vector, graphEdges, graphNodes }
}
