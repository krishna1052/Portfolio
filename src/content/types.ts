export type WorkId =
  | 'fabric'
  | 'maintenance'
  | 'modernization'
  | 'accelerator'
  | 'assistant'
  | 'prototypes'
  | 'capstone'
  | 'workshop'
  | 'graphworks'
  | 'staffing'

export type Point = readonly [column: number, row: number]

export interface FlowNode {
  id: string
  label: string
  tech?: string
  detail: string
  /** Position on the wide layout grid. */
  at: Point
  /** Position on the narrow, two-column layout grid. */
  atNarrow: Point
  /** Order in which the node lights up when a run is traced. */
  step: number
}

export interface Flow {
  id: string
  label: string
  summary: string
  grid: Point
  gridNarrow: Point
  nodes: FlowNode[]
  edges: ReadonlyArray<readonly [from: string, to: string]>
}

export interface Workstream {
  title: string
  summary: string
  details: string[]
  tech: string[]
  href?: string
}

export interface Role {
  title: string
  organisation: string
  location: string
  start: string
  end: string
  summary: string
  workstreams: Workstream[]
}

export interface Skill {
  id: string
  name: string
  note: string
  work: WorkId[]
}

export interface SkillGroup {
  title: string
  skills: Skill[]
}
