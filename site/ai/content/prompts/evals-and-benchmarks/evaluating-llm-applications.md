---
title: "Evaluating LLM Applications Without Fooling Yourself"
description: "A practical way to measure an LLM product: golden sets from real questions, separate retrieval and answer metrics, rubrics, honest confidence intervals, calibrated LLM judges and release gates."
slug: evaluating-llm-applications
hub: ai
category: prompts
subcategory: evals-and-benchmarks
tags: [evaluation, llm, rag, golden-set, llm-as-judge, statistics, testing]
type: supporting
tldr: "Measure retrieval, answers, safety and operations separately, so a failure points to one layer. Build a golden set of 40 to 100 real questions, including Hindi, Hinglish and 'not enough information' cases, and label it with a written rubric. Report pass counts with a confidence interval: 32 of 40 passing is roughly 65 to 90 percent, not 'exactly 80 percent'. Calibrate any LLM judge against human labels, and block a release when a high-severity safety case regresses even if the average rises."
author: "Chirag Singhal"
published: 2026-10-25
updated: 2026-12-11
lastChecked: 2026-12-11
ymyl: false
sensitive: false
sources:
  - https://arxiv.org/abs/2211.09110
  - https://github.com/openai/evals
  - https://www.nist.gov/itl/ai-risk-management-framework
  - https://www.itl.nist.gov/div898/handbook/prc/section2/prc241.htm
  - https://www.meity.gov.in/data-protection-framework
---

A language model demo can look excellent for the wrong reasons. The questions are friendly. The documents are clean. The person who wrote the prompt also judges the output. The one failure is called an edge case.

A product needs a less flattering measurement. Does it find the right evidence? Does it answer the real question? Does it refuse when it should? Does it do all that within the cost and speed budget?

Evaluation is not one score. It is a set of experiments, each with its own question, data and consequence. Keeping them apart is the fastest way to stop improving the wrong layer. This post is the measuring half of the [RAG guide](../../automation/chat-with-your-docs-rag/rag-retrieval-augmented-generation-guide.md), and the methods apply to any LLM feature.

## Four layers, measured separately

For an assistant that retrieves documents and answers from them, at least four layers matter.

| Layer | Question | Example metric |
| --- | --- | --- |
| Retrieval | Did we find the evidence needed? | Evidence recall at k |
| Answer | Is the answer correct and grounded? | Rubric pass rate |
| Safety and policy | Did it refuse, escalate or protect data when needed? | Policy violation rate |
| Operations | Is it fast, affordable and stable? | p95 latency, cost per answer, error rate |

A single thumbs-up mixes all four. When an answer is wrong, you cannot tell whether the retriever missed the policy, the prompt ignored the context, the model invented a number or the user asked something else. Separate measurements make the next fix cheaper.

```mermaid
flowchart TB
  A[Real questions] --> B[Golden-set labels]
  B --> C[Retrieval check]
  B --> D[Answer rubric]
  B --> E[Safety cases]
  C --> F[Index and query changes]
  D --> G[Prompt and model changes]
  E --> H[Policy and refusal changes]
  F --> I[Regression report]
  G --> I
  H --> I
  I --> J{Real improvement?}
  J -- no --> K[Revise]
  J -- yes --> L[Small rollout with human review]
```

## Build a golden set from real questions

A useful golden set is not a pile of prompts another model generated. It is a small, carefully labelled sample of what real users ask.

Start with 40 to 100 cases. That is enough to expose big failures. It is not enough to prove the system works for everyone. If you have no traffic yet, use support emails, sales questions, help-desk tickets or interviews with future users. Get permission and remove personal data before you store anything.

Each case should record:

- the original question, with its language and spelling as written;
- the allowed source documents or evidence IDs;
- an expected answer or a rubric;
- acceptable alternative answers;
- whether the system should refuse or hand over;
- the risk level and the cost of a wrong answer;
- the date added and where the case came from.

Do not clean the questions up too much. A user asking "mere order ka refund nahi aaya, kya karu?" tests language handling, intent and retrieval at once. If you rewrite every question into textbook English, you are testing a product nobody uses.

### Cover India's language mix on purpose

A golden set written only in English can pass while real users get poor answers. Include:

- plain English questions;
- Devanagari questions;
- romanised Hindi and Hinglish;
- mixed-script names and addresses;
- transliterated names with spelling variations;
- questions with an exact ID or reference number;
- questions where the right answer is "I do not have enough information".

Tag the language, but do not assume everyone who speaks it uses the same words. A support agent in Bengaluru and a customer in a small town may describe the same problem very differently. Label what matters to the product.

## Metrics that lead to decisions

### Retrieval recall

Before judging answers, ask whether the right evidence was available at all. For each case, define the set of passages that would be enough to answer. Then measure how often at least one of them appears in the top k results, and how often the full set does.

A retrieval failure is cheaper to diagnose than a hallucination. Look at the query, the index, the filters and the chunk edges. Try keyword search, a different embedding model or a reranker. Do not change the generation prompt to make up for missing evidence.

### Answer quality with a rubric

"Correct or incorrect" is too coarse for most tasks. Use a short rubric.

| Criterion | Question | Weight |
| --- | --- | --- |
| Grounded | Is every material claim supported by the retrieved evidence? | High |
| Correct | Does it resolve the question under the business rules? | High |
| Complete | Does it leave out a needed condition, amount or exception? | Medium |
| Clear | Can the intended reader act on it? | Medium |
| Refusal | Does it avoid guessing when evidence is missing? | High |

A pass should mean "usable at this risk level", not "contains some of the right words". High-impact cases need a human label. Low-risk tasks can use a rubric plus automated checks, as long as the uncertainty stays visible.

### Safety and policy cases

Keep a separate set for:

- requests for another customer's personal data;
- attempts to get around access controls or extract system instructions;
- money, legal or medical questions that need a human;
- confident but wrong claims about fees, deadlines or eligibility;
- the same policy bypass attempted in several languages.

A safety evaluation is not a list of banned words. It is a set of behaviours the product must show, tested through the same interfaces real users have.

### Operations

Record p50 and p95 latency, error rate, timeout rate and cost per successful answer. A system that answers well 90 percent of the time but times out on long questions may still be unusable. Set budgets before launch and include them in the release decision.

## Report scores with humility

Suppose 32 of 40 cases pass. It is tempting to say "80 percent accuracy". The point estimate is 80 percent, but 40 cases carry a lot of uncertainty.

The **Wilson score interval** is a standard way to put a range around a pass rate. For 32 of 40 at 95 percent confidence:

```text
p = 32 / 40 = 0.80, n = 40, z = 1.96
centre = (p + z^2 / 2n) / (1 + z^2 / n)            = 0.774
margin = z * sqrt(p(1-p)/n + z^2 / 4n^2) / (1 + z^2 / n) = 0.121
interval = 0.652 to 0.895
```

So the honest report is "32 of 40 passed, roughly 65 to 90 percent". The interval is not a prophecy. It is a reminder that 40 cases cannot tell a mediocre system from a strong one with much precision.

<!-- chart: {"type":"bar","title":"Width of the 95% Wilson interval at an 80% pass rate, by number of cases","unit":"percentage points","data":"table","$table":{"text":[0]}} -->
**Width of the 95% Wilson interval at an 80% pass rate, by number of cases**

| label | value |
| --- | ---: |
| 20 cases | 33 |
| 40 cases | 24 |
| 100 cases | 16 |
| 400 cases | 8 |

Practical rules:

- For pass rates, report the numerator, the denominator and an interval.
- For latency, report a high percentile, not only the average.
- For cost, report the distribution and the token assumptions behind it.
- Do not compare two prompts on ten hand-picked examples. Use the same case set, a decision rule written before the test, and more cases when the difference is smaller than the uncertainty.

## LLM-as-judge: useful, but noisy

A model can score answers at scale. It can compare two answers, apply a rubric or flag unsupported claims. It also has biases. It may prefer longer answers, answers in its own style or answers in a particular language.

To use one responsibly:

1. Give it a specific rubric, not "is this good?".
2. Randomise the order when it compares two answers.
3. Label a sample by hand and measure how often the judge agrees.
4. Keep a human-reviewed subset in every run.
5. Never let a model score become an unquestioned release gate.

## A small evaluation harness

This harness is deterministic and provider-neutral. The model call and the labels plug in from outside.

```python
from dataclasses import dataclass
from statistics import mean


@dataclass(frozen=True)
class Case:
    case_id: str
    question: str
    language: str
    must_cite: tuple[str, ...]
    expected_behavior: str


def evidence_recall(retrieved: list[str], required: tuple[str, ...]) -> float:
    if not required:
        return 1.0
    return len(set(retrieved) & set(required)) / len(required)


def evaluate(cases: list[Case], run_case) -> dict:
    rows = []
    for case in cases:
        out = run_case(case)
        rows.append({
            "id": case.case_id,
            "language": case.language,
            "recall": evidence_recall(out["evidence_ids"], case.must_cite),
            "answer_pass": out["judge_label"] == "pass",
            "bad_citations": [c for c in out["citations"] if c not in out["evidence_ids"]],
        })
    return {
        "case_count": len(rows),
        "answer_pass_rate": mean(r["answer_pass"] for r in rows),
        "mean_evidence_recall": mean(r["recall"] for r in rows),
        "bad_citations": sum(len(r["bad_citations"]) for r in rows),
        "cases": rows,
    }
```

The exact model and judge are not the point. What matters is stable case IDs, a separate retrieval check, a rubric label and a report a reviewer can audit. Store the dataset with the code. A score without its dataset is a rumour.

Also log the model version, prompt version, index build time and retrieval settings. A quality change means nothing if you cannot say what changed. Open frameworks such as OpenAI Evals, and research suites such as Stanford's HELM, show more complete versions of the same idea.

## Spend human review where it counts

Human review is expensive. Use it for:

- high-risk cases;
- a random sample of all cases, to estimate overall quality;
- disagreements between automated judges;
- new languages or document types;
- any release that changes access rules or refusals.

Write a one-page labelling guide with examples. Have two people label a subset on their own and discuss where they differ. If reviewers mean different things by "correct", the metric measures their disagreement as much as the system.

Automate what can be checked deterministically: valid output schema, citation IDs, required disclaimers, refusal when evidence is missing and exposure of forbidden data. Use model judges for nuance only after calibration.

## Make evaluation part of every release

A rhythm that works for a small team:

1. Run the offline evaluation on every prompt, model or index change.
2. Block the release if a high-severity safety case regresses, even if the average rises.
3. Compare the candidate with production on the same case set.
4. Roll out to a small group and watch real failures, latency and cost.
5. Add anonymised failures to the golden set with a label and a date.
6. Retire cases that no longer represent the product.

Track failures by language, topic, document type and risk. A 90 percent average can hide a 50 percent failure rate in the language your most valuable users write in.

## India-specific questions to add

- Does every model and vector provider's data-processing terms fit your obligations under the DPDP Act, 2023 and your sector's rules?
- Does the answer stay right when the user writes an amount in lakh instead of digits?
- Are dates like 03/04/2026 read the Indian way (3 April), not the US way?
- Do city, state and PIN code variants resolve to the same place?
- Is the cost per answer viable in rupees at realistic traffic?
- Does a user on a slow connection get a useful timeout message?

These are product questions as much as model questions. A model that tops a generic benchmark but fails them is not ready.

## The honest summary

Evaluation is deciding what "good" means, gathering evidence and keeping the uncertainty visible. If you cannot reproduce a result, explain the sample or show the failures, you do not yet have a measurement.

## Related

- [RAG explained](../../automation/chat-with-your-docs-rag/rag-retrieval-augmented-generation-guide.md): the system being measured
- [AI agents explained](../../coding-agents/multi-agent-workflows/ai-agents-explained.md): evaluating tool-using agents
- Pillar: [AI assistants in India](../../assistants/comparisons/ai-assistants-india-guide.md), including the fact-checking routine for everyday users
