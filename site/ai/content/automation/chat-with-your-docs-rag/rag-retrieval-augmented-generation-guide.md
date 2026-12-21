---
title: "RAG Explained: Retrieval-Augmented Generation Built for Real Product Data"
description: "How retrieval-augmented generation really works: the evidence model, chunking, hybrid search, vector databases, reranking, citations, access control and the India-specific limits that demos skip."
slug: rag-retrieval-augmented-generation-guide
hub: ai
category: automation
subcategory: chat-with-your-docs-rag
tags: [rag, vector-database, embeddings, hybrid-search, pgvector, llm, chunking, security]
type: supporting
tldr: "RAG quality is decided mostly by retrieval, not by the model: the model cannot ground an answer in a passage it never received. Decide what one unit of evidence is, keep headings and version dates with every chunk, combine keyword and vector search, filter by permission inside the database query, require citations and check them in code. For Indian users, test Hindi, Hinglish and transliterated queries, and price the system in rupees per answer."
author: "Chirag Singhal"
published: 2026-12-11
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://arxiv.org/abs/2005.11401
  - https://github.com/pgvector/pgvector
  - https://www.nist.gov/itl/ai-risk-management-framework
  - https://plg.uwaterloo.ca/~gvcormac/cormacksigir09-rrf.pdf
  - https://arxiv.org/abs/1603.09320
  - https://www.meity.gov.in/data-protection-framework
---

A retrieval-augmented generation system is not "a chatbot with your PDFs". It is a search system, an evidence contract and a generation policy joined together. When an answer is wrong, people blame the language model. Often the real cause is earlier: the document that held the answer was never retrieved, was split in half, or should never have been visible to that user.

This guide walks through the design choices in the order they affect reliability. It merges two earlier oriz.in articles and the RAG and vector-database parts of the old IT career guide into one reference. The pillar on choosing an assistant is [AI assistants in India](../../assistants/comparisons/ai-assistants-india-guide.md). The companion on measuring quality is [Evaluating LLM applications](../../prompts/evals-and-benchmarks/evaluating-llm-applications.md).

## What RAG does

RAG adds a retrieval step before generation. The idea was named in the 2020 paper by Lewis and others, "Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks".

```mermaid
flowchart TB
  A[User question] --> B[Query understanding]
  B --> C[Search over permitted sources]
  C --> D[Rerank and pick evidence]
  D --> E[Grounded generation]
  E --> F[Answer with citations]
  C --> G{No good evidence?}
  G --> H[Refuse, ask, or hand to a person]
```

The retrieval layer searches an index built from documents, records or web pages. The chosen passages go into the model's context, and the model is told to answer only from them.

**Use RAG when:**

- answers depend on a private, changing or specialised set of documents;
- users need citations they can open;
- different users may see different documents;
- you cannot expect the model to know your internal policies.

**Do not use RAG when** the question is a lookup or a formula. A vector index is a poor substitute for `SELECT status FROM orders WHERE id = ?`, and a model is a poor substitute for a calculator. Choose the smallest mechanism that answers honestly.

## Decide what one piece of evidence is

Before you choose a vector database, decide what one "document" means.

For a support knowledge base it might be one FAQ answer, one troubleshooting procedure or one policy paragraph with its effective date. For finance or regulation, the text alone is not enough. You also need the source, version, effective date, jurisdiction and whether it was superseded. A perfect semantic match to an outdated circular is a bad retrieval.

| Field | Why it exists |
| --- | --- |
| `source_id` | Stable identity for de-duplication and citations |
| `title`, `section` | Human-readable citation and debugging |
| `text` | The searchable content |
| `version`, `effective_at` | Stops answers from an outdated source |
| `tenant_id` or `access_group` | Enforces isolation before text reaches the model |
| `language` | Supports routing and per-language testing |
| `source_url` | Lets the user open the evidence |
| `checksum` | Detects silent changes at ingestion |

If you cannot explain why a passage is allowed to shape an answer, the design is not finished.

## Chunking is a product decision

Tutorials often say "1,000 characters with 200 overlap". That number is a starting point, not a rule. The right unit depends on the question.

- Policy questions need a whole clause with its heading and date.
- Troubleshooting steps should keep the numbered sequence together.
- Specifications work best as one table row plus the column headings.
- Long articles often need **parent-child** retrieval: search small passages, then pass the larger surrounding section to the model.

| Strategy | Strength | Failure mode |
| --- | --- | --- |
| Fixed token windows | Simple, predictable | Splits procedures, loses headings |
| Paragraph or section | Keeps human structure | Uneven lengths |
| Parent-child | Precise search with rich context | More indexing work |
| Table-aware | Keeps row meaning | Needs format-specific parsing |
| Semantic | Follows meaning | Inconsistent boundaries, higher build cost |

Always store the heading path with each chunk. A passage that begins "the limit is Rs 2 lakh" is dangerous once it loses the sentence saying which category and which year the limit belongs to.

Overlap is a patch, not a cure. Repeated text increases storage and lets the same evidence fill three of your five slots. Prefer clean section boundaries with the title and heading included in the embedded text.

## Embeddings and vector databases

An **embedding** model turns text into a list of numbers so that similar meanings land close together. Search then finds the stored vectors nearest to the query vector, usually by cosine similarity.

Searching every vector exactly is slow at scale, so databases use approximate indexes:

- **HNSW** (hierarchical navigable small world graphs) builds a layered graph and walks it towards the nearest neighbours. It is fast and accurate, and it uses a lot of memory by default.
- **IVF** (inverted file) groups vectors into clusters and searches only the nearest clusters. It uses less memory, and recall depends on how many clusters you probe.

| Option | Good for | Watch out for |
| --- | --- | --- |
| pgvector in PostgreSQL | Teams already on Postgres; vectors next to records and permissions | Tuning indexes on large tables |
| Qdrant | A dedicated, light vector service; on-disk indexes | One more service to run and back up |
| Chroma | Quick prototypes in Python | Less suited to multi-tenant production |
| Hosted services | No operations work | Data leaves your environment; cost per query |

The database should follow your consistency, isolation and backup needs, not the other way round. For a first version, pgvector beside your existing data is often the simplest honest choice.

## Retrieval is more than cosine similarity

Embeddings are good at paraphrase and weak at exact identifiers, negation, dates and rare names. A production retriever usually combines methods.

### Hybrid search

Run keyword search (BM25) and vector search, then merge the two ranked lists. Keyword search catches an order number, a section code or a product SKU that an embedding blurs. Vector search catches paraphrases and cross-language intent. **Reciprocal rank fusion** is a simple, explainable way to merge them: each document scores the sum of `1 / (k + rank)` across the lists, with `k` often set near 60.

### Metadata filters

Filters enforce tenant boundaries, language, document status and validity dates. Apply them **inside the database query**, never after the model has seen the text. Build the filter from server-side policy, never from a tenant ID the client sends.

### Reranking

A fast first stage may return 50 candidates. A slower cross-encoder or hosted reranker then picks the best 5 to 10. This often improves ordering, but it adds latency and one more model to evaluate. Measure retrieval quality before you add it.

### Diversity

If five near-identical chunks fill the context, the model gets repetition instead of coverage. Maximal marginal relevance trades a little relevance for variety. It helps broad questions and hurts precise lookups.

## Generation is a contract

Make the evidence contract explicit in the prompt:

- answer only from the supplied evidence;
- cite every material claim with the given source IDs;
- say when evidence is missing or conflicting;
- never invent dates, amounts, URLs or policy names;
- hand high-risk or unclear cases to a person.

A short output schema beats free text for most products:

```json
{
  "answer": "string",
  "citations": ["source_id"],
  "confidence": "high | medium | low",
  "needs_human": false
}
```

Then **check the citations in code**: every returned ID must exist in the evidence you retrieved. Do not trust plausible-looking brackets.

Temperature is not a quality setting. Low temperature makes output repeatable. It does not make retrieval complete or an unsupported claim true.

## A small, testable core

The sketch below is provider-neutral. It shows the part worth unit-testing: only permitted evidence enters, every block keeps its source ID, and the context has a hard budget.

```python
from dataclasses import dataclass
from typing import Sequence


@dataclass(frozen=True)
class Evidence:
    source_id: str
    title: str
    text: str
    version: str


def build_context(evidence: Sequence[Evidence], max_chars: int = 12000) -> str:
    blocks, used = [], 0
    for item in evidence:
        block = f"[{item.source_id}] {item.title} (v{item.version})\n{item.text}"
        if used + len(block) > max_chars:
            break
        blocks.append(block)
        used += len(block)
    return "\n\n".join(blocks)
```

Frameworks such as LangChain and LlamaIndex provide loaders, splitters and retriever wrappers that save time in a prototype. Keep your own evidence schema and citation check either way, so you can swap the framework later.

## Access control comes before generation

A RAG system can leak data in three ways:

1. The retriever searches documents the user may not see.
2. A permitted document contains someone else's personal data.
3. The full answer is logged where too many people can read it.

Stop the first with server-derived permission filters. Stop the second by masking sensitive fields before indexing or before generation. Stop the third by deciding logging rules before launch. Usually the question, the chosen source IDs, latency and outcome are enough to log.

Citations must follow the same permissions. A citation to a document the user cannot open is both a security bug and a bad experience.

## India-specific constraints

### Mixed-language and transliterated questions

Users may ask in English, Devanagari Hindi, romanised Hindi or a mix: "mera order refund kab aayega?". An English-centred embedding model can retrieve poorly for all but the first. Build test sets in the languages your users actually write, and consider query normalisation or translation where tests show it helps. Do not assume a translated query keeps the original intent.

### Data processing and the DPDP Act

If customer records or support chats reach a model provider, write down what leaves your environment, where it is processed, how long it is kept and whether it trains models. India's Digital Personal Data Protection Act, 2023 and sector rules can create duties depending on your role and your data. That is a legal review, not a prompt-engineering task. Review the index and the model provider together.

### Cost in rupees per answer

Estimate cost from input tokens, output tokens, retries and embedding calls:

```text
cost per answer = input tokens x input price
                + output tokens x output price
                + embedding and rerank calls
```

A demo with one short question hides the cost of a 30-chunk context and long answers. Cap the context, cache stable answers and use smaller models for support steps. Indian-language text can use more tokens per word than English, so measure with real questions. The pricing basics are in [AI subscription prices in India](../../pricing/plan-prices-india-vs-world/ai-subscription-prices-india.md).

### Latency on real networks

Each retrieval and rerank adds a round trip. On patchy mobile networks, show a status, stream the answer when it helps, and set a timeout. A quick "still looking" beats a silent 15-second wait.

## Failure modes and first fixes

| Symptom | Likely layer | First response |
| --- | --- | --- |
| Answer cites nothing | Generation contract | Reject and require evidence; check prompt and validator |
| Relevant but incomplete source | Chunking or ranking | Inspect the parent document and chunk edges |
| Exact order ID not found | Retrieval method | Add keyword search and metadata filters |
| Two policies conflict | Document governance | Track versions and dates; show the conflict |
| User sees another tenant's data | Access control | Stop rollout; fix query scoping; rotate exposed secrets |
| Cost triples at launch | Context size or retries | Measure token use; cap context |

## Launch checklist

1. Define the unit of evidence and its metadata.
2. Build a small test set from real, consented questions.
3. Measure retrieval recall separately from answer quality.
4. Enforce permissions before retrieval and test cross-tenant access.
5. Require citations and check them in code.
6. Decide when the system must refuse or hand over.
7. Document data processing, retention and provider terms.
8. Measure latency and cost under realistic conditions.
9. Re-run the offline evaluation on every prompt or index change.
10. Keep human review for high-impact decisions.

RAG is useful when it behaves like a research assistant with a narrow library and a visible evidence trail. That needs more engineering than attaching a vector database to a chat box, and that engineering is the part worth doing.

## Try it on your own files

You can test the idea without building anything. Open a PDF in [Extract Text from PDF](https://oriz.in/tools/files/pdf-to-text/)<!-- tool: documents pdf-text --> to see the raw text a retriever would index, and check how headings and tables survive extraction. That one look explains many RAG failures.

## Related

- [Evaluating LLM applications without fooling yourself](../../prompts/evals-and-benchmarks/evaluating-llm-applications.md)
- [AI agents explained](../../coding-agents/multi-agent-workflows/ai-agents-explained.md)
- [Run an LLM locally on a 16 GB laptop](../../local-ai/hardware-ram-gpu-and-quantization/run-llm-locally-16gb-laptop.md): private RAG on your own machine
- Pillar: [AI automation and workflows: the complete guide](../zapier-and-make/ai-automation-workflows-guide.md)
- [AI assistants in India](../../assistants/comparisons/ai-assistants-india-guide.md)
