=== ai1 | E | What is a large language model (LLM)?
**A large language model is a neural network, almost always a transformer, trained on a huge amount of text to predict the next token. Doing that well at scale gives it general abilities: answering questions, writing and editing code, summarising, translating and following instructions.**

### How it works, in one paragraph
Text is split into **tokens**. The model reads the tokens it has so far and outputs a probability for every possible next token. A **decoding** step picks one, appends it, and the loop repeats until a stop condition. Everything the model "knows" is stored in its **weights** (billions of numbers) learned during training. Nothing is looked up at run time unless you give it tools or retrieved documents.

### The three stages that make a useful assistant
- **Pre-training:** next-token prediction on web-scale text and code. This is where knowledge and general skill come from.
- **Instruction tuning (SFT):** training on example prompts and good answers so it follows instructions.
- **Preference training:** RLHF, RLAIF or DPO, so answers are helpful, honest and safe.

### What interviewers want you to say
- An LLM is **stateless**: each API call sees only the messages you send.
- It has a **knowledge cutoff** and can **hallucinate**, so ground it (RAG, tools) when facts matter.
- Capability grows with model size, data and compute (scaling laws), but so do cost and latency.

### Sources
- [Attention Is All You Need (Vaswani et al., 2017)](https://arxiv.org/abs/1706.03762)
- [Language Models are Few-Shot Learners: GPT-3 (Brown et al., 2020)](https://arxiv.org/abs/2005.14165)
- [Scaling Laws for Neural Language Models (Kaplan et al., 2020)](https://arxiv.org/abs/2001.08361)
- [Claude docs: Glossary](https://platform.claude.com/docs/en/about-claude/glossary)
--- code
// Calling an LLM is one HTTP request. Here with the Anthropic TypeScript SDK.
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic(); // reads ANTHROPIC_API_KEY

const response = await client.messages.create({
  model: "claude-opus-5-5",
  max_tokens: 1024,
  messages: [{ role: "user", content: "Explain closures in one sentence." }],
});

// content is an array of blocks; narrow to text before reading
for (const block of response.content) {
  if (block.type === "text") console.log(block.text);
}

// The model is stateless: a follow-up must resend the earlier turns.

=== ai2 | E | What are tokens, and why do they matter?
**Tokens are the units an LLM reads and writes. They are usually sub-word pieces produced by a tokenizer such as byte-pair encoding (BPE). Context limits, pricing, rate limits and speed are all measured in tokens, not characters or words.**

### Rules of thumb
- In English, one token is about 3–4 characters, or roughly ¾ of a word. Code, non-English text and unusual strings use more tokens.
- Each model family has its own tokenizer, so the same text gives **different counts on different models**. Count with the provider's API instead of guessing.
- **Input** and **output** tokens are billed separately, and output usually costs several times more.

### Why it matters in practice
- **Context window:** the system prompt, history, retrieved docs, tool definitions and the answer must all fit.
- **Cost:** a 20k-token system prompt sent on every request adds up fast. Prompt caching helps.
- **Latency:** generation speed is measured in output tokens per second, so long answers are slow answers.
- **Odd behaviour:** tokenization explains why models can miscount letters in a word. The model sees chunks, not characters.

### Sources
- [Neural Machine Translation of Rare Words with Subword Units: BPE (Sennrich et al., 2015)](https://arxiv.org/abs/1508.07909)
- [Claude docs: Token counting](https://platform.claude.com/docs/en/build-with-claude/token-counting)
- [Claude docs: Context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows)
--- code
// Count tokens before sending, e.g. to decide whether to trim history.
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

const messages: Anthropic.MessageParam[] = [
  { role: "user", content: "Summarise this contract: ..." },
];

const { input_tokens } = await client.messages.countTokens({
  model: "claude-opus-5-5",
  system: "You are a careful legal assistant.",
  messages,
});

const BUDGET = 150_000;
if (input_tokens > BUDGET) {
  console.warn(`Prompt is ${input_tokens} tokens; trim or summarise history first`);
}

// After a real call, usage tells you exactly what you paid for:
// response.usage.input_tokens, response.usage.output_tokens

=== ai3 | M | How does self-attention in a transformer work?
**Self-attention lets every token look at every other token in the sequence and decide how much each one matters for its own meaning. Each token is projected into a query (Q), a key (K) and a value (V). Attention weights come from softmax(QKᵀ/√d), and each token's output is the weighted sum of the values.**

### Step by step
1. Embed each token (plus position information) into a vector.
2. Multiply by three learned matrices to get **Q** ("what am I looking for"), **K** ("what do I contain") and **V** ("what I pass on").
3. Score every pair: **Q·K**, scaled by √d so the softmax doesn't saturate.
4. **Softmax** each row into weights that sum to 1.
5. Output = weights × **V**.

### Details that come up in interviews
- **Multi-head attention:** several attention heads run in parallel, each learning a different kind of relationship (syntax, coreference, and so on).
- **Causal mask:** decoder-only LLMs block attention to future tokens, so each token only sees the past. That is what makes next-token prediction work.
- **Cost:** attention is **O(n²)** in sequence length. This is why long contexts are expensive and why FlashAttention, sparse attention and KV caches exist.
- **Why it replaced RNNs:** every position is processed in parallel during training, and long-range dependencies are one step away rather than many.

### Sources
- [Attention Is All You Need (Vaswani et al., 2017)](https://arxiv.org/abs/1706.03762)
- [The Illustrated Transformer (Jay Alammar)](https://jalammar.github.io/illustrated-transformer/)
- [FlashAttention (Dao et al., 2022)](https://arxiv.org/abs/2205.14135)
--- code
// Scaled dot-product attention for one head, in plain TypeScript.
type Matrix = number[][];

const matmul = (a: Matrix, b: Matrix): Matrix =>
  a.map((row) => b[0].map((_, j) => row.reduce((s, v, k) => s + v * b[k][j], 0)));
const transpose = (m: Matrix): Matrix => m[0].map((_, i) => m.map((r) => r[i]));
const softmax = (row: number[]) => {
  const max = Math.max(...row);
  const exps = row.map((x) => Math.exp(x - max)); // subtract max for stability
  const sum = exps.reduce((a, b) => a + b, 0);
  return exps.map((e) => e / sum);
};

export function attention(Q: Matrix, K: Matrix, V: Matrix, causal = true): Matrix {
  const d = Q[0].length;
  const scores = matmul(Q, transpose(K)).map((row, i) =>
    row.map((s, j) => (causal && j > i ? -Infinity : s / Math.sqrt(d))),
  );
  const weights = scores.map(softmax); // each row sums to 1
  return matmul(weights, V);           // weighted mix of values
}

=== ai4 | E | What is a context window?
**The context window is the maximum number of tokens a model can consider in one request: the system prompt, conversation history, tool definitions, retrieved documents and the model's own output, all together. Anything outside it simply doesn't exist for the model.**

### Key points
- Current frontier models offer large windows (hundreds of thousands to a million tokens), but **bigger isn't free**. Cost and latency grow with input size.
- **Long context ≠ perfect recall.** Models use information at the start and end of a long prompt better than information buried in the middle.
- The output budget (`max_tokens`) also comes out of the window.

### Strategies when content doesn't fit, or shouldn't
- **Retrieve** only the relevant chunks (RAG) instead of pasting everything.
- **Summarise or compact** older conversation turns.
- **Trim tool results**: return IDs and short summaries, and let the agent fetch details on demand.
- **Sub-agents:** hand a sub-task to a fresh context and bring back only the result.

### Sources
- [Claude docs: Context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows)
- [Lost in the Middle (Liu et al., 2023)](https://arxiv.org/abs/2307.03172)
- [Anthropic: Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)
--- code
// Keep a chat inside a token budget by dropping the oldest turns.
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();
const MODEL = "claude-opus-5-5";

async function fitToBudget(
  system: string,
  history: Anthropic.MessageParam[],
  budget: number,
): Promise<Anthropic.MessageParam[]> {
  let msgs = [...history];
  while (msgs.length > 1) {
    const { input_tokens } = await client.messages.countTokens({ model: MODEL, system, messages: msgs });
    if (input_tokens <= budget) break;
    msgs = msgs.slice(2); // drop the oldest user+assistant pair
  }
  return msgs;
}

// Better in production: summarise what you drop instead of losing it.

=== ai5 | M | What do temperature, top-p and top-k control?
**They control how the next token is sampled from the model's probability distribution. Temperature reshapes the distribution: low is focused and close to deterministic, high is more varied. Top-k keeps only the k most likely tokens. Top-p (nucleus sampling) keeps the smallest set of tokens whose probabilities add up to p.**

### How each one works
- **Temperature T:** divide the logits by T before the softmax. When T approaches 0 you get greedy decoding (always the top token). T > 1 flattens the distribution and adds randomness.
- **Top-k:** cut the candidate list to the k best tokens, then sample.
- **Top-p:** cut to the "nucleus" that covers probability mass p (for example 0.9). This adapts: it keeps few tokens when the model is confident and more when it isn't.

### Practical guidance
- Use low randomness for extraction, classification and code. Use more for brainstorming and creative writing.
- Tune **one** of them, not all three at once.
- **Temperature 0 is not a guarantee of identical output.** Batching and floating-point effects on the server can still change results.
- **Check your provider.** Some newer models, including recent Claude models, don't accept these parameters and expect you to steer through the prompt and settings like reasoning effort instead.

### Sources
- [The Curious Case of Neural Text Degeneration: nucleus sampling (Holtzman et al., 2019)](https://arxiv.org/abs/1904.09751)
- [Claude API reference: Messages](https://platform.claude.com/docs/en/api/messages)
--- code
// How temperature, top-k and top-p pick a token from raw logits.
function sample(logits: number[], { temperature = 1, topK = Infinity, topP = 1 } = {}): number {
  if (temperature === 0) return logits.indexOf(Math.max(...logits)); // greedy

  const scaled = logits.map((l) => l / temperature);
  const max = Math.max(...scaled);
  let probs = scaled.map((l, i) => ({ i, p: Math.exp(l - max) }));
  const z = probs.reduce((s, x) => s + x.p, 0);
  probs = probs.map((x) => ({ ...x, p: x.p / z })).sort((a, b) => b.p - a.p);

  probs = probs.slice(0, topK); // top-k
  let cum = 0;
  probs = probs.filter((x) => (cum += x.p) - x.p < topP); // top-p nucleus

  const total = probs.reduce((s, x) => s + x.p, 0);
  let r = Math.random() * total;
  for (const x of probs) if ((r -= x.p) <= 0) return x.i;
  return probs[0].i;
}

console.log(sample([2.0, 1.0, 0.1], { temperature: 0.7, topP: 0.9 }));

=== ai6 | M | How are LLMs trained? Explain pre-training, fine-tuning and RLHF.
**Training has three layers. Pre-training on trillions of tokens of next-token prediction gives knowledge and general skill. Supervised fine-tuning on curated instruction/response pairs teaches the assistant format. Preference optimisation (RLHF, RLAIF or DPO) teaches which of several possible answers people actually prefer: more helpful, more honest, safer.**

### 1. Pre-training
- Self-supervised: the text itself is the label.
- This is by far the largest share of the compute. **Scaling laws** guide how to split a budget between model size and data. Chinchilla showed many earlier models were under-trained on data.

### 2. Supervised fine-tuning (SFT)
- Thousands to millions of high-quality demonstrations: prompt → ideal answer.
- Turns a text-completer into something that follows instructions.

### 3. Preference training
- **RLHF:** people rank outputs → train a **reward model** → optimise the policy against it with RL (usually PPO), with a KL penalty so it doesn't drift too far from the SFT model.
- **RLAIF / Constitutional AI:** an AI model gives the feedback, guided by written principles. This reduces the need for human labels.
- **DPO:** skips the separate reward model and optimises directly on preference pairs. It is simpler and more stable.

### Trend worth mentioning
Reasoning models add **reinforcement learning on verifiable tasks** (maths, code with tests), which teaches longer step-by-step thinking.

### Sources
- [Training language models to follow instructions: InstructGPT (Ouyang et al., 2022)](https://arxiv.org/abs/2203.02155)
- [Constitutional AI (Bai et al., 2022)](https://arxiv.org/abs/2212.08073)
- [Training Compute-Optimal LLMs: Chinchilla (Hoffmann et al., 2022)](https://arxiv.org/abs/2203.15556)
- [Hugging Face: Illustrating RLHF](https://huggingface.co/blog/rlhf)
--- code
// The shape of preference data used by RLHF reward models and DPO.
interface PreferencePair {
  prompt: string;
  chosen: string;   // the response people preferred
  rejected: string; // the worse response
}

const dataset: PreferencePair[] = [
  {
    prompt: "How do I reverse an array in JS without mutating it?",
    chosen: "Use `arr.toReversed()` (ES2023) or `[...arr].reverse()`.",
    rejected: "Call arr.reverse(), it returns a new array.", // wrong: it mutates
  },
];

// The DPO loss for one pair, given log-probs from the policy and a frozen reference model:
// loss = -log σ( β * [(logπ(chosen) - logRef(chosen)) - (logπ(rejected) - logRef(rejected))] )
const sigmoid = (x: number) => 1 / (1 + Math.exp(-x));
export function dpoLoss(pc: number, rc: number, pr: number, rr: number, beta = 0.1) {
  return -Math.log(sigmoid(beta * ((pc - rc) - (pr - rr))));
}

=== ai7 | E | What are hallucinations, and how do you reduce them?
**A hallucination is fluent, confident output that is false or unsupported: invented facts, citations, APIs or numbers. It happens because the model is trained to produce plausible text, not verified text, and it has no built-in way to tell "I know this" from "this sounds right".**

### Common causes
- The question is outside its training data or after its knowledge cutoff.
- Prompts that pressure it to answer, with no "I don't know" path.
- Long or noisy contexts where the relevant fact is buried.
- Asking for exact details (quotes, IDs, URLs) from memory.

### Mitigations that work
- **Ground it:** provide the source documents (RAG) and tell it to answer **only** from them.
- **Allow abstention:** "If the documents don't contain the answer, say so."
- **Require citations or quotes**, then check them in code.
- **Use tools** for facts and arithmetic (search, database, calculator) instead of recall.
- **Verify:** a second pass or a judge model checks claims against the sources.
- **Keep the context tight** and put the important material where it's easy to find.

### Sources
- [A Survey on Hallucination in LLMs (Huang et al., 2023)](https://arxiv.org/abs/2311.05232)
- [Claude docs: Reduce hallucinations](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations)
- [Claude docs: Citations](https://platform.claude.com/docs/en/build-with-claude/citations)
--- code
// Grounded answering with an explicit way out, plus a cheap quote check.
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

export async function groundedAnswer(question: string, docs: string) {
  const res = await client.messages.create({
    model: "claude-opus-5-5",
    max_tokens: 1024,
    system:
      "Answer ONLY from the <docs>. Quote the sentence you relied on inside <quote> tags. " +
      "If the docs do not contain the answer, reply exactly: NOT_IN_DOCS.",
    messages: [{ role: "user", content: `<docs>\n${docs}\n</docs>\n\nQuestion: ${question}` }],
  });
  const text = res.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join("");

  // verify: every quoted sentence must really appear in the source
  const quotes = [...text.matchAll(/<quote>([\s\S]*?)<\/quote>/g)].map((m) => m[1].trim());
  const grounded = quotes.every((q) => docs.includes(q));
  return { text, grounded };
}

=== ai8 | M | What are embeddings, and how is similarity measured?
**An embedding is a fixed-length vector that represents the meaning of a piece of text (or an image). Texts with similar meanings get vectors that point in similar directions, so semantic similarity becomes geometry, usually cosine similarity or a dot product.**

### What they're used for
- **Semantic search and RAG retrieval:** embed the query, find the nearest document chunks.
- Clustering, deduplication, recommendation, classification, anomaly detection.

### Similarity measures
- **Cosine similarity:** the angle between vectors, from -1 to 1. It ignores length and is the most common choice.
- **Dot product:** equal to cosine when vectors are normalised to length 1, and faster.
- **Euclidean (L2) distance:** straight-line distance. Gives the same ranking as cosine on normalised vectors.

### Practical points
- Use the **same embedding model** for documents and queries. Vectors from different models can't be compared.
- Changing the model means **re-embedding everything**.
- Choose models by benchmark (MTEB) **and** by testing on your own data.
- Dimensions trade quality for storage and speed (for example 384 versus 3072).
- Some model providers don't offer an embeddings endpoint. Anthropic, for example, points to third-party embedding providers.

### Sources
- [Efficient Estimation of Word Representations: word2vec (Mikolov et al., 2013)](https://arxiv.org/abs/1301.3781)
- [Sentence-BERT (Reimers & Gurevych, 2019)](https://arxiv.org/abs/1908.10084)
- [MTEB leaderboard (Hugging Face)](https://huggingface.co/spaces/mteb/leaderboard)
- [Claude docs: Embeddings](https://platform.claude.com/docs/en/build-with-claude/embeddings)
--- code
// Cosine similarity and a brute-force nearest-neighbour search.
type Vec = number[];

const dot = (a: Vec, b: Vec) => a.reduce((s, v, i) => s + v * b[i], 0);
const norm = (a: Vec) => Math.sqrt(dot(a, a));
export const cosine = (a: Vec, b: Vec) => dot(a, b) / (norm(a) * norm(b));

interface Doc { id: string; text: string; vector: Vec }

export function topK(query: Vec, docs: Doc[], k = 3) {
  return docs
    .map((d) => ({ ...d, score: cosine(query, d.vector) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, k);
}

// `embed()` would call your embedding provider; brute force is fine
// up to ~100k vectors. Beyond that use an ANN index (HNSW) in a vector DB.

=== ai9 | M | What is the KV cache, and why does it speed up inference?
**During generation, each new token has to attend to every earlier token. The KV cache stores the attention keys and values already computed for earlier tokens, so each step only computes Q, K and V for the newest token instead of reprocessing the whole sequence.**

### Why it matters
- **Without a cache**, generating n tokens repeats a growing amount of work at every step.
- **With a cache**, each step is roughly constant work plus one pass of attention over the stored keys and values.
- This is why inference has two phases. **Prefill** processes the prompt in parallel and is compute-bound. **Decode** produces one token at a time and is memory-bandwidth-bound.

### The catch: memory
- The cache grows with **layers × heads × head size × sequence length × batch size**. For long contexts it can be larger than the model weights.
- Ways to shrink it:
  - **Multi-query and grouped-query attention** share K/V across heads.
  - **PagedAttention** (vLLM) stores the cache in pages, like virtual memory, so it isn't fragmented.
  - **Quantising** the cache to 8 or 4 bits.

### Link to prompt caching
Provider "prompt caching" uses the same idea across requests. The processed state of a repeated prefix is reused, which is why cached input tokens are cheaper and faster.

### Sources
- [Efficient Memory Management for LLM Serving with PagedAttention: vLLM (Kwon et al., 2023)](https://arxiv.org/abs/2309.06180)
- [Hugging Face Transformers: Cache strategies](https://huggingface.co/docs/transformers/main/en/kv_cache)
- [Claude docs: Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)
--- code
// Toy decode loop showing what the KV cache saves.
interface KV { keys: number[][]; values: number[][] }

declare function project(token: number, pos: number): { q: number[]; k: number[]; v: number[] };
declare function attend(q: number[], keys: number[][], values: number[][]): number[];
declare function nextToken(hidden: number[]): number;

export function generate(prompt: number[], steps: number): number[] {
  const cache: KV = { keys: [], values: [] };
  const out = [...prompt];

  // prefill: process the prompt once and fill the cache
  let hidden: number[] = [];
  prompt.forEach((t, pos) => {
    const { q, k, v } = project(t, pos);
    cache.keys.push(k);
    cache.values.push(v);
    hidden = attend(q, cache.keys, cache.values);
  });

  // decode: one new token per step, reusing every cached K/V
  for (let s = 0; s < steps; s++) {
    const t = nextToken(hidden);
    out.push(t);
    const { q, k, v } = project(t, out.length - 1);
    cache.keys.push(k);
    cache.values.push(v);
    hidden = attend(q, cache.keys, cache.values);
  }
  return out;
}

=== ai10 | H | Prompting, RAG or fine-tuning: when do you use each?
**Start with prompting. Add RAG when the model needs knowledge it doesn't have: private, fresh or large data. Fine-tune only when you need a behaviour, style or format the model can't reliably follow from instructions and examples, or when you must make a smaller, cheaper model do one narrow task well.**

### Decision guide
| Need | Best tool |
|---|---|
| Better instructions, format, tone | Prompting (+ few-shot examples) |
| Company docs, up-to-date facts, citations | RAG |
| Knowledge that changes often | RAG (re-index, don't retrain) |
| Consistent narrow skill at high volume, low cost | Fine-tune a smaller model |
| Strict output schema | Structured outputs or strict tool use |
| Take actions, live data | Tools or agents |

### Trade-offs to mention
- **Prompting:** fastest to iterate, no infrastructure. Limited by context size and cost per call.
- **RAG:** fresh, traceable knowledge with citations. Adds retrieval quality as a new place for things to fail (chunking, ranking).
- **Fine-tuning:** needs curated data, an eval set and retraining when the base model changes. Bad at *adding facts*. Good at *shaping behaviour*.
- They **combine**: a fine-tuned model can still use RAG and tools.

### The interview answer
"I'd build an eval set first, try prompting, add retrieval if failures come from missing knowledge, and only fine-tune if failures are about behaviour and the volume justifies it."

### Sources
- [Retrieval-Augmented Generation (Lewis et al., 2020)](https://arxiv.org/abs/2005.11401)
- [LoRA (Hu et al., 2021)](https://arxiv.org/abs/2106.09685)
- [Claude docs: Prompt engineering overview](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview)
--- code
// A tiny eval harness: the thing that should drive the choice.
interface Case { input: string; expected: string }

type Variant = (input: string) => Promise<string>;

export async function compare(cases: Case[], variants: Record<string, Variant>) {
  const scores: Record<string, number> = {};
  for (const [name, run] of Object.entries(variants)) {
    let pass = 0;
    for (const c of cases) {
      const out = await run(c.input);
      if (out.toLowerCase().includes(c.expected.toLowerCase())) pass++;
    }
    scores[name] = pass / cases.length;
  }
  return scores; // e.g. { prompt: 0.62, "prompt+rag": 0.91, "fine-tuned": 0.88 }
}

// Pick the cheapest variant that clears your quality bar.
