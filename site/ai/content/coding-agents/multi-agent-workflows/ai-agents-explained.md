---
title: "AI Agents Explained: Tool Loops, MCP, Multi-Agent Workflows and Safe Delegation"
description: "What an AI agent really is, how the tool loop works, what MCP adds, when multi-agent setups help, how LangGraph-style state machines keep agents predictable, and the guardrails that keep them safe."
slug: ai-agents-explained
hub: ai
category: coding-agents
subcategory: multi-agent-workflows
tags: [ai-agents, mcp, multi-agent, langgraph, langchain, automation, agent-safety]
type: supporting
tldr: "An agent is a model in a loop: it decides on a tool call, runs it, reads the result and repeats until done. Agents work when the task can be split into checkable steps and fail when goals are vague or mistakes cannot be undone. MCP is a standard way to plug tools into any agent. Multi-agent setups help only when sub-tasks are truly independent. Use explicit state machines for predictable flows, give agents the fewest permissions that work, require evidence such as test output, and keep a human approval step for anything risky."
author: "Chirag Singhal"
published: 2026-06-09
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://modelcontextprotocol.io/
  - https://langchain-ai.github.io/langgraph/
  - https://python.langchain.com/docs/
  - https://code.claude.com/docs/en/features-overview
  - https://www.nist.gov/itl/ai-risk-management-framework
  - https://owasp.org/www-project-top-10-for-large-language-model-applications/
---

The word "agent" is used for almost anything with AI in it. This post uses a narrow, useful definition, explains how agents work, and shows when they help and when they make things worse. It merges an earlier oriz.in agent playbook with the agent, LangChain, LangGraph and multi-agent parts of the old IT career guide.

## What an agent is

An **agent** is a language model running in a loop with tools. Each turn it:

1. reads the goal and everything that has happened so far;
2. decides on the next action, usually a tool call such as "search", "read file", "run tests" or "send message";
3. the program runs that tool and feeds the result back;
4. the model decides again, until it judges the goal met or hits a limit.

```mermaid
flowchart LR
  G[Goal and context] --> M[Model decides next step]
  M -->|tool call| T[Run tool]
  T -->|result| M
  M -->|done| R[Report with evidence]
  M -->|stuck or risky| H[Ask a human]
```

A chatbot answers once. An agent acts, observes and adjusts. That is why agents can fix a failing build, but also why they can make a mess quickly.

## Where agents work well in 2026

- **Software work.** Exploring a codebase, implementing a feature from a clear spec, writing tests, running lint and builds, fixing failures from real error output, reviewing diffs. This is the most mature use. See [Claude Code vs OpenCode](../cli-agents/claude-code-vs-opencode.md).
- **Research with sources.** Searching, reading documentation and producing a comparison table with links you can check.
- **Repetitive back-office tasks.** Classifying support tickets, drafting replies, turning meeting notes into tasks, producing weekly reports from logs.
- **Personal knowledge work.** Summarising notes, linking related ideas, building flashcards from your own material.

### Where they fail

- The goal is vague or political.
- The system has hidden requirements nobody wrote down.
- A mistake cannot be undone: deleting data, paying money, legal filings.
- There is no way to check the result.
- The agent cannot see the context it needs.

The rule from the pillar guide applies here too: **delegate execution, not accountability.**

## Tools and the Model Context Protocol

An agent is only as useful as its tools. Early agents had tools wired in by each framework, so a tool written for one could not be reused in another.

The **Model Context Protocol (MCP)**, an open standard, fixes that. An MCP server exposes tools, data and prompts in a standard way, and any MCP-capable client can use them. One browser-automation server, one database server or one documentation-search server can serve Claude Code, OpenCode, IDE agents and desktop assistants alike.

Practical points:

- Servers run locally (over standard input and output) or remotely (over HTTP, often with OAuth).
- Every tool you connect adds to what the agent can break. Allow only the tools a task needs, and use per-tool permissions where the client supports them.
- Large tool lists cost context. Some clients load tool definitions only when needed.

## Predictable agents: chains, graphs and state machines

Letting a model decide everything is flexible but unpredictable. Frameworks give you more control.

- **LangChain** provides building blocks: prompt templates, model wrappers, document loaders, text splitters, retrievers and memory. It is good for assembling a pipeline quickly.
- **LangGraph** models a workflow as a **state graph**. Nodes are steps (a model call, a tool, a check). Edges decide what runs next, including loops and branches. State is saved between steps, so you can pause for human approval, resume after a crash and replay a run to debug it.

The state-machine style is often the best choice for production. You decide where the model is called and which transitions are allowed. The model handles judgement inside each node, not the whole control flow.

A minimal router in LangGraph style:

```python
from typing import TypedDict
from langgraph.graph import StateGraph, END


class State(TypedDict):
    question: str
    route: str
    answer: str


def classify(state: State) -> dict:
    # Call a small model here; keep the output to one word.
    route = "database" if "how many" in state["question"].lower() else "general"
    return {"route": route}


def run_sql(state: State) -> dict:
    return {"answer": "result from a parameterised, read-only query"}


def chat(state: State) -> dict:
    return {"answer": "model answer"}


graph = StateGraph(State)
graph.add_node("classify", classify)
graph.add_node("sql", run_sql)
graph.add_node("chat", chat)
graph.set_entry_point("classify")
graph.add_conditional_edges("classify", lambda s: s["route"], {"database": "sql", "general": "chat"})
graph.add_edge("sql", END)
graph.add_edge("chat", END)
app = graph.compile()
```

The design point: the model only classifies. A fixed, read-only query does the database work. That pattern, "model decides, code executes", removes a whole class of failures.

## Multi-agent workflows

A multi-agent setup splits work across several agents, each with its own instructions and tools: one explores, one implements, one writes tests, one reviews security.

```mermaid
flowchart TB
  O[Orchestrator] --> R[Research agent]
  O --> I[Implementation agent]
  O --> T[Test agent]
  O --> S[Review agent]
  R --> O
  I --> O
  T --> O
  S --> O
  O --> H{Human approval}
```

It helps when:

- sub-tasks are **truly independent**, such as reviewing ten files or researching five options;
- each agent needs a **different, smaller context**, which keeps each one focused;
- you want an **independent check**, such as a reviewer that did not write the code.

It hurts when:

- two agents edit the same file. You then need ordering, locks or separate working copies;
- the orchestrator just pastes results together without checking them;
- agents talk to each other with no stopping rule. Conversational frameworks can loop and burn tokens.

Framework styles differ. **CrewAI** is role-based and quick to prototype. **AutoGen** is conversation-based and flexible. **LangGraph** is graph-based and the most predictable. Coding agents such as Claude Code build subagents and parallel runs in directly.

A good orchestrator checks: are the tasks independent, do edits conflict, are assumptions written down, do the tests pass, and what needs a human?

## Running agents on small or local models

Each agent step is a full model call. On a laptop running a local model, a four-step self-correcting loop can take a minute or more, and small models lose the plot on long loops.

- Single-step automations ("summarise this log, send it to Telegram") work well on small local models.
- Multi-step, self-correcting work needs a 7 to 8 billion parameter model at least, or a cloud model.
- A hybrid works: local models for private, simple steps; a cloud model for hard reasoning.

Setup and speed maths are in [Run an LLM locally on a 16 GB laptop](../../local-ai/hardware-ram-gpu-and-quantization/run-llm-locally-16gb-laptop.md).

## Guardrails that matter

Agents fail in new ways: they follow instructions hidden in a web page, they call a tool with the wrong arguments, they report success without checking. The OWASP Top 10 for LLM applications lists prompt injection and excessive agency among the main risks.

1. **Least privilege.** Start read-only. Add edit, shell, network and deploy rights only when a task needs them.
2. **Treat every input as untrusted.** Web pages, issues, READMEs, emails and logs can contain instructions aimed at the agent. The agent should treat them as data.
3. **Keep secrets out of reach.** Deny reads of `.env` files and key stores. Give scoped, short-lived tokens when access is needed.
4. **Require evidence.** Ask for file paths, test output, diffs and links. "Done" without proof is not done.
5. **Bound the loop.** Set limits on steps, time and spending.
6. **Human gates for high-impact actions.** Deploying, paying, deleting, publishing, emailing customers and signing anything.
7. **Log what happened.** Keep the tool calls and results so you can audit a bad run.

A simple pattern for automation: **trigger, AI extraction, structured JSON, deterministic script, human review.** The model turns messy input into structured data. Ordinary code does the database writes, payments and sends.

## A practical operating model

1. **Define the outcome.** Not "improve my blog" but "write a 1,500-word post on X for Y readers, cite official sources, run the build and report warnings".
2. **Give context.** Audience, constraints, existing files, examples, non-goals and the commands that prove success.
3. **Bound the tools.** Decide what the agent may read, edit, run and send.
4. **Require evidence.** Paths, test output, screenshots and open questions.
5. **Review before you commit.** Does it solve the real problem? Are there hidden assumptions or exposed secrets? Do the tests pass?

## How careers are shifting

Agents move routine implementation to the machine and leave judgement with people. The skills that rise in value are writing a precise specification, reviewing a diff quickly, choosing the right tests, spotting security problems, separating facts from hallucinations and deciding with incomplete evidence. Fundamentals such as data structures, system design, databases and debugging still matter, because you need them to judge the agent's work. The careers hub covers this side in more depth.

## Related

- [Claude Code vs OpenCode](../cli-agents/claude-code-vs-opencode.md)
- [Evaluating LLM applications](../../prompts/evals-and-benchmarks/evaluating-llm-applications.md): measuring agents and pipelines
- [RAG explained](../../automation/chat-with-your-docs-rag/rag-retrieval-augmented-generation-guide.md)
- Pillar: [AI coding agents and MCP: the complete guide](../claude-code/ai-coding-agents-mcp-guide.md)
- [Model Context Protocol (MCP) explained](../mcp/model-context-protocol-mcp-guide.md)
- [AI assistants in India](../../assistants/comparisons/ai-assistants-india-guide.md)
