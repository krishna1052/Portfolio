export const person = {
  name: 'Krishna Chaitanya Sharma P D',
  nameLines: ['Krishna Chaitanya', 'Sharma P D'],
  shortName: 'Krishna Sharma',
  role: 'AI Engineer',
  employer: 'Thoughtworks',
  location: 'Bengaluru',
  country: 'India',
  headline: 'AI Engineer building retrieval and LLM systems that can be measured.',
  intro:
    'I work on hybrid RAG, knowledge graphs, evaluation and LLM cost optimisation at Thoughtworks in Bengaluru. I work directly with clients and take systems from their problem to deployment.',
  email: 'krishna10502@gmail.com',
  phone: { display: '+91 89716 17423', href: 'tel:+918971617423' },
  linkedin: 'https://www.linkedin.com/in/p-d-krishna-chaitanya-sharma-83a670258/',
  github: 'https://github.com/krishna1052',
  /** Relative to the site base path; the file lives in /public. */
  resume: 'Krishna_Chaitanya_Sharma_Resume.pdf',
} as const

export const seo = {
  title: 'Krishna Chaitanya Sharma P D | AI Engineer',
  description:
    'AI Engineer at Thoughtworks, Bengaluru. Hybrid RAG, knowledge graphs, LLM evaluation and production GenAI systems, with the measurements to show how they perform.',
} as const

export const navigation = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'recognition', label: 'Recognition' },
  { id: 'contact', label: 'Contact' },
] as const

export const heroField = {
  caption: 'A small hybrid search. Move or tap to place a query.',
  vector: 'nearest by vector',
  graph: 'linked in the graph',
} as const

export const about = {
  statement: 'Most of my work is finding out why a system gave the wrong answer, then proving the fix.',
  paragraphs: [
    'I joined Thoughtworks as an intern in 2023, benchmarking chunking strategies, vector stores and index types for a document assistant. My final-year capstone was retrieval too: a question-answering system that kept institutional documents on the campus network.',
    'I’m now an AI Engineer there. I build hybrid retrieval over vectors and knowledge graphs, evaluation pipelines and agentic systems. I also sit with client teams to work out what they need before deciding what to build.',
  ],
  portraitAlt: 'Krishna in a dark suit and tie, looking to one side in front of a stone and brick wall',
} as const

export const beyond = {
  title: 'Questions I keep coming back to',
  intro: 'Each one came out of something I built, and none of them is fully settled.',
  questions: [
    {
      question: 'What does a graph find that vectors miss?',
      context:
        'In my retrieval test the two failed on different questions. That is the case for running both, and it makes me curious about where each one breaks.',
    },
    {
      question: 'How long is a better answer worth waiting for?',
      context:
        'Turning on reasoning answered the last four benchmark questions. It also moved some answers from seconds to more than a minute.',
    },
    {
      question: 'When is a rule better than a model?',
      context:
        'For lists and state tables, simple parsers captured what LLM extraction only partly found.',
    },
  ],
} as const

export const contact = {
  title: 'Let’s talk about what you’re building.',
  intro: 'Reach me by email or phone, or on LinkedIn.',
} as const
