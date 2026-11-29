=== ai21 | E | What is Retrieval-Augmented Generation (RAG)?
**RAG answers a question by first retrieving relevant passages from your own data, then giving them to the LLM as context, so the answer is grounded in sources the model was never trained on. It's the standard way to build "chat with your docs", support bots and internal knowledge assistants.**

### The pipeline
1. **Ingest:** load the documents → split into chunks → embed each chunk → store in a vector index (with metadata).
2. **Retrieve:** embed the user's query → find the nearest chunks. Often combined with keyword search and a reranker.
3. **Generate:** put the top chunks in the prompt → "answer using only these sources, cite them".

### Why use it
- **Fresh and private knowledge** without retraining. Update the index, not the model.
- **Fewer hallucinations** and **citations** users can check.
- **Access control:** filter retrieval by the user's permissions.

### Where it fails
- **Retrieval misses:** bad chunking, vocabulary mismatch, the answer spread across many docs.
- **Too much context:** relevant passages get lost among noise.
- The model **ignores the sources** or blends them with its own memory.

Debug retrieval and generation **separately**.

### Sources
- [Retrieval-Augmented Generation for Knowledge-Intensive NLP (Lewis et al., 2020)](https://arxiv.org/abs/2005.11401)
- [Anthropic: Introducing Contextual Retrieval](https://www.anthropic.com/news/contextual-retrieval)
- [Claude docs: Citations](https://platform.claude.com/docs/en/build-with-claude/citations)
--- code
// Minimal RAG: retrieve top chunks, then answer with numbered citations.
import Anthropic from "@anthropic-ai/sdk";

declare function embed(text: string): Promise<number[]>;
declare function vectorSearch(v: number[], k: number): Promise<{ id: string; text: string; source: string }[]>;

const client = new Anthropic();

export async function ragAnswer(question: string) {
  const hits = await vectorSearch(await embed(question), 5);
  const context = hits
    .map((h, i) => `<source id="${i + 1}" ref="${h.source}">\n${h.text}\n</source>`)
    .join("\n");

  const res = await client.messages.create({
    model: "claude-opus-5-5",
    max_tokens: 1024,
    system: "Answer only from the sources. Cite like [1]. If the sources don't cover it, say you don't know.",
    messages: [{ role: "user", content: `${context}\n\nQuestion: ${question}` }],
  });
  return res.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join("");
}

=== ai22 | M | How do you chunk documents for RAG?
**Chunking splits documents into pieces small enough to retrieve precisely but large enough to make sense on their own. Typical choices are 200–1000 tokens with 10–20% overlap, splitting on the document's structure (headings, paragraphs, code blocks) rather than at a fixed character count.**

### Strategies
- **Fixed size + overlap:** simple and a reasonable baseline. Can cut sentences or ideas in half.
- **Recursive or structural:** split by heading, then paragraph, then sentence. Respects meaning.
- **Format-aware:** Markdown sections, HTML elements, code by function or class, tables kept whole.
- **Semantic:** start a new chunk where embedding similarity between sentences drops.
- **Parent-child:** retrieve small chunks for precision, then pass the bigger parent section to the LLM.

### Make chunks stand on their own
- Add the **title, section path and source URL** to each chunk as metadata, or as a text prefix.
- **Contextual retrieval:** have an LLM write a 1–2 sentence summary of where the chunk sits in the document and prepend it before embedding (and before BM25 indexing). In Anthropic's tests this cut failed retrievals by 49%, and by 67% when combined with reranking.

### Tune with data
There's no single right size. Measure **retrieval recall@k** on real questions for a few chunk sizes.

### Sources
- [Anthropic: Introducing Contextual Retrieval](https://www.anthropic.com/news/contextual-retrieval)
- [Retrieval-Augmented Generation (Lewis et al., 2020)](https://arxiv.org/abs/2005.11401)
--- code
// Structure-aware chunker: split Markdown by headings, then pack paragraphs
// up to a size limit with overlap, keeping the heading path as context.
interface Chunk { text: string; heading: string; source: string }

export function chunkMarkdown(md: string, source: string, maxChars = 2000, overlap = 200): Chunk[] {
  const chunks: Chunk[] = [];
  const sections = md.split(/^(?=#{1,3} )/m); // each section starts at a heading

  for (const section of sections) {
    const heading = section.match(/^#{1,3} (.+)$/m)?.[1] ?? "";
    const body = section.replace(/^#{1,3} .+\n?/, ""); // heading goes in as a prefix, not twice
    const paras = body.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
    let buf = "";
    for (const p of paras) {
      if (buf && buf.length + p.length > maxChars) {
        chunks.push({ text: `${heading}\n\n${buf}`, heading, source });
        buf = buf.slice(-overlap); // carry a tail forward as overlap
      }
      buf += (buf ? "\n\n" : "") + p;
    }
    if (buf.trim()) chunks.push({ text: `${heading}\n\n${buf}`, heading, source });
  }
  return chunks;
}

=== ai23 | M | What is a vector database, and how does approximate nearest-neighbour search work?
**A vector database stores embeddings with metadata and answers "which vectors are closest to this one?" fast, using approximate nearest-neighbour (ANN) indexes such as HNSW or IVF instead of comparing against every vector. You give up a little recall for search that stays fast across millions or billions of vectors.**

### Common index types
- **Flat (brute force):** exact results. Fine up to around 100k vectors.
- **HNSW:** a layered graph that you walk greedily from coarse to fine. High recall and fast, but uses a lot of memory. The usual default.
- **IVF:** clusters the vectors with k-means and searches only the closest clusters.
- **Product quantisation (PQ):** compresses vectors to save memory, with some loss of precision.

### What a production vector store also gives you
- **Metadata filtering** (tenant, permissions, date) alongside the similarity search.
- **Hybrid search** (vector + keyword), upserts and deletes, replication.

### Choosing one
- Already on Postgres? **pgvector** is often enough.
- Want a library rather than a service? **FAISS**.
- Very large scale or fully managed: a dedicated vector DB.
- Settings to tune include HNSW's `ef_search` and `M`, which trade recall against latency.

### Sources
- [Efficient and robust ANN search using HNSW graphs (Malkov & Yashunin, 2016)](https://arxiv.org/abs/1603.09320)
- [FAISS (Meta AI)](https://github.com/facebookresearch/faiss)
- [pgvector: vector similarity search for Postgres](https://github.com/pgvector/pgvector)
- [Pinecone: HNSW explained](https://www.pinecone.io/learn/series/faiss/hnsw/)
--- code
// pgvector with node-postgres: schema, HNSW index and a filtered k-NN query.
import { Pool } from "pg";

const db = new Pool();

export async function setup() {
  await db.query(`CREATE EXTENSION IF NOT EXISTS vector`);
  await db.query(`
    CREATE TABLE IF NOT EXISTS chunks (
      id bigserial PRIMARY KEY,
      tenant_id text NOT NULL,
      content text NOT NULL,
      embedding vector(1024) NOT NULL
    )`);
  // HNSW index using cosine distance
  await db.query(`CREATE INDEX IF NOT EXISTS chunks_hnsw ON chunks USING hnsw (embedding vector_cosine_ops)`);
}

export async function search(tenantId: string, queryVec: number[], k = 5) {
  const { rows } = await db.query(
    `SELECT id, content, 1 - (embedding <=> $2) AS similarity
       FROM chunks
      WHERE tenant_id = $1            -- permission filter
      ORDER BY embedding <=> $2       -- <=> is cosine distance
      LIMIT $3`,
    [tenantId, JSON.stringify(queryVec), k],
  );
  return rows;
}

=== ai24 | M | What are hybrid search and reranking, and why do they improve RAG?
**Hybrid search runs keyword search (BM25) and vector search together and merges the results, so you catch both exact terms (error codes, names, SKUs) and paraphrases. A reranker, usually a cross-encoder model, then rescores the top ~50 candidates against the query and keeps the best few. Together they usually give much better retrieval than embeddings alone.**

### Why embeddings alone aren't enough
- Dense vectors are good at **meaning** but weak on **exact tokens**. "Error E1042" and "Error E1043" look nearly identical as vectors.
- BM25 is good at exact terms but misses synonyms ("cancel subscription" vs "end my plan").

### Merging results
- **Reciprocal Rank Fusion (RRF):** score = Σ 1/(k + rank) across result lists, with k ≈ 60. It needs no score normalisation, which is why it's popular.
- Weighted score blending is the alternative, but it needs normalised scores.

### Reranking
- **Bi-encoders** (embeddings) encode the query and the doc **separately**. Fast, used for recall.
- **Cross-encoders** read query and doc **together**. Slower but much more precise.
- The usual setup: retrieve the top 50–150 with hybrid search, rerank, keep 5–20 for the prompt.

### Sources
- [Reciprocal Rank Fusion (Cormack, Clarke & Büttcher, SIGIR 2009)](https://plg.uwaterloo.ca/~gvcormac/cormacksigir09-rrf.pdf)
- [Okapi BM25 (Wikipedia)](https://en.wikipedia.org/wiki/Okapi_BM25)
- [Anthropic: Introducing Contextual Retrieval](https://www.anthropic.com/news/contextual-retrieval)
--- code
// Reciprocal Rank Fusion of keyword and vector results, then rerank.
type Hit = { id: string; text: string };

export function rrf(lists: Hit[][], k = 60): Hit[] {
  const scores = new Map<string, { hit: Hit; score: number }>();
  for (const list of lists) {
    list.forEach((hit, rank) => {
      const cur = scores.get(hit.id) ?? { hit, score: 0 };
      cur.score += 1 / (k + rank + 1);
      scores.set(hit.id, cur);
    });
  }
  return [...scores.values()].sort((a, b) => b.score - a.score).map((s) => s.hit);
}

declare function bm25Search(q: string, n: number): Promise<Hit[]>;
declare function vectorSearch(q: string, n: number): Promise<Hit[]>;
declare function rerank(q: string, hits: Hit[]): Promise<Hit[]>; // cross-encoder

export async function hybridRetrieve(query: string) {
  const [kw, vec] = await Promise.all([bm25Search(query, 50), vectorSearch(query, 50)]);
  const fused = rrf([kw, vec]).slice(0, 50);
  return (await rerank(query, fused)).slice(0, 8);
}

=== ai25 | H | How do you evaluate a RAG system?
**Evaluate retrieval and generation separately. For retrieval, check whether the right chunks are in the top k (recall@k, MRR). For generation, check whether the answer is faithful to those chunks and actually answers the question (faithfulness or groundedness, answer relevance, correctness). Build a labelled test set from real user questions and run it on every change.**

### Retrieval metrics
- **Recall@k / hit rate:** is a gold chunk in the top k?
- **MRR / nDCG:** how high is it ranked?
- **Context precision:** how much of what you retrieved is actually relevant? Noise hurts the answer.

### Generation metrics
- **Faithfulness / groundedness:** is every claim supported by the retrieved context?
- **Answer relevance:** does it address the question?
- **Correctness:** compared with a reference answer, when you have one.
- **Citation accuracy:** do the cited sources really support each claim?

### How to score
- Use exact or programmatic checks where possible.
- Use an **LLM-as-judge** with a clear rubric for the rest. Calibrate it against human labels.
- Frameworks like **RAGAS** package these metrics. You still need **your own** questions.
- Include **unanswerable** questions to test abstention, plus **adversarial** ones (prompt injection inside documents).

### Sources
- [RAGAS: Automated Evaluation of RAG (Es et al., 2023)](https://arxiv.org/abs/2309.15217)
- [Judging LLM-as-a-Judge (Zheng et al., 2023)](https://arxiv.org/abs/2306.05685)
- [Claude docs: Define success criteria and build evaluations](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests)
--- code
// Retrieval recall@k + an LLM-judge faithfulness score.
import Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";

interface EvalCase { question: string; goldChunkIds: string[] }

export function recallAtK(retrievedIds: string[], gold: string[], k = 5) {
  const top = new Set(retrievedIds.slice(0, k));
  return gold.some((id) => top.has(id)) ? 1 : 0;
}

const Verdict = z.object({ unsupported_claims: z.array(z.string()), faithful: z.boolean() });
const client = new Anthropic();

export async function judgeFaithfulness(context: string, answer: string) {
  const res = await client.messages.parse({
    model: "claude-opus-5-5",
    max_tokens: 2048,
    messages: [{
      role: "user",
      content: `<context>\n${context}\n</context>\n<answer>\n${answer}\n</answer>\n` +
        "List every claim in the answer that the context does not support. faithful = none found.",
    }],
    output_config: { format: zodOutputFormat(Verdict) },
  });
  return res.parsed_output;
}

=== ai26 | M | What is the "lost in the middle" problem?
**LLMs use information at the beginning and end of a long context much better than information in the middle. In the original study, accuracy on multi-document QA dropped noticeably when the relevant passage sat mid-prompt, even for long-context models. So "just stuff everything in" is not a retrieval strategy.**

### What to do about it
- **Retrieve less, more precisely:** rerank and keep the top 5–10, not 50.
- **Order on purpose:** put the most relevant chunks first (or last, next to the question).
- **Put the question at the end** of long prompts, after the documents. Long-context prompting guides recommend this.
- **Use structure:** wrap each document in tags with an ID and title so the model can find and cite it.
- **Ask for quotes first:** have the model pull the relevant quotes, then answer from them.
- **Test with a needle in a haystack:** place a known fact at different depths and check that it's found.

### Nuance
Newer models are much better at using long contexts than the models in the 2023 paper, but **noise and position still matter**. Measure on your own data.

### Sources
- [Lost in the Middle: How Language Models Use Long Contexts (Liu et al., 2023)](https://arxiv.org/abs/2307.03172)
- [Claude docs: Prompting best practices (long context)](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
--- code
// Order retrieved chunks so the strongest sit at the edges of the context.
type Scored = { id: string; text: string; score: number };

export function edgeOrder(chunks: Scored[]): Scored[] {
  const sorted = [...chunks].sort((a, b) => b.score - a.score);
  const front: Scored[] = [];
  const back: Scored[] = [];
  sorted.forEach((c, i) => (i % 2 === 0 ? front : back).push(c));
  return [...front, ...back.reverse()]; // best first, second-best last, weakest in the middle
}

export function buildContext(chunks: Scored[], question: string) {
  const docs = edgeOrder(chunks)
    .map((c) => `<document id="${c.id}">\n${c.text}\n</document>`)
    .join("\n");
  // documents first, question last
  return `${docs}\n\nFirst quote the passages that answer the question, then answer it.\nQuestion: ${question}`;
}

=== ai27 | H | What are query rewriting and HyDE in retrieval?
**User queries are often short, vague or full of conversational references ("what about the second one?"). Query transformation uses an LLM to turn them into better search queries before retrieval. HyDE (Hypothetical Document Embeddings) goes further: the LLM writes a hypothetical answer, and you embed that, because a fake answer usually sits closer in vector space to real answers than the question does.**

### Techniques
- **Standalone rewrite:** resolve chat references using the conversation history ("it" → "the Pro plan").
- **Multi-query:** generate 3–5 variations, retrieve for each, merge (for example with RRF).
- **Decomposition:** split a compound question into sub-questions, retrieve for each.
- **Step-back:** ask a more general question to fetch background first.
- **HyDE:** embed a generated answer instead of the query.

### Trade-offs
- An **extra LLM call** adds latency and cost. Use a small, fast model for the rewrite.
- HyDE can **drift** if the model's guess is wrong, so combine it with the original query.
- Measure the effect with recall@k. Don't assume it helps.

### Sources
- [Precise Zero-Shot Dense Retrieval without Relevance Labels: HyDE (Gao et al., 2022)](https://arxiv.org/abs/2212.10496)
- [Self-RAG (Asai et al., 2023)](https://arxiv.org/abs/2310.11511)
--- code
// Rewrite + HyDE, run in parallel, results fused with RRF.
import Anthropic from "@anthropic-ai/sdk";

declare function vectorSearch(text: string, k: number): Promise<{ id: string; text: string }[]>;
declare function rrf(lists: { id: string; text: string }[][]): { id: string; text: string }[];

const client = new Anthropic();
const ask = async (prompt: string) => {
  const r = await client.messages.create({
    model: "claude-haiku-5-5", // a small, fast model is enough for rewriting
    max_tokens: 400,
    messages: [{ role: "user", content: prompt }],
  });
  return r.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join("");
};

export async function transformAndRetrieve(history: string, query: string) {
  const [standalone, hypothetical] = await Promise.all([
    ask(`Conversation:\n${history}\n\nRewrite "${query}" as a standalone search query. Output only the query.`),
    ask(`Write a short passage that would answer: "${query}". Plausible detail is fine.`),
  ]);
  const lists = await Promise.all([query, standalone, hypothetical].map((t) => vectorSearch(t, 20)));
  return rrf(lists).slice(0, 8);
}

=== ai28 | M | How do you make an LLM cite its sources reliably?
**Give each source a clear ID, require citations next to each claim, and check them. Either use the provider's built-in citations feature, which returns exact cited spans, or check in code that each quoted passage or source ID really exists in what you retrieved. Prompt-only citations can be invented, just like any other text.**

### Approaches
- **Native citations:** send the documents as document blocks with citations enabled. The response comes back as text blocks linked to exact character or page ranges.
- **Quote-then-answer:** the model first pulls exact quotes and then answers from them. Check each quote with a substring match.
- **ID citations:** sources labelled `[1]…[n]`. Check that the cited IDs exist and, optionally, use a judge to check that each one supports its claim.

### UX tips
- Link each citation to the source passage so users can check it.
- Show "no source found" instead of a made-up answer.
- Log citation accuracy as a metric.

### Sources
- [Claude docs: Citations](https://platform.claude.com/docs/en/build-with-claude/citations)
- [Claude docs: Reduce hallucinations](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations)
--- code
// Native citations: the response links text to exact spans in the document.
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

export async function citedAnswer(policyText: string, question: string) {
  const res = await client.messages.create({
    model: "claude-opus-5-5",
    max_tokens: 1024,
    messages: [{
      role: "user",
      content: [
        {
          type: "document",
          source: { type: "text", media_type: "text/plain", data: policyText },
          title: "Refund policy",
          citations: { enabled: true },
        },
        { type: "text", text: question },
      ],
    }],
  });

  for (const block of res.content) {
    if (block.type !== "text") continue;
    const refs = (block.citations ?? []).map((c) => `"${c.cited_text}"`).join("; ");
    console.log(block.text + (refs ? `  ← ${refs}` : ""));
  }
}

=== ai29 | M | What is LoRA and parameter-efficient fine-tuning (PEFT)?
**LoRA (Low-Rank Adaptation) fine-tunes a model by freezing the original weights and training small low-rank matrices (A·B) added to selected layers. You train well under 1% of the parameters, use far less GPU memory, and ship a small adapter file instead of a full model copy. Quality is often close to full fine-tuning.**

### Why it works
The weight updates needed to adapt a model to a task tend to be **low-rank**, so W + ΔW ≈ W + B·A with rank r (for example 8–64) captures most of the change.

### PEFT family
- **LoRA:** adapters on the attention and MLP projections.
- **QLoRA:** LoRA on top of a **4-bit quantised** base model, so large models can be fine-tuned on a single GPU.
- **Prefix or prompt tuning:** learn soft prompt vectors instead.

### Practical benefits
- Switch between several task adapters on **one base model** at serving time.
- Cheap to experiment. Merge the adapter into the weights for zero added latency.

### Interview caveats
- Fine-tuning shapes **behaviour and format**, not reliable new facts (use RAG for those).
- You need clean data **and** an eval set. Watch for catastrophic forgetting and overfitting.

### Sources
- [LoRA: Low-Rank Adaptation of Large Language Models (Hu et al., 2021)](https://arxiv.org/abs/2106.09685)
- [QLoRA (Dettmers et al., 2023)](https://arxiv.org/abs/2305.14314)
- [Hugging Face PEFT documentation](https://huggingface.co/docs/peft/index)
--- code
// The LoRA idea in numbers: a frozen W plus a trainable low-rank update B·A.
const d = 4096, k = 4096, r = 16;

const fullParams = d * k;          // 16,777,216 trainable for one matrix
const loraParams = r * (d + k);    // 131,072 trainable (A: r×k, B: d×r)
console.log(`LoRA trains ${((loraParams / fullParams) * 100).toFixed(2)}% of this layer`);

// forward pass: h = W·x + (alpha / r) · B·(A·x)
type M = number[][];
const mv = (m: M, v: number[]) => m.map((row) => row.reduce((s, w, i) => s + w * v[i], 0));

export function loraForward(W: M, A: M, B: M, x: number[], alpha = 32) {
  const base = mv(W, x);          // frozen
  const delta = mv(B, mv(A, x));  // trainable, low rank
  return base.map((v, i) => v + (alpha / r) * delta[i]);
}

=== ai30 | H | How does DPO differ from RLHF?
**Both train a model on human preference pairs (a chosen response and a rejected one). RLHF first trains a separate reward model, then optimises the LLM against it with reinforcement learning (PPO), with a KL penalty to stay close to the original. DPO (Direct Preference Optimization) shows the same objective can be optimised directly with a simple classification-style loss on the pairs: no reward model, no RL loop.**

### RLHF pipeline
1. Collect comparisons → train a **reward model** to score responses.
2. Generate samples from the policy → score them → **PPO** update, with a KL penalty against the reference model.
3. Powerful but **complex and unstable**: several models in memory, sensitive hyperparameters, reward hacking.

### DPO
- Loss: increase the policy's log-probability ratio (against the reference model) for **chosen** over **rejected**, scaled by β.
- **Simpler, cheaper and more stable**. Common in open-model fine-tuning.
- **Offline**: it learns from a fixed preference dataset, which can limit exploration compared with online RL.

### Related terms
- **RLAIF / Constitutional AI:** preferences come from an AI judge following principles.
- **Online and iterative DPO:** regenerate the pairs from the current policy.
- **RL with verifiable rewards:** used for reasoning models, where correctness can be checked automatically.

### Sources
- [Direct Preference Optimization (Rafailov et al., 2023)](https://arxiv.org/abs/2305.18290)
- [InstructGPT: RLHF (Ouyang et al., 2022)](https://arxiv.org/abs/2203.02155)
- [Constitutional AI (Bai et al., 2022)](https://arxiv.org/abs/2212.08073)
- [Hugging Face: Illustrating RLHF](https://huggingface.co/blog/rlhf)
--- code
// DPO loss over a batch, given summed log-probs of each response.
interface PairLogps {
  policyChosen: number; policyRejected: number; // from the model being trained
  refChosen: number; refRejected: number;       // from the frozen reference model
}

const logSigmoid = (x: number) => -Math.log1p(Math.exp(-x));

export function dpoBatchLoss(batch: PairLogps[], beta = 0.1) {
  let loss = 0, accuracy = 0;
  for (const p of batch) {
    const chosenReward = beta * (p.policyChosen - p.refChosen);
    const rejectedReward = beta * (p.policyRejected - p.refRejected);
    const margin = chosenReward - rejectedReward;
    loss += -logSigmoid(margin);
    if (margin > 0) accuracy++;
  }
  return { loss: loss / batch.length, accuracy: accuracy / batch.length };
}

// No reward model, no sampling loop: just a supervised-style loss on preference pairs.
