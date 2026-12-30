import type { SkillGroup, WorkId } from './types'

export const workNames: Record<WorkId, string> = {
  fabric: 'AfterMarket Knowledge Fabric',
  maintenance: 'Predictive maintenance, John Deere',
  modernization: 'Greenfield modernization',
  accelerator: 'GenAI accelerator, John Deere',
  assistant: 'Document assistant and summaries',
  prototypes: 'GPTWizards prototypes',
  capstone: 'Self-hosted RAG capstone',
  workshop: 'XConf cost optimisation workshop',
  graphworks: 'GraphWorks',
  staffing: 'Staffing-match tool',
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Retrieval and knowledge',
    skills: [
      { id: 'hybrid', name: 'Hybrid retrieval', note: 'Vector and graph results merged with reciprocal rank fusion.', work: ['fabric'] },
      { id: 'qdrant', name: 'Qdrant', note: 'The vector side of hybrid search.', work: ['fabric'] },
      { id: 'neo4j', name: 'Neo4j', note: 'The graph side of hybrid search.', work: ['fabric'] },
      { id: 'graphs', name: 'Knowledge graphs', note: 'From a five-hour hackathon build to a production platform.', work: ['fabric', 'graphworks', 'staffing'] },
      { id: 'graphrag', name: 'GraphRAG', note: 'Leiden community detection with LLM-written summaries.', work: ['fabric'] },
      { id: 'parsing', name: 'Document parsing', note: 'PDF parsers, and rule-based parsers for lists and state tables.', work: ['fabric', 'accelerator'] },
      { id: 'milvus', name: 'ChromaDB and Milvus', note: 'Benchmarked against each other for speed and accuracy.', work: ['assistant'] },
      { id: 'rerank', name: 'Re-ranking and MMR', note: 'Used to order retrieved passages and reduce repetition.', work: ['prototypes'] },
    ],
  },
  {
    title: 'LLM systems and agents',
    skills: [
      { id: 'agents', name: 'Agentic systems', note: 'From a car-buying assistant to a harness that writes and tests code.', work: ['modernization', 'prototypes'] },
      { id: 'mcp', name: 'MCP servers', note: 'Built one for the knowledge base, and used MCP integrations in the agent harness.', work: ['fabric', 'modernization'] },
      { id: 'spec', name: 'Spec-driven development', note: 'Agents working from specifications with GitHub’s speckit.', work: ['modernization'] },
      { id: 'cost', name: 'LLM cost optimisation', note: 'Model routing, prompt caching, prompt optimisation and smaller models.', work: ['workshop'] },
      { id: 'open-models', name: 'Self-hosted LLMs', note: 'Compared four open models for my capstone. I have also worked with vLLM and NVIDIA DGX A100.', work: ['capstone'] },
      { id: 'langchain', name: 'LangChain', note: 'Used for RAG and agents, starting with a conversational bot in my internship.', work: [] },
      { id: 'frameworks', name: 'LlamaIndex and AutoGen', note: 'Frameworks I have used for RAG and multi-agent systems.', work: [] },
    ],
  },
  {
    title: 'Evaluation and observability',
    skills: [
      { id: 'evaluation', name: 'LLM evaluation', note: 'Benchmarks and regression suites that show whether a change helped.', work: ['fabric', 'maintenance'] },
      { id: 'galileo', name: 'Galileo', note: 'Checks that the advisory system is accurate and stays within its guardrails.', work: ['maintenance'] },
      { id: 'promptfoo', name: 'Promptfoo', note: 'A regression suite co-developed with OpenAI.', work: ['maintenance'] },
      { id: 'guardrails', name: 'Ragas and LLM Guard', note: 'Tools for RAG evaluation and for guardrails on LLM input and output.', work: [] },
      { id: 'datadog', name: 'Datadog', note: 'Monitoring, centralised logging and dashboards.', work: ['modernization'] },
    ],
  },
  {
    title: 'Cloud, languages and data',
    skills: [
      { id: 'aws', name: 'AWS', note: 'Lambda, ECS, EC2 and S3.', work: ['maintenance', 'modernization', 'assistant'] },
      { id: 'gcp', name: 'GCP', note: 'Production rollout with HTTPS load balancing.', work: ['fabric'] },
      { id: 'terraform', name: 'Terraform', note: 'Infrastructure as code on both AWS and GCP.', work: ['fabric', 'modernization'] },
      { id: 'oauth', name: 'OAuth 2.1', note: 'Secures the MCP server, with Google sign-in.', work: ['fabric'] },
      { id: 'python', name: 'Python', note: 'Part of my general toolkit, not tied to one project on this page.', work: [] },
      { id: 'sql', name: 'SQL', note: 'Part of my general toolkit, not tied to one project on this page.', work: [] },
      { id: 'databricks', name: 'Databricks', note: 'Part of my general toolkit, not tied to one project on this page.', work: [] },
      { id: 'docker', name: 'Docker', note: 'Used for self-hosting and deploying models.', work: [] },
    ],
  },
]
