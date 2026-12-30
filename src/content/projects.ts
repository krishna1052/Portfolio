import type { Flow } from './types'

export const workIndex = [
  {
    href: '#fabric',
    title: 'AfterMarket Knowledge Fabric',
    result: 'Hybrid search found 18 of 19 pieces of evidence. Vectors alone found 16.',
  },
  {
    href: '#maintenance',
    title: 'Predictive maintenance, John Deere',
    result: 'Two independent signals cut false tickets by about 80% in peak season.',
  },
  {
    href: '#modernization',
    title: 'Greenfield modernization',
    result: 'Agents write and test production code from a specification.',
  },
] as const

const queryFlow: Flow = {
  id: 'query',
  label: 'Answering a question',
  summary: 'Vector and graph search run in parallel, so using both costs little more than the slower one.',
  grid: [6, 3],
  gridNarrow: [2, 6],
  nodes: [
    {
      id: 'api', label: 'Applications', tech: 'OpenAI-compatible API', at: [0, 0], atNarrow: [0, 0], step: 0,
      detail: 'The platform sits behind an OpenAI-compatible API, so existing clients can call it in a format they already use.',
    },
    {
      id: 'mcp', label: 'AI coding tools', tech: 'MCP server', at: [0, 2], atNarrow: [1, 0], step: 0,
      detail: 'I built an MCP server so AI coding tools can query the knowledge base. It is secured with OAuth 2.1 and Google sign-in.',
    },
    {
      id: 'router', label: 'Query router', tech: 'LLM-based', at: [1, 1], atNarrow: [0.5, 1], step: 1,
      detail: 'An LLM reads the question and decides how it should be routed.',
    },
    {
      id: 'vector', label: 'Vector search', tech: 'Qdrant', at: [2, 0], atNarrow: [0, 2], step: 2,
      detail: 'Finds passages that are close in meaning. On its own it retrieved 16 of the 19 required pieces of evidence.',
    },
    {
      id: 'graph', label: 'Graph search', tech: 'Neo4j', at: [2, 2], atNarrow: [1, 2], step: 2,
      detail: 'Follows relationships between entities. It found only 13 of 19 alone, but it failed on different questions from vector search.',
    },
    {
      id: 'fusion', label: 'Fusion', tech: 'Reciprocal rank fusion', at: [3, 1], atNarrow: [0.5, 3], step: 3,
      detail: 'Merges both ranked lists by position. The combined list covered 18 of 19, more than either search alone.',
    },
    {
      id: 'reasoning', label: 'Reasoning', tech: 'Multi-pass LLM', at: [4, 1], atNarrow: [0.5, 4], step: 4,
      detail: 'The answer model works over the evidence in several passes. Enabling reasoning here removed the last refusals, at the cost of latency.',
    },
    {
      id: 'answer', label: 'Grounded answer', at: [5, 1], atNarrow: [0.5, 5], step: 5,
      detail: 'The answer is based on retrieved evidence. If the evidence is not enough, the system can refuse.',
    },
  ],
  edges: [
    ['api', 'router'], ['mcp', 'router'], ['router', 'vector'], ['router', 'graph'],
    ['vector', 'fusion'], ['graph', 'fusion'], ['fusion', 'reasoning'], ['reasoning', 'answer'],
  ],
}

const buildFlow: Flow = {
  id: 'build',
  label: 'Building the knowledge base',
  summary: 'Builds are repeatable: each one produces a snapshot.',
  grid: [6, 3],
  gridNarrow: [2, 6],
  nodes: [
    {
      id: 'documents', label: 'Source documents', at: [0, 1], atNarrow: [0.5, 0], step: 0,
      detail: 'The starting corpus. Some early benchmark failures turned out to be documents that were simply missing.',
    },
    {
      id: 'ontology', label: 'Ontology', tech: 'Bootstrapped per domain', at: [1, 0], atNarrow: [0, 1], step: 1,
      detail: 'The schema for a new domain is created automatically. I improved this step with a re-extraction pass and concurrency limits.',
    },
    {
      id: 'extraction', label: 'LLM extraction', tech: 'Ontology-guided', at: [2, 0], atNarrow: [0, 2], step: 2,
      detail: 'An LLM extracts knowledge from the text, guided by the ontology.',
    },
    {
      id: 'parsers', label: 'Rule-based parsers', tech: 'Deterministic', at: [2, 1], atNarrow: [1, 1], step: 2,
      detail: 'Lists and state tables go through deterministic parsers, because LLM extraction captured only some of the items.',
    },
    {
      id: 'neo4j', label: 'Knowledge graph', tech: 'Neo4j', at: [3, 0.5], atNarrow: [0, 3], step: 3,
      detail: 'Holds the extracted knowledge as a graph that can be searched alongside the vectors.',
    },
    {
      id: 'qdrant', label: 'Vector index', tech: 'Qdrant', at: [3, 2], atNarrow: [1, 3], step: 3,
      detail: 'Holds the vectors used for similarity search.',
    },
    {
      id: 'communities', label: 'Community summaries', tech: 'Leiden + LLM', at: [4, 0.5], atNarrow: [0, 4], step: 4,
      detail: 'Leiden community detection groups related parts of the graph, and an LLM writes a summary of each group, in the style of GraphRAG.',
    },
    {
      id: 'snapshot', label: 'Snapshot', tech: 'Repeatable build', at: [5, 1], atNarrow: [0.5, 5], step: 5,
      detail: 'Each knowledge build is captured as a snapshot, which makes builds repeatable.',
    },
  ],
  edges: [
    ['documents', 'ontology'], ['documents', 'parsers'], ['documents', 'qdrant'], ['ontology', 'extraction'],
    ['extraction', 'neo4j'], ['parsers', 'neo4j'], ['neo4j', 'communities'], ['communities', 'snapshot'], ['qdrant', 'snapshot'],
  ],
}

export const fabric = {
  id: 'fabric',
  title: 'AfterMarket Knowledge Fabric',
  lede: 'A hybrid RAG platform that searches a vector database and a knowledge graph at the same time.',
  role: 'I architected the platform and worked on it from extraction through to production rollout.',
  flows: [queryFlow, buildFlow],
  retrieval: {
    title: 'Why search twice?',
    body: 'Vector and graph search failed on different questions. Running them in parallel and fusing the results covered more than either one, for 36 ms more than vectors alone.',
    total: 19,
    strategies: [
      { id: 'vector', name: 'Vector only', found: 16, latency: 122 },
      { id: 'graph', name: 'Graph only', found: 13, latency: 150 },
      { id: 'hybrid', name: 'Hybrid, in parallel', found: 18, latency: 158 },
    ],
    note: 'Pieces of required evidence retrieved, and median latency. A targeted test: 6 questions, 19 evidence fragments.',
  },
  debugging: {
    title: 'From 20 answers to 30',
    body: 'On a 30-question Stripe API benchmark, I traced every failure to retrieval, missing documents or the model. Often the evidence was there and the model still refused.',
    total: 30,
    stages: [
      { answered: 20, title: 'Baseline', detail: 'Ten refusals, each traced to its cause.' },
      { answered: 26, title: 'Fixed retrieval and the corpus', detail: 'Better retrieval, and the missing documents added.' },
      { answered: 30, title: 'Enabled reasoning in the answer model', detail: 'The trade-off was time: 10–93 s per answer, up from about 1–5 s.' },
    ],
    note: '“Answered” means the system did not refuse. It is not a graded accuracy score.',
  },
  production: {
    title: 'Getting it to production',
    body: 'I handled the rollout on Google Cloud: HTTPS load balancing with Terraform, group-based access control, and fixes for vulnerable dependencies.',
  },
} as const

export const maintenanceFlow: Flow = {
  id: 'maintenance-flow',
  label: 'From telemetry to ticket',
  summary: 'The validation engine checks each case against signals the sensors cannot influence.',
  grid: [4, 3],
  gridNarrow: [2, 5],
  nodes: [
    {
      id: 'telemetry', label: 'Combine telemetry', tech: 'Live', at: [0, 1], atNarrow: [0, 0], step: 0,
      detail: 'Live readings from combines in the field.',
    },
    {
      id: 'evaluation', label: 'Evaluation', tech: 'Galileo, Promptfoo', at: [1, 2], atNarrow: [1, 0], step: 0,
      detail: 'Galileo checks that the LLM’s advice is accurate and stays within safety guardrails. A Promptfoo regression suite, co-developed with OpenAI, catches changes in behaviour.',
    },
    {
      id: 'advisory', label: 'LLM advisory', tech: 'AWS Lambda, ECS', at: [1, 1], atNarrow: [0.5, 1], step: 1,
      detail: 'A rule-based LLM system analyses the telemetry and diagnoses machine faults.',
    },
    {
      id: 'weather', label: 'Weather', tech: 'Independent signal', at: [2, 0], atNarrow: [0, 2], step: 2,
      detail: 'The original pipeline never consulted the weather. It is unaffected by a sensor that can no longer be trusted.',
    },
    {
      id: 'location', label: 'Location', tech: 'Independent signal', at: [2, 2], atNarrow: [1, 2], step: 2,
      detail: 'Where the machine is. Together with weather, it shows whether field conditions could explain the reading.',
    },
    {
      id: 'validation', label: 'Validation engine', tech: '~95% accuracy', at: [2, 1], atNarrow: [0.5, 3], step: 3,
      detail: 'Checks the diagnosis against weather and location. It reached about 95% accuracy on these cases.',
    },
    {
      id: 'ticket', label: 'Dealer ticket', at: [3, 1], atNarrow: [0.5, 4], step: 4,
      detail: 'An actionable ticket for the dealer, so that a fault can be fixed before the machine breaks down.',
    },
  ],
  edges: [
    ['telemetry', 'advisory'], ['evaluation', 'advisory'], ['advisory', 'validation'],
    ['weather', 'validation'], ['location', 'validation'], ['validation', 'ticket'],
  ],
}

export const maintenance = {
  id: 'maintenance',
  title: 'When nothing was broken',
  client: 'Predictive maintenance for John Deere',
  lede: 'The system started raising false alerts. The software was working exactly as written.',
  story: [
    'I worked directly with John Deere’s team to understand what they needed, then built and deployed an LLM advisory system on AWS. It reads live combine telemetry, diagnoses faults and writes tickets for dealers. The work included a three-way collaboration between the client, Thoughtworks and OpenAI.',
    'Then field conditions changed, and a key sensor signal could no longer be trusted. The code had no bug to fix. What had stopped being true was an assumption about the world.',
    'I built a validation engine that checks weather and location, two independent signals the original pipeline did not consult. Because the problem was seasonal, I could only confirm the fix the following year.',
  ],
  tickets: {
    title: 'False tickets in peak season',
    withoutLabel: 'Before validation',
    withLabel: 'With validation',
    remaining: 20,
    without: 'Each dot is 1% of the false tickets raised before the fix.',
    with: 'About 80% are gone. Roughly 20 in every 100 remain.',
  },
  lesson: 'Monitor the assumptions a system makes about the world, not only the system.',
  flow: maintenanceFlow,
} as const

export const modernization = {
  id: 'modernization',
  title: 'Greenfield modernization',
  lede: 'A new pricing system, built with agents that work from written specifications.',
  harness: {
    title: 'The agent harness',
    body: 'I built the harness that lets agents generate and test production code on their own, while keeping to the client’s engineering standards.',
    steps: [
      { label: 'Specification', tech: 'GitHub speckit', detail: 'Work starts from a written spec.' },
      { label: 'Agent harness', tech: 'Copilot skills, MCP', detail: 'Skills and tool integrations equip the agent for the job.' },
      { label: 'Production code', tech: 'Generated', detail: 'Aligned with the client’s engineering standards.' },
      { label: 'Tests', tech: 'Generated', detail: 'The agents test the code they write.' },
    ],
  },
  foundations: {
    title: 'The system around it',
    items: [
      { term: 'Pricing backend', detail: 'Defined the core service and its business logic.' },
      { term: 'Infrastructure', detail: 'Provisioned on AWS using Terraform.' },
      { term: 'Observability', detail: 'Datadog monitoring, centralised logging and dashboards.' },
    ],
  },
} as const

export const capstone = {
  title: 'Earlier work: campus RAG',
  year: '2024',
  body: 'My final-year capstone answered questions over institutional documents without the data leaving the campus network. I owned the retrieval layer. Our team of three compared Mixtral, Mistral, Llama 2 and Llama 3, chose Llama 3 8B, and placed 3rd in the department.',
} as const
