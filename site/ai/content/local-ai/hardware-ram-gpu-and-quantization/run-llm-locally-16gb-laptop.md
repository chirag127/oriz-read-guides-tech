---
title: "Run an LLM Locally on a 16 GB Laptop: Speed Maths, Model Sizes, Ollama and Private RAG"
description: "What a 16 GB laptop can really run, why memory bandwidth sets your tokens per second, how quantization works, and a step-by-step Ollama and Open WebUI setup on Windows with a private document search."
slug: run-llm-locally-16gb-laptop
hub: ai
category: local-ai
subcategory: hardware-ram-gpu-and-quantization
tags: [local-ai, ollama, llama-cpp, quantization, open-webui, home-server, rag, windows]
type: supporting
tldr: "On a CPU-only laptop, generation speed is roughly memory bandwidth divided by model size. Dual-channel DDR4-2666 gives about 42.6 GB/s in theory and about 30 GB/s in practice, so a 4-bit 3 to 4 billion parameter model (about 2 to 2.5 GB) runs at roughly 10 to 15 tokens a second, and a 7 to 8 billion model at about 5 to 7. Use 4-bit (Q4_K_M) files, install two matching RAM sticks for dual channel, set threads to your physical core count, and let Ollama unload idle models. Running it 24 hours a day costs well under Rs 1,000 a year in electricity."
author: "Chirag Singhal"
published: 2026-06-04
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://github.com/ollama/ollama/blob/main/docs/faq.md
  - https://github.com/ollama/ollama/blob/main/docs/api.md
  - https://github.com/ggml-org/llama.cpp
  - https://docs.openwebui.com/
  - https://lmstudio.ai/docs
  - https://qdrant.tech/documentation/
  - https://github.com/pgvector/pgvector
---

You do not need a gaming GPU to run a useful language model at home. An ordinary laptop with 16 GB of RAM can run small models offline, for free, with nothing leaving your machine. It will not match the big cloud assistants, but it is fast enough for summaries, drafts, coding help and searching your own notes.

This guide merges the local-AI parts of three earlier oriz.in home-server series into one up-to-date reference. The test machine throughout is a common budget laptop: a 10th-generation Intel Core i5 with four cores, integrated graphics and 16 GB of DDR4-2666 RAM.

## Why memory bandwidth sets your speed

A model writes text one token at a time. For each token, the processor reads almost all of the model's weights from RAM and does a pass of matrix maths. On a laptop CPU the slow part is not the maths. It is moving the weights from memory.

So a good first estimate is:

```text
tokens per second  ≈  memory bandwidth (GB/s)  /  model size in memory (GB)
```

For dual-channel DDR4-2666:

```text
2 channels x 2,666 million transfers/s x 8 bytes = 42.6 GB/s (theoretical)
real-world effective bandwidth ≈ 70 to 80 percent ≈ 30 to 34 GB/s
```

> [!TIP]
> **Check for dual channel first**
>
> Many budget laptops ship with one RAM stick, which means single channel and half the bandwidth. Adding a second matching stick roughly doubles local AI speed. In Windows, Task Manager, Performance, Memory shows the number of slots used.

## Quantization: why 4-bit is the default

Model weights are normally stored as 16-bit numbers, which is 2 bytes per parameter. A 7 billion parameter model would need about 14 GB, and the speed limit would be about 42.6 / 14, or 3 tokens a second at best.

**Quantization** stores weights with fewer bits. At about 4 bits, a 7 billion parameter model shrinks to roughly 4 to 4.5 GB, and the theoretical limit rises to about 10 tokens a second. The quality loss at 4 bits is small for most everyday tasks.

In the GGUF files used by llama.cpp, Ollama and LM Studio, **Q4_K_M** is the common sweet spot. Q5 and Q6 are a bit better and a bit slower. Q8 is close to the original and twice the size of Q4. Below 4 bits, quality drops faster.

## What fits in 16 GB

Windows itself uses about 3 GB. Your browser and other apps take more. In practice you have about 8 to 11 GB for a model, and less if you run other services such as a database or media server.

| Model size (parameters) | Q4 file size, roughly | Fits in 16 GB? | Expected speed on this laptop |
| --- | --- | --- | --- |
| 1 to 1.5 billion | 0.7 to 1 GB | Easily | 20 to 30+ tokens/s |
| 3 to 4 billion | 2 to 2.8 GB | Yes | 10 to 15 tokens/s |
| 7 to 8 billion | 4.1 to 5 GB | Yes | 5 to 8 tokens/s |
| 12 to 14 billion | 7 to 9 GB | Tight, close other apps | 3 to 4 tokens/s |
| 30 billion and up | 17 GB and more | No | Not practical |

<!-- chart: {"type":"bar","title":"Estimated generation speed at 30 GB/s effective bandwidth","unit":"tokens per second","data":"table","$table":{"text":[0]}} -->
**Estimated generation speed at 30 GB/s effective bandwidth**

| label | value |
| --- | ---: |
| 1.5B Q4 (1 GB) | 30 |
| 3B Q4 (1.9 GB) | 15.8 |
| 4B Q4 (2.5 GB) | 12 |
| 8B Q4 (4.7 GB) | 6.4 |
| 14B Q4 (8.5 GB) | 3.5 |

These are estimates from the formula, not benchmarks. Real speed also depends on context length, thermal throttling and what else is running. Reading speed is about 4 to 5 tokens a second for most people, so anything above about 8 tokens a second feels smooth.

**Which families to look at.** Small open-weight models from the Qwen, Llama, Gemma and Phi families are the usual picks at 1 to 8 billion parameters, and new versions appear every few months. Check the Ollama library for current sizes. For coding, look for the "coder" variants. For Hindi and other Indian languages, test a few on your own text; multilingual quality varies a lot between models of the same size. [LIKELY; model rankings change quickly]

## Tune the CPU the right way

- **Threads equal physical cores.** A four-core, eight-thread CPU usually runs inference fastest with four threads. Extra hyper-threads share the same execution units and add overhead. In Ollama, the `num_thread` option sets this per request.
- **Use a performance power plan** while the model runs, and keep the laptop on a hard surface. Sustained load can throttle the clock.
- **Shorter context is faster.** Every token in the context adds memory traffic during the first, "reading" phase. For quick tasks, a context of 2,048 to 4,096 tokens is plenty.

## Set up Ollama on Windows

Ollama wraps llama.cpp in a simple app with an HTTP API on port 11434.

```powershell
winget install --id Ollama.Ollama -e
ollama --version
ollama pull qwen2.5:3b
ollama run qwen2.5:3b "Explain a Cloudflare Tunnel in two sentences."
```

Swap the model name for any current small model from the Ollama library.

Two environment variables matter on a 16 GB machine. Both are documented in the Ollama FAQ.

| Variable | What it does | Suggested value |
| --- | --- | --- |
| `OLLAMA_KEEP_ALIVE` | How long a model stays in RAM after the last request | `5m` (the default) so idle models free memory |
| `OLLAMA_NUM_PARALLEL` | How many requests one model serves at once | `1` to avoid running out of memory |

Ollama also exposes an OpenAI-compatible endpoint, so most tools that accept a custom OpenAI base URL can use it:

```bash
curl http://localhost:11434/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{"model":"qwen2.5:3b","messages":[{"role":"user","content":"Say hello in Odia"}]}'
```

Keep the port bound to localhost. If you want to reach it from your phone, use a private mesh network such as Tailscale, or a tunnel with login in front, rather than opening the port to the internet.

**Alternatives.** LM Studio is a desktop app with a model browser and a built-in server, good if you prefer clicking to typing. llama.cpp itself gives the most control. All three read the same GGUF files.

## Add a chat interface with Open WebUI

Open WebUI gives you a ChatGPT-style page for your local models, with history, file upload and per-model system prompts. It can run with Docker or with Python. The Python route on Windows:

```powershell
winget install --id Python.Python.3.11 -e
python -m venv C:\Server\open-webui
C:\Server\open-webui\Scripts\Activate.ps1
pip install open-webui
open-webui serve
```

Then open `http://localhost:8080`, create the admin account, and check that the Ollama connection points to `http://localhost:11434`. After you create your own account, turn off open sign-up in the admin settings. To keep it running in the background, wrap it as a Windows service with a tool such as NSSM, or run it as a Docker container with a restart policy.

Visual pipeline builders such as Flowise and Dify can also sit on top of Ollama. On a 16 GB machine, Flowise is the lighter choice; Dify runs several services and can use 2 to 3 GB of RAM before any model loads. [LIKELY; depends on version]

## Private document search (local RAG)

The most useful local project is asking questions about your own notes and PDFs without uploading them anywhere. That is retrieval-augmented generation on your own machine.

```mermaid
flowchart LR
  A[Your notes and PDFs] --> B[Split into chunks]
  B --> C[Local embedding model]
  C --> D[Vector store]
  Q[Your question] --> C2[Embed the question]
  C2 --> D
  D --> E[Top matching chunks]
  E --> F[Local LLM answers from them]
```

The simplest stack:

1. Pull an embedding model, such as `nomic-embed-text`, with `ollama pull`.
2. Store vectors in a light vector database. **Qdrant** runs as one small service, and **pgvector** adds vectors to PostgreSQL if you already run it. Chroma is fine for a quick Python test.
3. For each question, embed it, fetch the top three to five chunks, and send them with the question to your local model with an instruction to answer only from them.

Open WebUI's document upload does a basic version of this with no code. For better results, split documents at headings rather than fixed sizes, keep the title with each chunk, and ask the model to name the file it used. The design choices are covered in depth in [RAG explained](../../automation/chat-with-your-docs-rag/rag-retrieval-augmented-generation-guide.md).

## Agents on a laptop

Agent frameworks let a model call tools in a loop: search, run a script, read the result, try again. On a CPU-only machine each step is a full model call, so a four-step task can take a minute or more.

- **Linear tools** (one call, one action, such as "summarise this build log and send it to Telegram") work well even on small models.
- **Self-correcting loops** need a model of 7 to 8 billion parameters or more to stay on track, and they are slow on a CPU.
- **Coding agents** that spin up Docker sandboxes, such as OpenHands, need 2 to 4 GB of RAM for the sandbox alone. Terminal tools such as Aider are much lighter and work with Ollama.

For heavy agent work, a hybrid is sensible: local models for private, simple steps and a cloud model for hard reasoning. See [AI agents explained](../../coding-agents/multi-agent-workflows/ai-agents-explained.md).

## What it costs to run

Laptops are efficient. This one draws about 7 watts idle and about 25 watts under inference load. Assume an average of 10 watts:

```text
10 W x 24 h = 240 Wh = 0.24 kWh (units) per day
0.24 x 365 = 87.6 units per year
```

| Tariff per unit | Yearly cost |
| --- | --- |
| Rs 3 (low slab) | about Rs 263 |
| Rs 8 (typical urban) | about Rs 701 |
| Rs 11 (high slab) | about Rs 964 |

Tariffs vary by state and slab, so check your electricity bill. A comparable cloud virtual machine with 16 GB of RAM costs thousands of rupees a month. If you keep the battery in as a backup supply, cap its charge at 60 to 80 percent in the BIOS or the maker's app to avoid swelling.

## Local vs cloud: when each wins

| Need | Local model | Cloud assistant |
| --- | --- | --- |
| Privacy for sensitive text | Best | Depends on settings and plan |
| Hard reasoning, long documents | Weak | Best |
| Cost | Free after hardware | Free tier, then Rs 399 to Rs 2,400 a month |
| Works offline | Yes | No |
| Speed on a laptop | 5 to 15 tokens/s | Usually faster |
| Indian-language quality | Varies, test it | Generally better |

The practical answer is both: a local model for private, repetitive tasks and a cloud assistant for the hard ones. Prices are in [AI subscription prices in India](../../pricing/plan-prices-india-vs-world/ai-subscription-prices-india.md). If you just want to try AI with no install, the oriz.in tools can run small models in your browser after one tap: [Text Summariser](https://oriz.in/tools/ai/summarize/)<!-- tool: text summarize -->.

## Related

- Pillar: [AI assistants in India](../../assistants/comparisons/ai-assistants-india-guide.md)
- [RAG explained](../../automation/chat-with-your-docs-rag/rag-retrieval-augmented-generation-guide.md)
- [AI agents explained](../../coding-agents/multi-agent-workflows/ai-agents-explained.md)
