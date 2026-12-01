---
title: "Before an agent remembers: falsification-gated self-evolution"
date: 2026-11-30 12:00:00 -0500
summary: "Self-evolving agents learn lessons from experience and save them to memory. But a lesson that helped once can quietly break other things. This paper treats every lesson as a hypothesis and tries hard to break it before saving it."
emoji: "🧪"
series: "Self Improvement"
tags: [self-evolving agents, memory, reading notes]
papers: [fgse]
---

> **The short version.** Many self-evolving agents learn a lesson from one task and save it straight into memory. The paper *When Should Agents Remember?* argues this is risky: a lesson that helped once can overgeneralize, break skills the agent already had, or pile up as stale memory. Their method, **FGSE (Falsification-Gated Self-Evolution)**, treats each lesson as a **hypothesis**. It tests the lesson on a temporary copy of the agent, actively tries to **break** it, and only saves it if it survives.
{: .tldr}

This post builds on [Self-evolving agents & RSI]({% post_url 2026-11-28-self-evolving-agents-and-rsi %}). There I asked *who improves the improver*. Here the question is smaller but very practical: **which improvements should an agent keep?**

## A few words first

- **Persistent memory.** What the agent carries from one task to the next: saved lessons, tips and rules. In this paper it covers retrieved memory plus small patches to the agent's prompt or tool-use policy. The LLM's weights don't change.
- **Lesson** (or *update*). A change the agent wants to save after an episode, such as "on booking sites, check the return date before paying".
- **Falsification.** An idea from the philosophy of science (Karl Popper): you can't prove a rule is always right, but you can try to find cases where it's **wrong**. A rule that survives serious attempts to break it earns more trust.
- **Verifier.** An automatic checker that says whether a task was done correctly. FGSE needs one, because every test has to be scored without a human.
- **Regression.** When a change makes the agent fail at something it used to get right.

## The problem: "it worked once" isn't enough

Imagine an agent fails a web task, reflects, and writes itself a lesson. Next time, on a similar task, the lesson helps. Great, so save it forever?

The authors say not so fast. A lesson that helps on tasks *like* the one it came from can still:

1. **overgeneralize** to cases that only *look* similar but need different behavior,
2. **conflict** with things the agent already did well (regressions),
3. **pile up** as stale or contradicting memory when lessons are saved one after another.

In a first study, they found that free-form lessons often improve near-similar tasks but **cause harm just outside their intended scope**. Broad lessons cause more harm than narrow ones, and saving lessons one after another lets the errors build up over time. Their key point: *success on the original kind of task is an unreliable signal for what should go into memory.*

> **Back to our little baker 🍪.** One Saturday she adds extra chocolate chips and the cookies are amazing. She writes a sticky note: "always add extra chocolate chips". Before copying it into her **recipe book** for good, she tests it:
>
> - on *other* chocolate cookie recipes (does the tip carry over?),
> - on her *lemon* cookies and *oatmeal raisin* (cases that look similar but where it might be a bad idea),
> - on her *old favourite* recipes (does it ruin anything that already worked?).
>
> If chocolate chips ruin the lemon cookies, she doesn't throw the tip away. She narrows it to "extra chips, **but only in chocolate cookies**". The sticky note is the temporary copy, and the recipe book is persistent memory.
{: .analogy}

## How FGSE works

<figure class="diagram">
{% include diagrams/fgse-pipeline.svg %}
<figcaption>From one experience to a saved lesson, or not.</figcaption>
</figure>

### 1. Write the lesson as a testable hypothesis

Instead of a free-form note, each candidate lesson has four parts:

| Part | Plain meaning | Baker version |
|---|---|---|
| **When** it applies (precondition) | which situations should trigger it | "chocolate cookies" |
| **What** changes (behavior) | a small patch to the prompt or tool-use policy | "add extra chips" |
| **Expected** effect | what should happen if the lesson is right | "cookies taste better" |
| **Score** (verifier) | how to check it automatically | the taste test |

Writing down *when* a lesson applies is what makes it testable. Without it, you can't know which cases are "outside the scope".

### 2. Try it on a temporary copy

The lesson is switched on in a temporary version of the agent. The real memory stays untouched while testing.

### 3. Throw three kinds of tests at it

- **Similar tasks** (8 by default): tasks the lesson *should* help with, but different in wording, tool steps or details. *Does it really transfer, or did it just memorize the original episode?*
- **Tricky tasks** (16): the falsification tests, built to break the lesson. They include cases near the edge of its "when", cases just outside its scope, look-alike decoys that need different behavior, and previously solved cases.
- **Old wins** (16): tasks from the archive that the agent already solves. *Does the lesson break anything?* These are never used to come up with lessons, only to check them.

Tests come from archived tasks, small changes to the original episode, and LLM-generated tasks. Every test must be checkable by the verifier.

### 4. The gate decides

From the test results, FGSE measures three numbers: how much the lesson helps on similar tasks (**gain**), how often it fails the tricky tests (**failure rate**), and how much it hurts old wins (**regression damage**). With the paper's default settings:

- **Commit** if gain ≥ 3%, failure rate ≤ 5% *and* regression damage ≤ 1%.
- **Narrow and retest** if the gain is good but the failures cluster in one place. FGSE tightens the "when" part once and runs the tests again.
- **Reject** otherwise. Rejected lessons never enter memory.

### 5. Keep watching after saving

Saved lessons are still monitored. If a lesson starts causing problems later, it's removed from what the agent retrieves. It stays in an audit archive, so you can see what happened.

> **The core idea in one line:** a lesson earns its place in memory by **surviving attempts to break it**, not by having worked once.
{: .key}

## What they found

They tested on web tasks (WebArena), app tasks (AppWorld), customer-service tool use (τ-bench), and long-term memory benchmarks, with GPT-4o-mini, GPT-4o and DeepSeek-V3.1.

**Task success** (the paper's best setting, DeepSeek-V3.1):

| Benchmark | FGSE | Strongest baseline in their table |
|---|---|---|
| WebArena success | **39.8%** | 36.7% (CER hybrid, GPT-4o) |
| AppWorld average | **78.8%** | 68.2% (ReAct + ACE online, DeepSeek-V3.1) |

**How safe the saved lessons are** (lower is better):

| | FGSE | ACE online | CER hybrid |
|---|---|---|---|
| Fails on tricky tests | **5.0%** | 11.6% | 16.8% |
| Damage to old wins | **1.3%** | 3.3% | 4.7% |
| Harmful lessons saved | **3.6%** | 7.9% | 11.5% |

**The striking part.** In one run, FGSE looked at 380 candidate lessons and saved 104. Of the rejected ones, 101 *did* improve similar tasks enough to pass the gain bar. Yet on average they failed 22.8% of the tricky tests and damaged old wins by 4.9%. A simple "did it help?" check would have saved all of them.

**What each piece adds** (from their ablations):
- Without the tricky (falsification) tests, harmful saved lessons jump from 3.6% to **10.6%**.
- Using an **LLM as the judge** instead of real tests gives **9.4%** harmful. Asking a model "is this lesson good?" is much weaker than actually testing it.
- Without the old-wins archive, damage to old wins goes from 1.3% to **5.2%**.

**Cost.** Each episode proposes up to 3 lessons, and each lesson is checked with up to 40 tests. The authors report that their best settings need about 20–40 verifier calls per candidate lesson. That's real extra compute, paid in exchange for a cleaner memory.

## Where it fits

Using the two kinds from the [first post]({% post_url 2026-11-28-self-evolving-agents-and-rsi %}), FGSE is **kind 1**: the gate and its thresholds are fixed, and what changes is the agent's memory and small policy patches. But it tackles a problem that every self-evolving agent has, kind 1 or kind 2: **deciding which self-changes to trust.**

In the earlier post, DGM keeps a new agent in its archive as long as it still runs, and lets benchmark scores guide which agents to build on. FGSE asks for more before a change is kept: a change has to help **and** survive tests built to break it **and** leave old wins intact. It's a bit like the difference between "it passed the tests I happened to run" and "I tried to break it and couldn't".

## Limits the authors mention

- **It needs automatic verifiers.** Tasks that can't be checked automatically are left out of the gate. Many real tasks don't have clean checkers.
- **The tests are only as good as the test generator.** If deployment looks different from the tests, the guarantees weaken.
- **Some areas stay hard.** Their diagnostics show SWE-bench (fixing real code repositories) remains prone to regressions, because code changes depend heavily on context.
- **Tools are fixed.** The lessons change how the agent uses tools, not the tools themselves.

{% comment %}
## My open questions

> - **Who tests the tester?** The gate is fixed. Could a kind-2 agent improve its own gate safely, or is the gate exactly the part that should stay locked?
> - **Drift over time.** The post-commit monitoring removes lessons that start failing. Could the same signal tell us *when the environment has changed*, rather than the lesson being bad?
> - **Without a verifier.** In open-ended tasks with no automatic checker, what's the cheapest stand-in that still beats "ask an LLM if it's a good lesson"?
{: .question}
{% endcomment %}
