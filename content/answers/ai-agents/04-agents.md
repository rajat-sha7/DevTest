=== ai31 | E | What is an AI agent, and how is it different from a workflow?
**An AI agent is an LLM that works in a loop: it decides which tool to call, looks at the result, and repeats until the goal is met, choosing its own path. A workflow also uses LLMs and tools, but your code fixes the sequence of steps. Agents suit open-ended tasks. Workflows are more predictable, cheaper and easier to test.**

### The building blocks
- **Model:** does the reasoning and decides the next step.
- **Tools:** functions or APIs it can call (search, code execution, database, email).
- **Memory and context:** the conversation, retrieved knowledge, saved notes.
- **Loop and stop conditions:** done, step limit, budget, or a person stepping in.

### When to build an agent
- The task is **multi-step and hard to script in advance** (debugging, research, coding).
- Mistakes can be **caught and undone** (tests, review, sandbox).
- The value is worth the extra **cost and latency**.

Otherwise, start with a single call or a fixed workflow. Anthropic's guidance is to **use the simplest thing that works** and add autonomy only when it measurably helps.

### Sources
- [Anthropic: Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)
- [Lilian Weng: LLM Powered Autonomous Agents](https://lilianweng.github.io/posts/2023-06-23-agent/)
- [ReAct (Yao et al., 2022)](https://arxiv.org/abs/2210.03629)
--- code
// Workflow vs agent, side by side.
declare function llm(prompt: string): Promise<string>;

// WORKFLOW: code decides the steps
export async function summariseAndTranslate(doc: string) {
  const summary = await llm(`Summarise:\n${doc}`);
  return llm(`Translate to Spanish:\n${summary}`);
}

// AGENT: the model decides the steps (see the agent loop question for the real thing)
type Action = { tool: string; input: string } | { done: string };
declare function decide(goal: string, log: string[]): Promise<Action>;
declare function runTool(tool: string, input: string): Promise<string>;

export async function agent(goal: string, maxSteps = 10) {
  const log: string[] = [];
  for (let i = 0; i < maxSteps; i++) {
    const action = await decide(goal, log);
    if ("done" in action) return action.done;
    log.push(`${action.tool}(${action.input}) -> ${await runTool(action.tool, action.input)}`);
  }
  throw new Error("Step limit reached");
}

=== ai32 | M | How does tool use (function calling) work?
**You describe tools to the model: a name, a description and a JSON Schema for the inputs. When the model wants one, it returns a structured tool-call block instead of plain text. Your code runs the function and sends the result back as a tool-result message. The model never runs anything itself. Your code decides what actually happens.**

### The round trip
1. Request with `tools: [...]` and the user message.
2. The response has `stop_reason: "tool_use"` and one or more `tool_use` blocks (`id`, `name`, `input`).
3. You run each tool and reply with `tool_result` blocks that reference the `tool_use_id`.
4. The model continues: it calls more tools or gives a final answer.

### Writing good tools
- **Descriptions matter most.** Say what it does, when to use it, what it returns and any limits.
- Use **few, well-scoped tools** rather than many overlapping ones.
- Return **short, useful results**: IDs plus summaries, not 10k-line dumps.
- Return **errors as results** (`is_error: true`) so the model can recover.
- Use **strict schemas** (`strict: true`, `additionalProperties: false`) for guaranteed-valid arguments.
- When the model makes **parallel calls**, return all the results in **one** user message.

### Sources
- [Claude docs: Tool use overview](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview)
- [Anthropic: Writing effective tools for AI agents](https://www.anthropic.com/engineering/writing-tools-for-agents)
- [Toolformer (Schick et al., 2023)](https://arxiv.org/abs/2302.04761)
--- code
// One tool-use round trip with the Anthropic SDK.
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

const tools: Anthropic.Tool[] = [{
  name: "get_weather",
  description: "Current weather for a city. Use when the user asks about weather right now.",
  strict: true,
  input_schema: {
    type: "object",
    properties: { city: { type: "string", description: "City name, e.g. 'Pune'" } },
    required: ["city"],
    additionalProperties: false,
  },
}];

const messages: Anthropic.MessageParam[] = [{ role: "user", content: "Do I need an umbrella in Pune?" }];
const first = await client.messages.create({ model: "claude-opus-5-5", max_tokens: 1024, tools, messages });

if (first.stop_reason === "tool_use") {
  messages.push({ role: "assistant", content: first.content });
  const results: Anthropic.ToolResultBlockParam[] = first.content
    .filter((b): b is Anthropic.ToolUseBlock => b.type === "tool_use")
    .map((call) => ({ type: "tool_result", tool_use_id: call.id, content: '{"rain_chance": 0.8}' }));
  messages.push({ role: "user", content: results });

  const final = await client.messages.create({ model: "claude-opus-5-5", max_tokens: 1024, tools, messages });
  console.log(final.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join(""));
}

=== ai33 | M | What is the ReAct pattern?
**ReAct (Reason + Act) mixes reasoning with actions: the model thinks about what to do, calls a tool, reads the observation, thinks again, and repeats. Reasoning guides which actions to take, and real observations keep the reasoning grounded, which reduces hallucination compared with reasoning alone.**

### The loop
```
Thought: I need the population of the city first.
Action: search("population of Pune 2025")
Observation: ~7.4 million (metro)
Thought: Now compare with Mumbai...
Action: ...
Final Answer: ...
```

### Why it mattered
- Before ReAct, CoT reasoned without facts, and tool-using models acted without a plan.
- It's the **conceptual basis** of most modern agents.
- Today it's built into APIs: models emit thinking and tool calls natively, so you don't parse "Action:" lines with regex any more.

### Weak points
- It can **loop**, repeating the same search. Add step limits and detect repeats.
- Errors **compound** over long chains. Add checks, reflection or a human checkpoint.

### Sources
- [ReAct: Synergizing Reasoning and Acting in Language Models (Yao et al., 2022)](https://arxiv.org/abs/2210.03629)
- [Lilian Weng: LLM Powered Autonomous Agents](https://lilianweng.github.io/posts/2023-06-23-agent/)
--- code
// Classic text-based ReAct (how it worked before native tool calling).
declare function llm(prompt: string): Promise<string>;
const TOOLS: Record<string, (q: string) => Promise<string>> = {
  search: async (q) => `results for ${q}...`,
  calculate: async (expr) => String(Function(`"use strict";return (${expr})`)()), // demo only: never eval untrusted input
};

export async function react(question: string, maxSteps = 6) {
  let scratchpad = "";
  for (let i = 0; i < maxSteps; i++) {
    const out = await llm(
      `Answer the question. Use this format:\nThought: ...\nAction: tool[input]\n` +
      `or\nFinal Answer: ...\nTools: search, calculate\n\nQuestion: ${question}\n${scratchpad}`,
    );
    const final = out.match(/Final Answer:\s*([\s\S]*)/);
    if (final) return final[1].trim();

    const act = out.match(/Action:\s*(\w+)\[([\s\S]*?)\]/);
    if (!act || !TOOLS[act[1]]) { scratchpad += `${out}\nObservation: invalid action\n`; continue; }
    const obs = await TOOLS[act[1]](act[2]);
    scratchpad += `${out}\nObservation: ${obs}\n`;
  }
  return "Gave up after max steps";
}

=== ai34 | M | How do you implement an agent loop?
**Call the model with tools. If it asks for tools, run them, append the assistant turn and the tool results to the messages, and call again. Stop when it finishes (`end_turn`) or a guard trips: a step limit, a token or cost budget, a timeout, or a refusal. Production loops add error handling, logging, and approval gates for risky tools.**

### Rules a correct loop must follow
- Append the **whole assistant `content`** (thinking and tool-use blocks included), not just the text.
- Return **one `tool_result` per `tool_use` id**, all in a single user message.
- Pass **tool failures back** as `is_error: true` results. Don't crash the loop.
- Handle every **stop reason**: `end_turn`, `tool_use`, `max_tokens`, `pause_turn` (server tools), `refusal`.
- **Limit everything**: steps, wall time, spend.

### Build or reuse
- SDKs ship **tool runners** that do this loop for you.
- **Hosted agent platforms** also run the loop and a sandbox for you.
- Write it by hand when you need custom control flow.

### Sources
- [Claude docs: Tool use overview](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview)
- [Anthropic: Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)
--- code
// A manual agent loop with guards and error results.
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

export async function runAgent(
  goal: string,
  tools: Anthropic.Tool[],
  handlers: Record<string, (input: unknown) => Promise<string>>,
  maxSteps = 15,
) {
  const messages: Anthropic.MessageParam[] = [{ role: "user", content: goal }];

  for (let step = 0; step < maxSteps; step++) {
    const res = await client.messages.create({ model: "claude-opus-5-5", max_tokens: 16000, tools, messages });
    messages.push({ role: "assistant", content: res.content });

    if (res.stop_reason === "end_turn") {
      return res.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join("");
    }
    if (res.stop_reason === "refusal" || res.stop_reason === "max_tokens") {
      throw new Error(`Stopped: ${res.stop_reason}`);
    }
    if (res.stop_reason === "pause_turn") continue; // server tool paused; resend to resume

    const results: Anthropic.ToolResultBlockParam[] = [];
    for (const call of res.content.filter((b): b is Anthropic.ToolUseBlock => b.type === "tool_use")) {
      try {
        const handler = handlers[call.name];
        if (!handler) throw new Error(`Unknown tool ${call.name}`);
        results.push({ type: "tool_result", tool_use_id: call.id, content: await handler(call.input) });
      } catch (e) {
        results.push({ type: "tool_result", tool_use_id: call.id, content: String(e), is_error: true });
      }
    }
    messages.push({ role: "user", content: results }); // all results in ONE message
  }
  throw new Error("Step limit reached");
}

=== ai35 | M | How does memory work in AI agents?
**An LLM has no memory between calls, so agents build it. Short-term memory is the context window: the current conversation and tool results. Long-term memory is stored outside the model (files, databases, vector stores) and brought back into context when it's relevant. The hard part is deciding what to write, when to recall it, and what to forget.**

### Types of memory
- **Working / short-term:** the message history. Limited by the context window, so you compact or summarise it.
- **Episodic:** records of past interactions ("last week the user preferred TypeScript").
- **Semantic:** facts and knowledge, often in a vector store for retrieval.
- **Procedural:** learned instructions or skills (saved prompts, playbooks).

### Patterns
- **Summarise and compact** old turns once a token threshold is reached.
- A **memory tool**: the agent explicitly reads and writes notes (files), like a scratchpad that persists between sessions.
- **Retrieval by relevance + recency + importance**, as in the Generative Agents paper.
- **OS-style paging** between main context and external storage (MemGPT).

### Risks
Stale or wrong memories spread across sessions. Memory can store **injected instructions**. Privacy and deletion obligations apply. Let users see and delete what's stored.

### Sources
- [Generative Agents: Interactive Simulacra of Human Behavior (Park et al., 2023)](https://arxiv.org/abs/2304.03442)
- [MemGPT: Towards LLMs as Operating Systems (Packer et al., 2023)](https://arxiv.org/abs/2310.08560)
- [Anthropic: Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
--- code
// Long-term memory scored by relevance + recency + importance (Generative Agents style).
interface Memory { text: string; vector: number[]; createdAt: number; importance: number /* 1-10 */ }

declare function embed(text: string): Promise<number[]>;
const cosine = (a: number[], b: number[]) => {
  let d = 0, na = 0, nb = 0;
  for (let i = 0; i < a.length; i++) { d += a[i] * b[i]; na += a[i] ** 2; nb += b[i] ** 2; }
  return d / Math.sqrt(na * nb);
};

export async function recall(store: Memory[], query: string, k = 5) {
  const q = await embed(query);
  const now = Date.now();
  return store
    .map((m) => {
      const hours = (now - m.createdAt) / 3.6e6;
      const recency = Math.pow(0.995, hours); // exponential decay
      const score = cosine(q, m.vector) + recency + m.importance / 10;
      return { m, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, k)
    .map((x) => x.m.text); // inject these into the system prompt or the next turn
}

=== ai36 | M | What is the Model Context Protocol (MCP)?
**MCP is an open protocol, introduced by Anthropic in November 2024 and now governed by the Linux Foundation's Agentic AI Foundation, that standardises how AI applications connect to tools and data. An MCP server exposes tools, resources and prompts once, and any MCP-capable client (IDEs, chat apps, agent frameworks) can use them. It's often described as "USB-C for AI integrations".**

### The architecture
- **Host:** the AI app (for example an IDE or a desktop assistant).
- **Client:** one connection per server, inside the host.
- **Server:** exposes capabilities:
  - **Tools:** functions the model can call.
  - **Resources:** readable data such as files or database rows.
  - **Prompts:** reusable templates.
- **Transports:** **stdio** for local processes, **Streamable HTTP** for remote servers (with OAuth for auth).
- Messages are **JSON-RPC 2.0**.

### Why it matters
- It solves the **N×M integration problem**: build a GitHub server once and use it in every client.
- There's a large ecosystem of ready-made servers (GitHub, Slack, databases, browsers…).

### Security points
- Treat third-party servers like dependencies: review them, pin versions, give them minimal permissions.
- **Tool descriptions and results are untrusted input**, so prompt injection can arrive through MCP.
- Ask for user consent before tools with side effects.

### Sources
- [Model Context Protocol: official site](https://modelcontextprotocol.io/)
- [MCP specification](https://modelcontextprotocol.io/specification/latest)
- [MCP TypeScript SDK](https://github.com/modelcontextprotocol/typescript-sdk)
- [Claude docs: MCP connector](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector)
- [Linux Foundation: Agentic AI Foundation formed with MCP (Dec 2025)](https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation)
--- code
// A tiny MCP server (stdio) exposing one tool, using the official TypeScript SDK.
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer({ name: "devqna-questions", version: "1.0.0" });

server.registerTool(
  "search_questions",
  {
    title: "Search interview questions",
    description: "Find DevQnA interview questions by keyword. Returns up to 5 titles.",
    inputSchema: { query: z.string(), topic: z.enum(["react", "nextjs", "javascript"]).optional() },
  },
  async ({ query, topic }) => {
    const hits = await findQuestions(query, topic);
    return { content: [{ type: "text", text: hits.slice(0, 5).join("\n") || "No matches" }] };
  },
);

await server.connect(new StdioServerTransport());

declare function findQuestions(q: string, topic?: string): Promise<string[]>;

=== ai37 | H | How do multi-agent systems work, and when should you use one?
**A multi-agent system splits work across several LLM agents, typically an orchestrator (lead) that plans and hands sub-tasks to worker agents, each with its own context and tools, then combines their results. It helps when work can run in parallel or would overflow one context. It costs many times more tokens and adds coordination failures, so use it only when the task justifies it.**

### Common topologies
- **Orchestrator–workers:** the lead plans, starts sub-agents, merges the results. The most common setup.
- **Pipeline:** specialised agents in sequence (research → write → review).
- **Debate / critic:** one agent proposes, another critiques.
- **Handoffs:** a router passes the conversation to a specialist agent.

### Why it can help
- **Parallel** exploration: research across many sources at once.
- **Separate contexts:** each worker reads a lot and returns only a summary, which keeps the lead's context clean.
- **Specialisation:** different prompts, tools or cheaper models per role.

### Why it can hurt
- **Token cost**: Anthropic measured single agents at about 4× the tokens of a chat, and multi-agent systems at about 15×.
- **Lost context** between agents. Each delegated task needs a clear objective, output format and limits.
- It's harder to debug and evaluate. Add tracing.
- Poor fit when sub-tasks are tightly coupled, as in most coding tasks.

### Sources
- [Anthropic: How we built our multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system)
- [Anthropic: Building effective agents (orchestrator-workers)](https://www.anthropic.com/engineering/building-effective-agents)
--- code
// Orchestrator-workers: plan, fan out in parallel, synthesise.
import Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";

const client = new Anthropic();
const Plan = z.object({ subtasks: z.array(z.object({ objective: z.string(), output_format: z.string() })) });

const text = (m: Anthropic.Message) => m.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join("");

export async function research(question: string) {
  const plan = await client.messages.parse({
    model: "claude-opus-5-5",
    max_tokens: 4096,
    messages: [{ role: "user", content: `Split into 2-5 independent research subtasks:\n${question}` }],
    output_config: { format: zodOutputFormat(Plan) },
  });

  const findings = await Promise.all(
    plan.parsed_output!.subtasks.map((t) =>
      client.messages.create({
        model: "claude-sonnet-5-5", // cheaper worker model
        max_tokens: 4096,
        messages: [{ role: "user", content: `Objective: ${t.objective}\nReturn: ${t.output_format}` }],
      }).then(text),
    ),
  );

  const final = await client.messages.create({
    model: "claude-opus-5-5",
    max_tokens: 8000,
    messages: [{ role: "user", content: `Question: ${question}\n\nFindings:\n${findings.join("\n---\n")}\n\nWrite the answer.` }],
  });
  return text(final);
}

=== ai38 | M | What planning strategies do agents use?
**Agents plan either step by step (ReAct: decide one action at a time) or up front (plan-and-execute: write a full plan, then carry it out, re-planning when something fails). For harder problems, search-based methods like Tree of Thoughts explore and score several branches. In practice, modern reasoning models plan internally, and what you add is structure: todo lists, checkpoints and verification.**

### Strategies
- **Step by step (ReAct):** flexible, adapts to each observation, but can wander.
- **Plan-and-execute / Plan-and-Solve:** clear structure, cheaper executor steps, easier to show to users. Needs re-planning when the world doesn't match the plan.
- **Decomposition:** break the goal into sub-goals, recursively if needed.
- **Tree of Thoughts:** generate several candidate thoughts, evaluate them, search (BFS/DFS), backtrack.
- **Reflection:** criticise the plan or result and revise it.

### Practical tips
- Keep the plan as an **editable artefact** (a todo list in context or in a file) that the agent updates as it goes.
- Show the plan to a person **before** expensive or risky execution.
- Add **checks after each step**: tests pass, the API returned 200.

### Sources
- [Tree of Thoughts (Yao et al., 2023)](https://arxiv.org/abs/2305.10601)
- [Plan-and-Solve Prompting (Wang et al., 2023)](https://arxiv.org/abs/2305.04091)
- [Lilian Weng: LLM Powered Autonomous Agents (planning)](https://lilianweng.github.io/posts/2023-06-23-agent/)
--- code
// Plan-and-execute with re-planning on failure.
interface Step { id: number; description: string; done: boolean }

declare function makePlan(goal: string): Promise<Step[]>;
declare function execute(step: Step): Promise<{ ok: boolean; output: string }>;
declare function replan(goal: string, steps: Step[], failure: string): Promise<Step[]>;

export async function planAndExecute(goal: string, maxReplans = 2) {
  let steps = await makePlan(goal);
  let replans = 0;
  const log: string[] = [];

  while (steps.some((s) => !s.done)) {
    const step = steps.find((s) => !s.done)!;
    const result = await execute(step);
    log.push(`#${step.id} ${step.description}: ${result.output}`);

    if (result.ok) step.done = true;
    else if (replans++ < maxReplans) steps = await replan(goal, steps, result.output);
    else throw new Error(`Failed at step ${step.id}: ${result.output}`);
  }
  return log;
}

=== ai39 | M | What is reflection or self-critique in agents?
**Reflection has the model (or a second model) review its own output or trajectory, find mistakes and try again with that feedback. It works best when the feedback is grounded in something real, such as failing tests, errors or a rubric. Pure "are you sure?" self-review can make the model second-guess correct answers.**

### Variants
- **Self-Refine:** generate → critique → refine, repeated a few times.
- **Reflexion:** after a failed attempt, write a short verbal lesson ("I didn't check edge cases"), store it, and use it in the next attempt.
- **Evaluator–optimizer:** a separate judge prompt or model scores against criteria, and the generator revises until it passes.

### When it pays off
- There's a **clear quality bar** and a way to check it (tests, linters, schema, rubric).
- The first drafts are usually close but imperfect: writing, code, translation.

### Watch-outs
- Each round adds cost and latency. **Cap the iterations** at 2–3.
- A model judging itself shares its own blind spots. Prefer **external signals**: run the code, check the facts.

### Sources
- [Reflexion: Language Agents with Verbal Reinforcement Learning (Shinn et al., 2023)](https://arxiv.org/abs/2303.11366)
- [Self-Refine: Iterative Refinement with Self-Feedback (Madaan et al., 2023)](https://arxiv.org/abs/2303.17651)
- [Anthropic: Building effective agents (evaluator-optimizer)](https://www.anthropic.com/engineering/building-effective-agents)
--- code
// Grounded reflection: generate code, run tests, feed failures back.
declare function llm(prompt: string): Promise<string>;
declare function runTests(code: string): Promise<{ passed: boolean; failures: string }>;

export async function codeWithReflection(spec: string, maxRounds = 3) {
  let code = await llm(`Write a TypeScript function for this spec. Code only.\n${spec}`);
  const lessons: string[] = [];

  for (let round = 0; round < maxRounds; round++) {
    const result = await runTests(code); // external, objective feedback
    if (result.passed) return { code, rounds: round + 1 };

    lessons.push(await llm(`Tests failed:\n${result.failures}\nIn one sentence, what was the mistake?`));
    code = await llm(
      `Spec:\n${spec}\n\nPrevious attempt:\n${code}\n\nFailures:\n${result.failures}\n` +
      `Lessons so far:\n- ${lessons.join("\n- ")}\n\nReturn a corrected version. Code only.`,
    );
  }
  throw new Error("Still failing after reflection rounds");
}

=== ai40 | H | What are the common agentic workflow patterns?
**Anthropic's "Building effective agents" names five patterns that sit between a single call and a fully autonomous agent: prompt chaining, routing, parallelisation (sectioning or voting), orchestrator–workers, and evaluator–optimizer. Most production systems are combinations of these with code-controlled flow, not open-ended agents.**

### The patterns
- **Prompt chaining:** a fixed sequence of LLM calls, with checks between steps ("gates"). Example: outline → check → draft.
- **Routing:** classify the input, then send it to a specialised prompt or model. Easy questions go to a cheap model, hard ones to a strong model.
- **Parallelisation:**
  - **Sectioning:** independent sub-tasks run at the same time.
  - **Voting:** run the same task several times and aggregate.
- **Orchestrator–workers:** an LLM decides the sub-tasks at run time and hands them out.
- **Evaluator–optimizer:** a generate → evaluate → revise loop against criteria.

### How to choose
- The steps are known in advance → **chain**.
- The inputs are clearly different kinds → **route**.
- Sub-tasks are independent or you need confidence → **parallelise**.
- The sub-tasks aren't known in advance → **orchestrator**.
- There's a measurable quality bar → **evaluator–optimizer**.
- Truly open-ended, with good feedback → **agent**.

### Sources
- [Anthropic: Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)
- [Self-Consistency (voting) (Wang et al., 2022)](https://arxiv.org/abs/2203.11171)
--- code
// Routing + chaining: classify, send to the right model, then a gated second step.
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();
const ask = async (model: string, content: string) => {
  const r = await client.messages.create({ model, max_tokens: 2048, messages: [{ role: "user", content }] });
  return r.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join("").trim();
};

export async function handleTicket(ticket: string) {
  // 1. route with a cheap model
  const kind = await ask("claude-haiku-5-5", `Reply with one word, simple or complex:\n${ticket}`);
  const model = kind.toLowerCase().startsWith("complex") ? "claude-opus-5-5" : "claude-haiku-5-5";

  // 2. chain: draft, then gate, then polish
  const draft = await ask(model, `Draft a helpful support reply:\n${ticket}`);
  if (draft.length < 40) throw new Error("Gate failed: draft too short"); // programmatic check
  return ask(model, `Make this reply friendly and concise. Keep every fact:\n${draft}`);
}
