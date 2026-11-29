=== ai41 | M | How do you evaluate LLM applications?
**Build an eval set of real inputs with defined success criteria, score outputs automatically wherever you can, and run it on every prompt, model or code change, just like tests. Use exact or programmatic checks first, LLM-as-judge with a rubric for subjective qualities, and human review to calibrate the judge and spot-check.**

### Building the eval set
- Start with **20–100 real cases** from logs or user research, including edge cases and adversarial inputs.
- Define **success criteria** that are specific and measurable: "valid JSON with the right category" beats "good output".
- Add every production failure as a new case, so it can't regress.

### Grading methods, best first
1. **Code-based:** exact match, regex, JSON schema, unit tests on generated code, SQL result equality.
2. **LLM-as-judge:** a rubric, a score per criterion, reasoning before the score. Watch for **position bias, length bias and self-preference**. Swap the order and use a different model where you can.
3. **Human:** the gold standard but slow. Use it to label calibration sets.

### Online
Also track production signals: thumbs up or down, edits, retries, escalations, task completion. Offline evals and live metrics complement each other.

### Sources
- [Claude docs: Define success criteria and build evaluations](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests)
- [Judging LLM-as-a-Judge with MT-Bench (Zheng et al., 2023)](https://arxiv.org/abs/2306.05685)
- [G-Eval (Liu et al., 2023)](https://arxiv.org/abs/2303.16634)
--- code
// An eval runner: code checks first, LLM judge for tone, a CI pass threshold.
import Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";

interface Case { input: string; mustMention: string[] }
const client = new Anthropic();
const Grade = z.object({ reasoning: z.string(), polite: z.boolean(), score: z.number().int().min(1).max(5) });

export async function runEvals(cases: Case[], app: (input: string) => Promise<string>) {
  let passed = 0;
  for (const c of cases) {
    const out = await app(c.input);
    const codeOk = c.mustMention.every((m) => out.toLowerCase().includes(m.toLowerCase()));

    const judged = await client.messages.parse({
      model: "claude-opus-5-5",
      max_tokens: 1024,
      messages: [{ role: "user", content: `Grade this support reply for politeness and helpfulness (1-5).\n<reply>${out}</reply>` }],
      output_config: { format: zodOutputFormat(Grade) },
    });
    if (codeOk && judged.parsed_output && judged.parsed_output.score >= 4) passed++;
  }
  const rate = passed / cases.length;
  if (rate < 0.9) throw new Error(`Eval pass rate ${rate.toFixed(2)} below 0.90`);
  return rate;
}

=== ai42 | H | How do you make AI agents safe in production?
**Assume the model can be wrong or manipulated, and build so that mistakes are limited and recoverable: least-privilege tools, sandboxed execution, a person approving consequential actions, checks in code on every tool call, limits on spend and steps, and full audit logs. The OWASP Top 10 for LLM Applications is a good checklist to walk through.**

### OWASP LLM risks to know
Prompt injection · sensitive information disclosure · supply chain · data and model poisoning · improper output handling · excessive agency · system prompt leakage · vector and embedding weaknesses · misinformation · unbounded consumption.

### Controls
- **Least privilege:** scoped credentials per tool, read-only by default, separate service accounts.
- **Sandbox:** run code in containers or VMs with no secrets and an outbound network allowlist.
- **People in the loop** for payments, deletes, external messages and production deploys.
- **Validate outputs:** never pass model output to `eval`, SQL, a shell or HTML without validating or escaping it.
- **Rate and budget limits** per user and per run, plus timeouts.
- **Audit trail:** log prompts, tool calls, arguments, results and who approved what.
- **Kill switch:** be able to turn off a tool or an agent instantly.
- **Red-team:** jailbreak and injection suites in CI.

### Sources
- [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/)
- [Claude docs: Mitigate jailbreaks and prompt injections](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks)
- [Anthropic: Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)
--- code
// A guarded tool executor: allowlist, argument validation, approval, budget, audit.
import { z } from "zod";

const Tools = {
  read_file: { schema: z.object({ path: z.string().regex(/^docs\/[\w\-/]+\.md$/) }), risky: false },
  send_email: { schema: z.object({ to: z.string().email(), body: z.string().max(5000) }), risky: true },
} as const;

type Ctx = { spentUsd: number; budgetUsd: number; approve: (msg: string) => Promise<boolean>; audit: (e: object) => void };

export async function guardedCall(name: string, rawInput: unknown, ctx: Ctx) {
  const tool = Tools[name as keyof typeof Tools];
  if (!tool) return { error: `Tool ${name} is not allowed` };

  const parsed = tool.schema.safeParse(rawInput);
  if (!parsed.success) return { error: `Invalid arguments: ${parsed.error.message}` };

  if (ctx.spentUsd > ctx.budgetUsd) return { error: "Budget exhausted; stopping." };
  if (tool.risky && !(await ctx.approve(`${name} ${JSON.stringify(parsed.data)}`))) {
    ctx.audit({ name, input: parsed.data, approved: false });
    return { error: "User declined" };
  }
  ctx.audit({ name, input: parsed.data, approved: true, at: new Date().toISOString() });
  return { ok: await dispatch(name, parsed.data) };
}

declare function dispatch(name: string, input: unknown): Promise<string>;

=== ai43 | M | How do you reduce the cost and latency of an LLM app?
**Send fewer tokens, pay less per token, and wait less for each one. Cache repeated prompt prefixes, trim context, use the cheapest model that passes your evals for each step, stream output, run independent calls in parallel, batch work that isn't urgent, and cap output length. Judge cost per completed task, not per request.**

### Cost levers
- **Prompt caching** for stable system prompts, tools and documents. A large discount on cached reads.
- **Model routing:** small models for classification and extraction, big models only for hard reasoning.
- **Effort or reasoning level:** low for simple routes, high only where evals show a gain.
- **Batch APIs** for offline jobs (evals, backfills). Anthropic's Message Batches API costs 50% less; most batches finish within an hour, and every batch within 24 hours.
- **Shrink inputs:** retrieve fewer, better chunks. Summarise long history. Return short tool results.
- **Cap outputs:** a sensible `max_tokens`, and ask for concise answers.

### Latency levers
- **Streaming** for perceived speed (time to first token).
- **Parallel** tool calls and sub-tasks.
- **Caching** also cuts time to first token on long prompts.
- **Fewer round trips:** combine steps, avoid needless agent loops.
- Faster model or speed tiers where available.

### Measure
Log tokens, cache hits, latency percentiles and cost **per feature**. Optimise the biggest line first.

### Sources
- [Claude docs: Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)
- [Claude docs: Batch processing](https://platform.claude.com/docs/en/build-with-claude/batch-processing)
- [Claude docs: Models overview](https://platform.claude.com/docs/en/about-claude/models/overview)
--- code
// Offline work through the Message Batches API (async, discounted).
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

export async function summariseAll(docs: { id: string; text: string }[]) {
  const batch = await client.messages.batches.create({
    requests: docs.map((d) => ({
      custom_id: d.id,
      params: {
        model: "claude-haiku-5-5",
        max_tokens: 300,
        messages: [{ role: "user", content: `Summarise in 2 sentences:\n${d.text}` }],
      },
    })),
  });

  let status = batch.processing_status;
  while (status !== "ended") {
    await new Promise((r) => setTimeout(r, 30_000));
    status = (await client.messages.batches.retrieve(batch.id)).processing_status;
  }

  const out = new Map<string, string>();
  for await (const r of await client.messages.batches.results(batch.id)) {
    if (r.result.type === "succeeded") {
      const text = r.result.message.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join("");
      out.set(r.custom_id, text); // results come back in ANY order: key by custom_id
    }
  }
  return out;
}

=== ai44 | M | How do you handle rate limits, retries and errors with LLM APIs?
**Retry only what can succeed on retry: 429 rate limits, 5xx/overloaded errors, timeouts and network failures. Use exponential backoff with jitter, and respect the `retry-after` header. Don't retry 400-type errors: fix the request. Add timeouts, limits on how many calls run at once, and a fallback path so one slow provider doesn't take your app down.**

### Error classes
- **400 invalid request / 413 too large:** a bug in your request. Don't retry.
- **401 / 403:** auth or permission problems. Alert, don't retry.
- **429 rate limited:** back off. Limits usually cover requests per minute **and** input and output tokens per minute.
- **500 / 529 overloaded:** temporary. Retry with backoff, possibly fall back to another model or region.
- **Refusal / safety stop:** not an error code. Handle it in your app logic.

### Resilience patterns
- **Exponential backoff + full jitter**, so clients don't all retry at the same moment.
- **Concurrency limits / token buckets** on your side, to stay under the limits.
- **Idempotency**: a retried request must not, for example, send an email twice.
- **Circuit breaker** and **fallback model** when the error rate spikes.
- Official SDKs already retry some errors, so know the defaults before adding your own retry loop on top.

### Sources
- [Claude docs: Rate limits](https://platform.claude.com/docs/en/api/rate-limits)
- [Claude docs: API errors](https://platform.claude.com/docs/en/api/errors)
- [AWS Builders' Library: Timeouts, retries and backoff with jitter](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/)
--- code
// Typed error handling + backoff with jitter on top of the SDK's own retries.
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({ maxRetries: 2, timeout: 60_000 }); // SDK-level retries + timeout (ms)

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function callWithBackoff(params: Anthropic.MessageCreateParamsNonStreaming, attempts = 4) {
  for (let i = 0; ; i++) {
    try {
      return await client.messages.create(params);
    } catch (err) {
      const retryable =
        err instanceof Anthropic.RateLimitError ||
        err instanceof Anthropic.InternalServerError ||
        err instanceof Anthropic.APIConnectionError;
      if (!retryable || i >= attempts - 1) throw err; // BadRequest, Auth etc: fail fast

      const header = err instanceof Anthropic.APIError ? err.headers?.get("retry-after") : null;
      const base = header ? Number(header) * 1000 : 1000 * 2 ** i;
      await sleep(Math.random() * base); // full jitter
    }
  }
}

=== ai45 | M | How do you monitor and debug LLM apps and agents in production?
**Trace every request end to end: the prompt, model and settings, retrieved context, each tool call with its arguments and results, token usage, latency, cost and the final output. Tie each trace to a user session and to feedback. Agents fail in long, branching ways, and without traces you can't tell whether retrieval, the prompt, a tool or the model was at fault.**

### What to capture
- **Spans** per LLM call, tool call and retrieval step, nested under one trace per task.
- **Inputs and outputs** (with PII redacted), model ID, settings, stop reason.
- **Usage:** input, output and cached tokens, cost, latency (time to first token and total).
- **Quality signals:** user feedback, eval scores, guardrail triggers, refusals, retries.

### Standards and tools
- **OpenTelemetry GenAI semantic conventions** define standard attributes (`gen_ai.request.model`, `gen_ai.usage.input_tokens`, and so on), so traces work with any backend.
- Many LLM observability tools take OTel traces. Pick one that lets you **replay** a trace as an eval case.

### Debugging workflow
Find bad traces (low feedback, errors) → inspect the step where it went wrong → turn it into an eval case → fix → confirm the eval passes.

### Sources
- [OpenTelemetry: Semantic conventions for generative AI](https://opentelemetry.io/docs/specs/semconv/gen-ai/)
- [Anthropic: How we built our multi-agent research system (observability lessons)](https://www.anthropic.com/engineering/multi-agent-research-system)
--- code
// Wrap LLM calls in OpenTelemetry spans with GenAI attributes.
import { trace, SpanStatusCode } from "@opentelemetry/api";
import Anthropic from "@anthropic-ai/sdk";

const tracer = trace.getTracer("devqna-ai");
const client = new Anthropic();

export async function tracedCall(params: Anthropic.MessageCreateParamsNonStreaming) {
  return tracer.startActiveSpan(`chat ${params.model}`, async (span) => {
    span.setAttributes({
      "gen_ai.operation.name": "chat",
      "gen_ai.provider.name": "anthropic",
      "gen_ai.request.model": params.model,
      "gen_ai.request.max_tokens": params.max_tokens,
    });
    try {
      const res = await client.messages.create(params);
      span.setAttributes({
        "gen_ai.response.model": res.model,
        "gen_ai.response.finish_reasons": [res.stop_reason ?? "unknown"],
        "gen_ai.usage.input_tokens": res.usage.input_tokens,
        "gen_ai.usage.output_tokens": res.usage.output_tokens,
      });
      return res;
    } catch (e) {
      span.recordException(e as Error);
      span.setStatus({ code: SpanStatusCode.ERROR });
      throw e;
    } finally {
      span.end();
    }
  });
}

=== ai46 | H | What is context engineering, and how do you manage context in long-running agents?
**Context engineering is deciding exactly which tokens the model sees at each step (instructions, tools, history, retrieved data, tool results) so it has what it needs and as little else as possible. In long-running agents the context fills up with old tool output, so you compact it, clear stale results, store notes outside the context, and use sub-agents with their own clean contexts.**

### Why it matters
- Context is a **limited budget of attention**. More tokens can mean **worse** focus ("context rot") as well as higher cost.
- Agents gather context quickly: a few file reads or searches can add tens of thousands of tokens.

### Techniques
- **Compaction:** summarise the conversation when it nears a limit and continue from the summary. Some APIs do this on the server.
- **Clearing tool results:** drop old, bulky tool outputs and keep only what's needed.
- **Structured notes / memory files:** the agent writes progress, decisions and todos to a file it can re-read later.
- **Just-in-time retrieval:** keep lightweight references (paths, IDs, URLs) and load the content only when needed.
- **Sub-agents:** delegate heavy reading and get back a short summary.
- **Lean tool design:** short results, pagination, filters, a `detail` level.
- **A stable prefix** so the prompt cache keeps working while the tail changes.

### Sources
- [Anthropic: Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
- [Claude docs: Compaction](https://platform.claude.com/docs/en/build-with-claude/compaction)
- [Claude docs: Context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows)
--- code
// Server-side compaction (beta): the API summarises old context automatically.
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();
const messages: Anthropic.Beta.BetaMessageParam[] = [];

export async function agentTurn(userMessage: string) {
  messages.push({ role: "user", content: userMessage });

  const res = await client.beta.messages.create({
    betas: ["compact-2026-01-12"],
    model: "claude-opus-5-5",
    max_tokens: 16000,
    messages,
    context_management: { edits: [{ type: "compact_20260112" }] },
  });

  // append the FULL content: compaction blocks must be sent back next turn
  messages.push({ role: "assistant", content: res.content });

  return res.content
    .filter((b): b is Anthropic.Beta.BetaTextBlock => b.type === "text")
    .map((b) => b.text)
    .join("");
}

=== ai47 | H | How is LLM inference optimised for serving at scale?
**Serving is limited by GPU memory and memory bandwidth more than by raw compute. The main techniques are: continuous batching to keep the GPU busy, PagedAttention for efficient KV-cache memory, quantisation to shrink weights, FlashAttention for faster attention kernels, speculative decoding to emit several tokens per expensive forward pass, prefix caching, and parallelism (tensor or pipeline) for models too big for one GPU.**

### The techniques
- **Continuous (in-flight) batching:** add and remove sequences from the batch at every decode step, instead of waiting for the whole batch to finish.
- **PagedAttention (vLLM):** stores the KV cache in fixed-size blocks, which cuts fragmentation and allows larger batches and prefix sharing.
- **Quantisation:** INT8 or 4-bit weights (GPTQ, AWQ), sometimes a quantised KV cache. Less memory and faster, with a small quality cost.
- **FlashAttention:** an IO-aware attention kernel that avoids building the full n×n matrix in slow memory.
- **Speculative decoding:** a small draft model proposes k tokens, the big model checks them in one pass, and the accepted tokens are output. The result is **identical** to what the big model would have produced, just faster.
- **Prefix caching:** reuse the KV cache for shared prompt prefixes across requests.
- **Separating prefill and decode** onto different hardware pools.

### Metrics
Time to first token (TTFT), time per output token (TPOT), throughput (tokens per second per GPU), and cost per million tokens. These trade off: larger batches raise throughput but also latency.

### Sources
- [vLLM / PagedAttention (Kwon et al., 2023)](https://arxiv.org/abs/2309.06180)
- [Fast Inference via Speculative Decoding (Leviathan et al., 2022)](https://arxiv.org/abs/2211.17192)
- [FlashAttention (Dao et al., 2022)](https://arxiv.org/abs/2205.14135)
- [GPTQ quantization (Frantar et al., 2022)](https://arxiv.org/abs/2210.17323)
- [vLLM documentation](https://docs.vllm.ai/)
--- code
// Speculative decoding, greedy version: draft k tokens cheaply, verify in one big pass.
declare function draftNext(ctx: number[]): number;             // small, fast model
declare function targetArgmaxAll(ctx: number[], k: number): number[]; // big model, ONE forward pass:
// returns the big model's own greedy choice at each of the last k+1 positions

export function speculativeStep(ctx: number[], k = 4): number[] {
  // 1. draft k tokens with the small model
  const draft: number[] = [];
  for (let i = 0; i < k; i++) draft.push(draftNext([...ctx, ...draft]));

  // 2. verify all k positions with a single big-model pass
  const target = targetArgmaxAll([...ctx, ...draft], k);

  // 3. accept the longest matching prefix, then take the big model's token at the first mismatch
  const accepted: number[] = [];
  for (let i = 0; i < k; i++) {
    if (draft[i] === target[i]) accepted.push(draft[i]);
    else { accepted.push(target[i]); return accepted; }
  }
  accepted.push(target[k]); // all matched: one bonus token
  return accepted;          // 1..k+1 tokens for one expensive pass
}

=== ai48 | M | How are AI agents benchmarked?
**Agent benchmarks measure end-to-end task success in realistic environments, not single answers. SWE-bench gives a real GitHub issue and checks whether the agent's patch makes the hidden tests pass. GAIA tests assistant tasks that need browsing and tools. τ-bench (tau-bench) simulates customer-service conversations with tools and policies. AgentBench covers several interactive environments.**

### Well-known benchmarks
- **SWE-bench / SWE-bench Verified:** resolve real Python repo issues, graded by unit tests. Verified is a human-checked subset.
- **GAIA:** general assistant questions with clear answers that need several steps and tools.
- **τ-bench:** a tool–agent–user loop in retail and airline domains, with policy rules. Reports pass^k, meaning consistency over k tries.
- **AgentBench:** operating system, database, web and game environments.

### Interpreting results carefully
- **Contamination:** benchmark data may have leaked into training data.
- **Scaffolding matters:** the same model scores very differently with a different agent harness.
- **Variance:** run several attempts. Report pass@1 **and** consistency.
- Public benchmarks ≠ **your** task. Build an internal eval from your own workflows.

### Sources
- [SWE-bench (Jimenez et al., 2023)](https://arxiv.org/abs/2310.06770)
- [SWE-bench leaderboard](https://www.swebench.com/)
- [GAIA (Mialon et al., 2023)](https://arxiv.org/abs/2311.12983)
- [τ-bench (Yao et al., 2024)](https://arxiv.org/abs/2406.12045)
- [AgentBench (Liu et al., 2023)](https://arxiv.org/abs/2308.03688)
--- code
// pass@1 and pass^k (all k trials succeed) from repeated agent runs.
type Trials = boolean[]; // results of k independent attempts on one task

export function passAt1(tasks: Trials[]) {
  const perTask = tasks.map((t) => t.filter(Boolean).length / t.length);
  return perTask.reduce((a, b) => a + b, 0) / tasks.length;
}

// pass^k: the chance that ALL k attempts succeed (a reliability measure, as in τ-bench)
export function passHatK(tasks: Trials[], k: number) {
  const choose = (n: number, r: number) => {
    let c = 1;
    for (let i = 0; i < r; i++) c = (c * (n - i)) / (i + 1);
    return c;
  };
  const perTask = tasks.map((t) => {
    const n = t.length, c = t.filter(Boolean).length;
    return c < k ? 0 : choose(c, k) / choose(n, k);
  });
  return perTask.reduce((a, b) => a + b, 0) / tasks.length;
}

console.log(passAt1([[true, true, false], [true, false, false]])); // 0.5
console.log(passHatK([[true, true, false], [true, true, true]], 2)); // (1/3 + 1) / 2

=== ai49 | M | How do you test code that calls an LLM?
**Split it into layers. Unit-test your own logic with the LLM mocked: prompt building, parsing, tool dispatch, error handling. Run a smaller set of integration tests against the real API for contract checks. Measure quality with evals, which check properties and pass rates rather than exact strings. LLM output varies, so assert on structure and behaviour, not on wording.**

### The layers
- **Unit (mocked, fast, in every CI run):**
  - Prompt templates render correctly.
  - Parsers handle malformed output.
  - The agent loop handles `tool_use`, errors and step limits.
  - Retries happen only for retryable errors.
- **Contract (real API, few cases):** the schema still validates, the tools are still called, auth and config work.
- **Evals (real API, many cases, nightly or on prompt changes):** pass rates against a threshold, tracked over time.

### Techniques
- **Record and replay** fixtures of real responses for deterministic tests.
- **Property assertions:** valid JSON, category in the enum, mentions the order ID, under N words, no PII.
- **Snapshot prompts, not outputs**: catch accidental prompt changes in code review.
- Separate **flaky** checks (quality) from **blocking** ones (correctness of your code).

### Sources
- [Claude docs: Define success criteria and build evaluations](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests)
- [Anthropic: Writing effective tools for AI agents (evaluation section)](https://www.anthropic.com/engineering/writing-tools-for-agents)
--- code
// Unit-testing an LLM feature with an injected, mocked client (Vitest).
import { describe, it, expect, vi } from "vitest";

type Llm = (prompt: string) => Promise<string>;

// code under test: depends on an injected LLM function
export async function classify(ticket: string, llm: Llm) {
  const raw = await llm(`Classify as bug|question|other. JSON {"label":...}\n${ticket}`);
  try {
    const { label } = JSON.parse(raw);
    return ["bug", "question", "other"].includes(label) ? label : "other";
  } catch {
    return "other"; // malformed output must not crash
  }
}

describe("classify", () => {
  it("parses a valid label", async () => {
    const llm = vi.fn().mockResolvedValue('{"label":"bug"}');
    expect(await classify("app crashes", llm)).toBe("bug");
    expect(llm.mock.calls[0][0]).toContain("app crashes"); // prompt includes input
  });

  it("falls back on malformed or unexpected output", async () => {
    expect(await classify("x", vi.fn().mockResolvedValue("Sure! It's a bug"))).toBe("other");
    expect(await classify("x", vi.fn().mockResolvedValue('{"label":"urgent"}'))).toBe("other");
  });
});

=== ai50 | H | System design: how would you build an AI customer-support agent?
**Start from the workflow, not the model. Ground answers in a help-centre RAG index, give the agent a small set of scoped tools (look up an order, check a refund policy, create a ticket), require approval or hard policy checks for money-moving actions, hand off to people when confidence is low or the customer asks, and run evals plus tracing from day one. Measure resolution rate, CSAT and escalation accuracy, not just answer quality.**

### Architecture
1. **Channel layer:** chat widget or email → conversation service (auth, session, rate limits).
2. **Router:** classify intent and risk. FAQs go to a cheap path, account actions go to the agent.
3. **Agent:** system prompt with the policies, plus tools:
   - `search_help_center` (RAG)
   - `get_order(order_id)`, scoped to the authenticated customer
   - `issue_refund(order_id, amount)`, with hard limits in code and approval above a threshold
   - `escalate_to_human(summary)`
4. **Guardrails:** PII redaction in logs, injection-aware handling of customer text, output checks (no promises outside policy).
5. **Memory:** conversation state, plus a short customer profile (no raw history dumps).
6. **Observability and evals:** traces, cost per conversation, an eval set built from real transcripts, regression tests.

### Key trade-offs to discuss
- **Workflow vs agent:** use deterministic flows for refunds and cancellations, and agent flexibility for diagnosis.
- **Model mix:** a small model for routing and summaries, a strong model for hard cases.
- **Handoff:** pass a summary plus the full transcript so the customer never repeats themselves.
- **Rollout:** shadow mode → assist mode (drafts for people to send) → autonomy on low-risk intents.

### Sources
- [Anthropic: Building effective agents (customer support example)](https://www.anthropic.com/engineering/building-effective-agents)
- [τ-bench: tool-agent-user benchmark for support domains (Yao et al., 2024)](https://arxiv.org/abs/2406.12045)
- [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/)
- [Claude docs: Tool use overview](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview)
--- code
// Support-agent tools with policy enforced in code, not in the prompt.
import Anthropic from "@anthropic-ai/sdk";

export const supportTools: Anthropic.Tool[] = [
  {
    name: "get_order",
    description: "Fetch an order belonging to the signed-in customer. Returns status, items, total.",
    input_schema: { type: "object", properties: { order_id: { type: "string" } }, required: ["order_id"] },
  },
  {
    name: "issue_refund",
    description: "Refund part or all of an order. Only for orders delivered in the last 30 days.",
    input_schema: {
      type: "object",
      properties: { order_id: { type: "string" }, amount: { type: "number" }, reason: { type: "string" } },
      required: ["order_id", "amount", "reason"],
    },
  },
  {
    name: "escalate_to_human",
    description: "Hand off to a human agent with a short summary. Use when unsure or the customer asks.",
    input_schema: { type: "object", properties: { summary: { type: "string" } }, required: ["summary"] },
  },
];

declare const db: { order(id: string, customerId: string): Promise<{ total: number; deliveredAt: Date } | null> };

export async function issueRefund(customerId: string, input: { order_id: string; amount: number }) {
  const order = await db.order(input.order_id, customerId); // scoped to THIS customer
  if (!order) return "Error: order not found for this customer.";
  const days = (Date.now() - order.deliveredAt.getTime()) / 864e5;
  if (days > 30) return "Error: outside the 30-day refund window. Offer escalation.";
  if (input.amount > order.total) return "Error: amount exceeds order total.";
  if (input.amount > 100) return "PENDING_APPROVAL: a human will review refunds over $100.";
  return `Refunded $${input.amount.toFixed(2)} on ${input.order_id}.`;
}
