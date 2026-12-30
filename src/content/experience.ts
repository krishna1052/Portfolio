import type { Role } from './types'

export const roles: Role[] = [
  {
    title: 'AI Engineer',
    organisation: 'Thoughtworks',
    location: 'Bengaluru',
    start: 'Aug 2024',
    end: 'Now',
    summary:
      'I build retrieval platforms, LLM advisory systems and agent tooling for enterprise use, and work directly with client teams on what those systems should do.',
    workstreams: [
      {
        title: 'AfterMarket Knowledge Fabric',
        summary: 'Architected a hybrid RAG platform over Qdrant and Neo4j.',
        details: [
          'Ontology-guided extraction, LLM-based query routing and multi-pass reasoning.',
          'Repeatable, snapshot-based knowledge builds behind an OpenAI-compatible API.',
          'Rolled out on GCP with Terraform, HTTPS load balancing and group-based access control.',
        ],
        tech: ['Qdrant', 'Neo4j', 'GCP', 'Terraform', 'MCP'],
        href: '#fabric',
      },
      {
        title: 'Predictive maintenance for John Deere',
        summary: 'Built and deployed an LLM advisory system that turns combine telemetry into dealer tickets.',
        details: [
          'Worked with the client’s team to turn their needs into AI solutions deployed on AWS.',
          'Set up LLM evaluation with Galileo and a Promptfoo regression suite co-developed with OpenAI.',
          'Built a weather and location validation engine that cut false tickets by about 80% in peak season.',
        ],
        tech: ['AWS Lambda', 'AWS ECS', 'Galileo', 'Promptfoo'],
        href: '#maintenance',
      },
      {
        title: 'Greenfield modernization',
        summary: 'Built an agent harness that generates and tests production code from specifications.',
        details: [
          'Defined the core pricing backend and its business logic.',
          'Provisioned the AWS infrastructure and set up monitoring, logging and dashboards.',
        ],
        tech: ['speckit', 'Copilot skills', 'MCP', 'Terraform', 'Datadog'],
        href: '#modernization',
      },
      {
        title: 'GenAI accelerator for John Deere',
        summary: 'Built reusable parts so that new RAG projects could start faster.',
        details: ['PDF parsers, and RAG systems that work with more than one vector store.'],
        tech: ['RAG', 'PDF parsing', 'Vector stores'],
      },
      {
        title: 'Teaching GenAI inside Thoughtworks',
        summary: 'Helped run a monthly three-day, hands-on course for 30–40 engineers at a time.',
        details: [
          'Everyone built a complete RAG system, end to end.',
          'We taught it in person and online. It later became a self-learning course.',
        ],
        tech: [],
      },
    ],
  },
  {
    title: 'AI Developer Intern',
    organisation: 'Thoughtworks',
    location: 'Bengaluru',
    start: 'Jun 2023',
    end: 'Jul 2024',
    summary: 'I worked on retrieval and summarisation for internal tools, then joined full time.',
    workstreams: [
      {
        title: 'Voice-enabled document assistant',
        summary: 'Developed the retrieval layer, choosing each part by benchmark.',
        details: [
          'Trained a wake word, so that the assistant listened when someone said “Hey Koko”.',
          'Compared spaCy, recursive and markdown chunking.',
          'Compared ChromaDB with Milvus, and FLAT with IVF_FLAT indexes, to balance speed against accuracy.',
        ],
        tech: ['spaCy', 'ChromaDB', 'Milvus', 'Picovoice Porcupine'],
      },
      {
        title: 'Summarisation pipeline',
        summary: 'Summarised the articles on the Thoughtworks website, and cut the run from six days to one.',
        details: [
          'The first version used refine for articles and map-reduce for podcast pages.',
          'I then wrote a custom map-reduce that could handle every page, which brought the time down.',
          'It ran as a scheduled job on AWS EC2, with its files on S3.',
        ],
        tech: ['AWS EC2', 'AWS S3'],
      },
      {
        title: 'GPTWizards prototypes',
        summary: 'Built two specialist assistants. The medical one was showcased at GIDS 2024.',
        details: [
          'The medical assistant matched symptoms to possible causes, using RAG with re-ranking and maximal marginal relevance (MMR).',
          'The car-buying assistant used agents to compare cars and take a buyer through to billing.',
        ],
        tech: ['RAG', 'Re-ranking', 'MMR', 'Agents'],
      },
    ],
  },
]
