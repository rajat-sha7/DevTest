/**
 * The AI Agents & LLMs learning path: the 50 questions (ai1–ai50) split into five stages,
 * in the order they build on each other, plus the one-time setup that every code example needs.
 * Used by /ai-agents, the AI question pages and the homepage section.
 */
export const AI_PATH = "/ai-agents";

export interface Stage {
  n: number;
  slug: string;
  title: string;
  from: number; // first question number (ai<from>)
  to: number; // last question number, inclusive
  goal: string;
  learn: string[];
  packages: string; // extra npm packages this stage's examples use
  build: { title: string; steps: string[] };
}

export const STAGES: Stage[] = [
  {
    n: 1,
    slug: "foundations",
    title: "How LLMs work",
    from: 1,
    to: 10,
    goal: "Understand what a model actually does with your prompt, so later choices (context size, sampling, caching, RAG vs fine-tuning) make sense.",
    learn: ["Tokens, context windows and what you pay for", "Attention and the KV cache, in plain terms", "Training stages: pre-training, SFT, RLHF/DPO", "Why models hallucinate, and the first fixes"],
    packages: "@anthropic-ai/sdk",
    build: {
      title: "A token-aware CLI chat",
      steps: [
        "Write a script that sends a question and prints the reply (question 1).",
        "Keep the conversation history and resend it every turn.",
        "Count tokens before each call and drop the oldest turns past a budget (questions 2 and 4).",
        "Print input and output tokens after each reply, so you can see what a long chat costs.",
      ],
    },
  },
  {
    n: 2,
    slug: "prompting",
    title: "Prompting and model features",
    from: 11,
    to: 20,
    goal: "Get reliable, well-formatted answers on purpose, and use the API features (system prompts, JSON output, caching, thinking, streaming) that real apps rely on.",
    learn: ["Clear prompts, examples and XML tags", "Chain-of-thought, self-consistency and reasoning effort", "Guaranteed JSON with structured outputs and Zod", "Prompt injection, caching and streaming"],
    packages: "@anthropic-ai/sdk zod",
    build: {
      title: "A support-ticket triager",
      steps: [
        "Write a system prompt and three few-shot examples for ticket categories (questions 11, 12, 15).",
        "Return a typed object with structured outputs (question 16).",
        "Put a long FAQ in a cached system block and confirm cache reads in usage (question 18).",
        "Stream the reply text in a Next.js route handler (question 20).",
      ],
    },
  },
  {
    n: 3,
    slug: "rag",
    title: "RAG and fine-tuning",
    from: 21,
    to: 30,
    goal: "Answer from your own documents with citations, measure retrieval quality, and know when fine-tuning is the right tool instead.",
    learn: ["Chunking, embeddings and vector search", "Hybrid search, reranking and query rewriting", "Citations and evaluating a RAG system", "LoRA, RLHF and DPO at interview depth"],
    packages: "@anthropic-ai/sdk zod pg",
    build: {
      title: "Chat with your docs",
      steps: [
        "Chunk a folder of Markdown files by heading (question 22).",
        "Embed the chunks with an embeddings provider and store them in Postgres with pgvector (question 23).",
        "Retrieve, merge keyword and vector results with RRF, and answer with citations (questions 21, 24, 28).",
        "Write 20 test questions and measure recall@5 before and after each change (question 25).",
      ],
    },
  },
  {
    n: 4,
    slug: "agents",
    title: "Agents, tools and MCP",
    from: 31,
    to: 40,
    goal: "Build an agent loop yourself, give it tools safely, connect tools over MCP, and know which workflow pattern fits a task.",
    learn: ["Workflows vs agents, and when to use each", "Tool calling and a correct agent loop", "Memory, planning and reflection", "MCP servers and multi-agent orchestration"],
    packages: "@anthropic-ai/sdk zod @modelcontextprotocol/sdk",
    build: {
      title: "A research agent with your own MCP tool",
      steps: [
        "Write the agent loop with a step limit and error results (question 34).",
        "Add two tools: a search tool and a notes tool (questions 32 and 35).",
        "Move one tool into an MCP server and connect it (question 36).",
        "Add a reflection step that checks the final answer against the notes (question 39).",
      ],
    },
  },
  {
    n: 5,
    slug: "production",
    title: "Shipping to production",
    from: 41,
    to: 50,
    goal: "Make an LLM feature trustworthy and affordable: evals, guardrails, retries, tracing, cost control, and the system-design answer that ties it together.",
    learn: ["Evals and LLM-as-judge", "Guardrails, least privilege and human approval", "Retries, rate limits, cost and latency", "Tracing, context management and testing"],
    packages: "@anthropic-ai/sdk zod @opentelemetry/api vitest",
    build: {
      title: "Harden your stage 4 agent",
      steps: [
        "Write an eval set of 30 tasks and fail CI below a pass rate (questions 41 and 49).",
        "Put every tool call behind validation, a budget and approval for risky actions (question 42).",
        "Add retries with backoff and tracing spans (questions 44 and 45).",
        "Write up the design as if answering question 50 in an interview.",
      ],
    },
  },
];

export const stageOf = (id: string): Stage | undefined => {
  const n = Number(id.replace(/^ai/, ""));
  return STAGES.find((s) => n >= s.from && n <= s.to);
};

/** One-time setup. Every example in the track runs with this (plus the stage's extra packages). */
export const SETUP_STEPS: { title: string; body: string; code?: string }[] = [
  {
    title: "Install Node.js 20 or newer",
    body: "Check with node -v. Any current LTS release works. The examples are TypeScript run directly with tsx, so there is no build step.",
    code: "node -v   # v20 or newer",
  },
  {
    title: "Create a practice project",
    body: "One folder for the whole track. Add the extra packages for each stage when you reach it.",
    code: `mkdir ai-practice && cd ai-practice
npm init -y
npm pkg set type=module
npm i @anthropic-ai/sdk zod
npm i -D tsx typescript @types/node`,
  },
  {
    title: "Get an API key",
    body: "Create a key in the Claude Console (platform.claude.com) and set it in your shell. The SDK reads ANTHROPIC_API_KEY automatically. Never commit the key or paste it into code you share.",
    code: `export ANTHROPIC_API_KEY="sk-ant-..."   # macOS / Linux
# Windows PowerShell:  $env:ANTHROPIC_API_KEY="sk-ant-..."`,
  },
  {
    title: "Run your first call",
    body: "Save this as hello.ts and run it. If it prints an answer, every example in the track will work.",
    code: `// hello.ts
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();
const res = await client.messages.create({
  model: "claude-haiku-5-5", // cheapest current model, fine for practice
  max_tokens: 300,
  messages: [{ role: "user", content: "Say hello and explain what a token is in one line." }],
});
for (const b of res.content) if (b.type === "text") console.log(b.text);
console.log(res.usage); // tokens you were billed for`,
  },
  {
    title: "Read the examples the right way",
    body: "Examples use claude-opus-5-5 (the most capable model). Swap in claude-haiku-5-5 while practising to keep costs to cents. Lines starting with declare function are parts you supply (your database, embedding provider or search API). The pure TypeScript examples (attention, cosine similarity, RRF, LoRA, DPO, pass^k) need no key at all.",
    code: `npx tsx hello.ts
# for any example: copy it into a file, fill in the declare'd parts, then
npx tsx example.ts`,
  },
];
