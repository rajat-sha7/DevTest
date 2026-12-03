=== ai1
--- mistakes
- **Calling an LLM a database of facts.** It predicts likely next tokens from patterns in training data; it can state wrong things fluently. Ground it with retrieval when facts matter.
- **Assuming it knows recent events.** Knowledge stops at the training cutoff unless you pass newer information in the prompt or through tools.
- **Treating output as deterministic.** The same prompt can give different answers unless sampling is constrained, so apps need validation, not exact-match expectations.
--- followups
ai2, ai3, ai6, ai7, ai10
--- tip
Define it in one line (a transformer trained to predict the next token), then connect that to one practical consequence like hallucinations.

=== ai2
--- mistakes
- **Equating tokens with words.** A token is often part of a word; code, numbers and non-English text usually take more tokens per word.
- **Ignoring output tokens in cost estimates.** Output tokens are usually priced higher than input tokens and also set latency.
- **Counting characters instead of tokens.** Limits and prices use the model's own tokenizer; use the provider's token counting rather than guessing.
--- followups
ai4, ai18, ai43, ai9, ai1
--- tip
Tie tokens to three things interviewers care about: cost, latency and the context window.

=== ai3
--- mistakes
- **Mixing up queries, keys and values.** Queries ask "what am I looking for", keys answer "what do I contain", and values carry the content that gets mixed.
- **Forgetting the scaling and softmax.** Scores are divided by the square root of the key dimension before softmax so the weights don't saturate.
- **Ignoring the causal mask.** In decoder models each token can only attend to earlier tokens; that is what makes next-token generation work.
- **Saying attention is linear in length.** Standard attention is quadratic in sequence length, which is why long contexts are expensive.
--- followups
ai9, ai4, ai1, ai47, ai26
--- tip
Write the formula softmax(QKᵀ/√d)·V and explain each part in plain words; that shows understanding without a long lecture.

=== ai4
--- mistakes
- **Filling the window just because it fits.** More context raises cost and latency, and models can miss facts buried in the middle.
- **Forgetting the output shares the budget.** Input plus generated tokens must fit, so leave room for the answer.
- **Assuming the model remembers earlier calls.** Each request is stateless; chat "memory" is the history you send again.
--- followups
ai26, ai46, ai35, ai2, ai18
--- tip
Mention a concrete strategy for long inputs, such as retrieval or summarising old turns, not just the window size.

=== ai5
--- mistakes
- **Tuning temperature and top-p together.** Both control randomness; changing both at once makes results hard to reason about. Adjust one.
- **Using high temperature for extraction or code.** Factual and structured tasks want low randomness; creative tasks can go higher.
- **Expecting temperature 0 to be fully deterministic.** Outputs can still vary slightly across runs and model versions.
--- followups
ai14, ai16, ai7, ai1, ai41
--- tip
Give a rule of thumb per task: low for extraction and code, moderate for chat, higher for brainstorming.

=== ai6
--- mistakes
- **Thinking fine-tuning adds new knowledge reliably.** Fine-tuning mostly shapes style and behaviour; for facts that change, retrieval works better.
- **Merging the stages.** Pre-training learns language from huge text; instruction tuning teaches following requests; preference training (RLHF or DPO) aligns answers with what people prefer.
- **Skipping data quality.** Small, clean, well-labelled datasets usually beat large noisy ones for fine-tuning.
--- followups
ai30, ai29, ai10, ai1, ai7
--- tip
Lay out the three stages in order with one sentence each, then say which one an app team would realistically use.

=== ai7
--- mistakes
- **Blaming only the model.** Vague prompts, missing context and forcing an answer when the data isn't there all increase hallucinations.
- **Not letting the model say "I don't know".** Explicitly allow it to refuse or ask for missing information.
- **Trusting citations without checking.** Models can invent sources; verify that quoted text actually appears in the retrieved documents.
--- followups
ai21, ai28, ai25, ai41, ai13
--- tip
Answer with layers: grounding with retrieval, permission to abstain, citations you verify, and evals that measure the rate.

=== ai8
--- mistakes
- **Comparing embeddings from different models.** Vectors from different models live in different spaces; re-embed everything when you switch.
- **Assuming similar means correct.** Embeddings capture topical similarity; a close vector can still contradict the question.
- **Forgetting normalisation.** Cosine similarity and dot product only match when vectors are normalised.
--- followups
ai23, ai21, ai24, ai22, ai27
--- tip
Explain with an example: "refund policy" and "how do I get my money back" land close together even with no shared words.

=== ai9
--- mistakes
- **Thinking it caches answers.** It stores attention keys and values for earlier tokens within one generation so they aren't recomputed.
- **Ignoring its memory cost.** The cache grows with sequence length and batch size and often limits how many requests a server can handle.
- **Confusing it with prompt caching.** Prompt caching reuses work across requests; the KV cache speeds up a single request.
--- followups
ai47, ai18, ai3, ai43, ai4
--- tip
Contrast generating token 500 with and without the cache, then mention memory as the trade-off.

=== ai10
--- mistakes
- **Fine-tuning to add facts.** Use retrieval for knowledge that changes or must be cited; fine-tune for format, tone or narrow skills.
- **Skipping the cheap option.** Many problems are solved by a better prompt with a few examples; try that before building pipelines.
- **No evaluation set.** Without one you can't tell whether RAG or fine-tuning actually helped.
--- followups
ai21, ai29, ai11, ai41, ai6
--- tip
Give the order you'd try them in (prompt, then RAG, then fine-tune) and a sign that tells you to move to the next step.

=== ai11
--- mistakes
- **Vague instructions.** "Summarise this" without length, audience or format gives inconsistent results.
- **Burying the key instruction.** Put the task and constraints clearly, and separate instructions from data with tags or headings.
- **Changing prompts without tests.** Small wording changes can break cases that used to work; keep an eval set and rerun it.
--- followups
ai12, ai13, ai15, ai16, ai17
--- tip
Name a few techniques you have used (clear roles, examples, structured output, step-by-step reasoning) and how you measured the improvement.

=== ai12
--- mistakes
- **Using examples that all look alike.** The model copies surface patterns; vary examples to cover the real range of inputs.
- **Examples that conflict with instructions.** When they disagree, the model often follows the examples.
- **Too many examples.** They cost tokens on every call; a few well-chosen ones usually beat many.
--- followups
ai11, ai13, ai16, ai18, ai10
--- tip
Say when you'd switch: zero-shot for clear tasks, few-shot when the format or judgement is hard to describe in words.

=== ai13
--- mistakes
- **Showing reasoning to users by default.** Intermediate reasoning can be long or wrong; often you want only the final answer, parsed separately.
- **Using it for simple lookups.** It adds tokens and latency where a direct answer is enough.
- **Assuming the stated reasoning is how the model decided.** The written steps help accuracy but aren't a guaranteed explanation.
--- followups
ai14, ai19, ai11, ai33, ai38
--- tip
Mention that reasoning models now do this internally, so explicit "think step by step" prompts matter less with them.

=== ai14
--- mistakes
- **Sampling at temperature 0.** Self-consistency needs varied reasoning paths; identical samples add cost and nothing else.
- **Using it for open-ended text.** Majority voting needs answers you can compare, like a number or a label.
- **Ignoring cost.** Five samples cost about five times as much; use it where accuracy is worth it.
--- followups
ai13, ai19, ai5, ai41, ai39
--- tip
Describe it as "sample several reasoning paths, take the majority answer" and give a task where it pays off, like maths.

=== ai15
--- mistakes
- **Putting user data in the system prompt.** Keep instructions there and untrusted content in user messages with clear delimiters.
- **Treating the system prompt as a security boundary.** Users can try to override or extract it; enforce real permissions outside the model.
- **Forgetting tool messages.** Tool results go back as their own messages so the model knows they came from a tool, not the user.
--- followups
ai11, ai17, ai32, ai16, ai46
--- tip
Explain the roles (system, user, assistant, tool) and where you'd put rules, data and tool output.

=== ai16
--- mistakes
- **Parsing free text with regex.** Use the provider's structured output or tool calling with a JSON schema instead.
- **Not validating the result.** Even with schemas, validate with a library like Zod and handle failures with a retry.
- **Overly deep schemas.** Huge nested schemas are harder for models to fill correctly; keep them flat where you can.
--- followups
ai32, ai44, ai49, ai11, ai5
--- tip
Show the pipeline: schema in the request, validation on the way out, one retry with the error message, then a fallback.

=== ai17
--- mistakes
- **Relying on "ignore malicious instructions" in the prompt.** Prompt wording alone doesn't stop injection.
- **Forgetting indirect injection.** Instructions can hide in web pages, emails or documents the agent reads, not only in user input.
- **Giving the model broad permissions.** Limit tools, require confirmation for risky actions and check permissions in code.
--- followups
ai42, ai15, ai32, ai36, ai45
--- tip
Talk about limiting what the model can do (least privilege, human approval) rather than trying to make it immune.

=== ai18
--- mistakes
- **Changing the prefix on every call.** Caches match the start of the prompt; put stable content first and variable content last.
- **Adding timestamps or IDs early in the prompt.** One changing token near the start breaks the cache for everything after it.
- **Caching tiny prompts.** Short prompts may be below the minimum size or not worth it.
--- followups
ai43, ai9, ai2, ai46, ai47
--- tip
Describe the layout: system prompt and tools first, documents next, the user's question last, and measure the hit rate.

=== ai19
--- mistakes
- **Using a reasoning model for every request.** They are slower and more expensive; simple classification doesn't need them.
- **Adding heavy step-by-step instructions.** These models already reason; tell them the goal and constraints instead.
- **Not budgeting thinking tokens.** Set a thinking budget so latency and cost stay predictable.
--- followups
ai13, ai14, ai43, ai38, ai5
--- tip
Give an example task that needs it (multi-step planning or maths) and one that doesn't (tagging support tickets).

=== ai20
--- mistakes
- **Parsing JSON before the stream ends.** Partial JSON isn't valid; buffer it or use a streaming parser.
- **No handling for dropped connections.** Streams can break mid-response; show what arrived and let users retry.
- **Buffering at a proxy.** Some servers and CDNs buffer responses, so tokens arrive all at once; check headers and hosting settings.
--- followups
ai43, ai44, ai32, ai50, n58
--- tip
Mention time to first token as the user-facing metric streaming improves, even though total time stays the same.

=== ai21
--- mistakes
- **Blaming the model when retrieval is the problem.** If the right chunk wasn't retrieved, no prompt fixes it; evaluate retrieval separately.
- **Stuffing too many chunks into the prompt.** Irrelevant context distracts the model and costs tokens.
- **Stale indexes.** Documents change; plan how and when you re-index.
--- followups
ai22, ai24, ai25, ai8, ai28
--- tip
Draw the pipeline (ingest, chunk, embed, retrieve, generate) and point to where each kind of failure happens.

=== ai22
--- mistakes
- **Fixed-size chunks that cut sentences or tables in half.** Split on structure such as headings and paragraphs where you can.
- **Chunks without context.** A chunk saying "it costs $20" is useless without its title; add headings or document names to each chunk.
- **One chunk size for everything.** Test a few sizes against your own questions.
--- followups
ai21, ai8, ai24, ai26, ai25
--- tip
Say you'd pick chunk size by measuring retrieval quality on real questions, not by guessing.

=== ai23
--- mistakes
- **Expecting exact results.** Approximate search trades a little recall for speed; tune index settings if recall drops.
- **Ignoring metadata filters.** Filtering by tenant, date or permissions is often as important as similarity.
- **Choosing a database before checking scale.** A few thousand vectors may fit in Postgres with pgvector or even in memory.
--- followups
ai8, ai24, ai21, ai22, ai47
--- tip
Mention one index type (like HNSW) and the speed versus recall trade-off it controls.

=== ai24
--- mistakes
- **Using vectors alone for names and codes.** Keyword search catches exact terms like product IDs that embeddings miss.
- **Reranking too few candidates.** Retrieve a wider set, then rerank down to the few you send to the model.
- **Skipping measurement.** Add hybrid search or reranking only when evals show it helps.
--- followups
ai21, ai23, ai25, ai27, ai8
--- tip
Explain why the two searches complement each other, with an example query where vectors alone fail.

=== ai25
--- mistakes
- **Only judging the final answer.** Measure retrieval (did the right chunks come back?) and generation (was the answer faithful?) separately.
- **No fixed test set.** Build a set of real questions with expected sources and rerun it on every change.
- **Trusting an LLM judge blindly.** Check the judge against human labels before relying on it.
--- followups
ai41, ai21, ai28, ai7, ai49
--- tip
Name a metric for each stage, such as recall@k for retrieval and faithfulness for answers.

=== ai26
--- mistakes
- **Putting the key facts in the middle.** Models pay most attention to the beginning and end; put the most relevant chunks there.
- **Sending more context to be safe.** Extra chunks push useful ones into the middle and can lower accuracy.
- **Assuming bigger context windows fix it.** Long-context models still find middle facts harder; test your own case.
--- followups
ai4, ai24, ai22, ai46, ai21
--- tip
Give the practical fix: retrieve fewer, better chunks and order them by relevance.

=== ai27
--- mistakes
- **Rewriting every query.** It adds a model call and latency; use it when queries are short, vague or follow-ups in a chat.
- **Losing the user's exact terms.** Keep product names and codes when rewriting.
- **Not evaluating HyDE.** A made-up hypothetical answer can pull retrieval in the wrong direction; measure it.
--- followups
ai24, ai21, ai8, ai25, ai35
--- tip
Use a chat follow-up like "what about the pro plan?" to show why rewriting into a standalone question helps.

=== ai28
--- mistakes
- **Asking for citations without IDs.** Give each chunk an ID and require answers to cite those IDs.
- **Not verifying.** Check that each cited ID exists and that the quoted text appears in that chunk.
- **Citing whole documents.** Point to the chunk or passage so users can check quickly.
--- followups
ai7, ai21, ai25, ai16, ai41
--- tip
Describe a check in code that rejects or flags answers whose citations don't match retrieved text.

=== ai29
--- mistakes
- **Thinking LoRA changes all the weights.** It trains small low-rank matrices added to some layers, leaving the base model frozen.
- **Expecting it to teach lots of new facts.** Like other fine-tuning, it is better at behaviour and format than at knowledge.
- **Skipping a baseline.** Compare against good prompting first so you know the fine-tune earned its cost.
--- followups
ai6, ai10, ai30, ai47, ai41
--- tip
Explain why it is cheap: few trainable parameters, small adapter files, and one base model serving many adapters.

=== ai30
--- mistakes
- **Saying DPO needs a reward model.** DPO learns directly from preference pairs, without training a separate reward model or running RL.
- **Poor preference data.** Both methods depend on clear, consistent "better versus worse" pairs.
- **Thinking DPO always beats RLHF.** Results depend on data and task; DPO is simpler, not universally better.
--- followups
ai6, ai29, ai41, ai42, ai1
--- tip
Contrast the pipelines in two lines: RLHF trains a reward model then optimises with RL; DPO optimises on the pairs directly.

=== ai31
--- mistakes
- **Building an agent when a workflow will do.** If the steps are known ahead of time, a fixed workflow is cheaper, faster and easier to test.
- **No stopping condition.** Agents need step limits, budgets and clear success criteria.
- **Too many tools at once.** More tools means more wrong choices; start small.
--- followups
ai34, ai40, ai32, ai33, ai42
--- tip
Define the difference: in a workflow your code decides the steps; in an agent the model decides them.

=== ai32
--- mistakes
- **Vague tool descriptions.** The model picks tools from their names and descriptions; write them like docs for a new teammate.
- **Trusting tool arguments.** Validate arguments in code before running anything.
- **Returning huge tool results.** Trim or summarise outputs so they don't flood the context.
--- followups
ai34, ai36, ai16, ai33, ai17
--- tip
Walk through one round trip: tool schema in, model requests a call, your code runs it, the result goes back, the model answers.

=== ai33
--- mistakes
- **Letting it loop forever.** Cap the number of steps and stop on repeated actions.
- **Not feeding back errors.** When a tool fails, return the error as an observation so the model can try another way.
- **Showing raw reasoning to users.** Keep the thought and action log for debugging, not the UI.
--- followups
ai34, ai31, ai32, ai38, ai39
--- tip
Name the cycle (reason, act, observe) and say how modern tool-calling APIs implement it natively.

=== ai34
--- mistakes
- **No step or cost limit.** Always cap iterations and tokens.
- **Losing the history.** Every tool call and result must go back into the next request, or the model repeats itself.
- **Not handling tool errors.** Catch them and return them as results instead of crashing the loop.
--- followups
ai32, ai33, ai35, ai44, ai45
--- tip
Sketch the loop in pseudocode: call model, if it asks for tools run them and append results, otherwise return the answer.

=== ai35
--- mistakes
- **Sending the entire history forever.** Context fills up; summarise or move older turns to long-term memory.
- **Saving everything.** Store facts that are useful later, not every message, and let users see or delete them.
- **Ignoring privacy.** Memory can hold personal data; scope it per user and apply retention rules.
--- followups
ai46, ai4, ai21, ai34, ai8
--- tip
Separate short-term memory (the context window) from long-term memory (stored and retrieved), with one example of each.

=== ai36
--- mistakes
- **Calling MCP a model or framework.** It is a protocol that lets an app connect to tools and data sources through a standard interface.
- **Trusting every server.** An MCP server can run code and return untrusted text; review servers and limit their permissions.
- **Exposing too many tools.** Large tool lists confuse models and cost tokens.
--- followups
ai32, ai17, ai42, ai34, ai31
--- tip
Compare it to a USB-C port for AI apps, then name its parts: hosts, clients and servers exposing tools, resources and prompts.

=== ai37
--- mistakes
- **Splitting into agents too early.** Multiple agents add cost, latency and coordination bugs; one agent with good tools often wins.
- **Passing everything between agents.** Give each sub-agent only the context it needs.
- **No owner for the final answer.** An orchestrator should check and merge sub-agent results.
--- followups
ai31, ai40, ai38, ai34, ai48
--- tip
Give a case where it helps, such as parallel research across many sources, and a case where it doesn't.

=== ai38
--- mistakes
- **Planning too far ahead.** Long plans break when early steps fail; re-plan after observations.
- **Plans with no checks.** Each step should say how you'll know it succeeded.
- **No budget for re-planning.** Each re-plan costs tokens and time; cap it.
--- followups
ai33, ai39, ai37, ai19, ai34
--- tip
Contrast plan-then-execute with step-by-step ReAct and say when you'd pick each.

=== ai39
--- mistakes
- **Self-critique without new information.** A model reviewing its own answer often agrees with itself; give it tests, tool results or a rubric.
- **Unlimited revision loops.** Cap the rounds; quality usually plateaus quickly.
- **Using the same model and prompt as the critic.** A different prompt or a rubric gives more useful critiques.
--- followups
ai14, ai38, ai41, ai33, ai49
--- tip
Mention that reflection works best with an external signal, such as failing tests for generated code.

=== ai40
--- mistakes
- **Picking a pattern before the problem.** Start with the simplest flow that works: one call, then chaining, then routing or parallel steps.
- **No checks between steps.** Add validation gates so one bad step doesn't spoil the rest.
- **Chaining steps that could run in parallel.** Independent subtasks finish faster in parallel.
--- followups
ai31, ai37, ai34, ai38, ai43
--- tip
List a few patterns (prompt chaining, routing, parallelisation, orchestrator-workers, evaluator-optimiser) and give a use for each.

=== ai41
--- mistakes
- **Vibe checks only.** Build a test set of real inputs with expected outcomes and run it on every change.
- **One overall score.** Track several metrics (accuracy, format, safety, latency, cost) so you see trade-offs.
- **Uncalibrated LLM judges.** Validate judge scores against human ratings.
--- followups
ai25, ai49, ai45, ai48, ai7
--- tip
Describe your eval loop: collect failures from production, add them to the test set, rerun before each release.

=== ai42
--- mistakes
- **Trusting the model to police itself.** Enforce permissions, rate limits and approvals in code.
- **Irreversible actions without confirmation.** Payments, deletions and emails should need a human approval step.
- **No audit trail.** Log every tool call with inputs and outputs so incidents can be traced.
--- followups
ai17, ai36, ai45, ai32, ai50
--- tip
Organise your answer as layers: input checks, least-privilege tools, human approval, output checks and monitoring.

=== ai43
--- mistakes
- **Using the biggest model everywhere.** Route simple tasks to smaller, faster models.
- **Ignoring prompt size.** Long system prompts and retrieved context are often the largest cost; trim and cache them.
- **Optimising without measuring.** Track tokens, latency and cost per request first.
--- followups
ai18, ai20, ai47, ai2, ai19
--- tip
Give three concrete levers, such as model routing, prompt caching and streaming, with the metric each improves.

=== ai44
--- mistakes
- **Retrying immediately.** Use exponential backoff with jitter and respect the retry-after header.
- **Retrying non-retryable errors.** Bad requests and auth errors won't succeed on retry; fail fast.
- **No timeouts or fallbacks.** Set timeouts and consider a fallback model or a cached answer.
--- followups
ai43, ai45, ai34, ai20, ai16
--- tip
Name the status codes you'd retry (429, 5xx, overloaded) and those you wouldn't (400, 401).

=== ai45
--- mistakes
- **Logging only final answers.** Trace every step (prompts, tool calls, tokens, latency) to debug agents.
- **Logging sensitive data in plain text.** Redact personal data before storing traces.
- **No feedback signal.** Capture user ratings or outcomes to find bad answers.
--- followups
ai41, ai44, ai42, ai34, ai43
--- tip
Describe a trace view of one agent run and how you'd use it to find the failing step.

=== ai46
--- mistakes
- **Letting context grow unchecked.** Compact or summarise old turns and tool results before the window fills.
- **Dropping important details when summarising.** Keep decisions, open tasks and key facts in a structured note.
- **Including irrelevant tools and documents.** Everything in context competes for the model's attention.
--- followups
ai35, ai4, ai26, ai18, ai34
--- tip
Frame it as deciding what the model sees at each step: instructions, the right tools, retrieved facts and a compact history.

=== ai47
--- mistakes
- **Only thinking about model size.** Batching, KV cache memory and quantisation often matter as much for throughput.
- **Mixing up latency and throughput.** Bigger batches raise throughput but can slow individual requests.
- **Ignoring the KV cache memory limit.** It often caps batch size before compute does.
--- followups
ai9, ai43, ai29, ai3, ai18
--- tip
Name a few techniques (continuous batching, quantisation, speculative decoding, paged KV cache) and what each improves.

=== ai48
--- mistakes
- **Trusting public benchmark scores for your use case.** Benchmarks may not match your tasks and can leak into training data.
- **Judging single runs.** Agents are non-deterministic; run tasks several times and report success rates.
- **No cost or latency metrics.** An agent that succeeds slowly or expensively may still fail in production.
--- followups
ai41, ai25, ai37, ai49, ai31
--- tip
Say you'd build a small benchmark from your own real tasks alongside public ones.

=== ai49
--- mistakes
- **Calling the real API in unit tests.** Mock the client for fast, deterministic tests of your own logic.
- **Asserting exact text.** Test structure, required fields and behaviour rather than exact wording.
- **No tests against the real model.** Keep a separate eval suite that runs against the real model before releases.
--- followups
ai41, ai16, ai25, ai44, ai45
--- tip
Split it into two layers: deterministic unit tests with mocks, and evals with the real model.

=== ai50
--- mistakes
- **Jumping straight to an autonomous agent.** Start with retrieval over help docs plus a few safe tools, then add actions.
- **No handoff to humans.** Plan escalation for angry customers, refunds and low-confidence answers.
- **Skipping evaluation and monitoring.** Define success metrics such as resolution rate and escalation rate up front.
--- followups
ai21, ai42, ai31, ai41, ai45
--- tip
Structure the answer: requirements, architecture, safety, evaluation, then cost and latency.
