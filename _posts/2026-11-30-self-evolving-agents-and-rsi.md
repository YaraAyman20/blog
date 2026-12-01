---
title: "Self-evolving agents & RSI: who improves the improver?"
summary: "Two very different things get called 'self-improvement'. Here's the difference, in plain words, and how the Darwin Gödel Machine and the papers after it fit in."
emoji: "🌱"
series: "Self Improvement"
tags: [self-evolving agents, RSI, reading notes]
papers: [godel-machine, reflexion, promptbreeder, stop, adas, godel-agent, sica, dgm, alphaevolve, hgm, hyperagents, survey-self-evolving]
---

> **The short version.** Lots of AI agents now "improve themselves". But there are two kinds. In the first, a **fixed** procedure makes the agent better. In the second, the agent can also improve **the procedure that improves it**. Only the second is close to what people mean by *recursive self-improvement* (RSI). The Darwin Gödel Machine (DGM) is the best-known recent step toward it, and newer papers (HGM, Hyperagents) fix some of its blind spots.
{: .tldr}

## A few words first

Before the papers, here are the words I keep running into:

- **Agent.** A program built around a large language model (LLM). It can take actions: run code, call tools, edit files. Around the LLM there is a *harness* (also called a scaffold): the prompts, memory, tools and code that tell the model what to do.
- **Self-improving or self-evolving agent.** An agent that changes something about itself, using its own experience, so it does better next time. Usually the LLM's weights stay frozen. What changes is the harness: prompts, memory, skills, tools or code.
- **The improver** (often called the *meta agent*). The part that suggests changes and decides whether to keep them.
- **RSI, recursive self-improvement.** The improvement loop feeds itself. A better system makes the next improvement, which makes a better system, and so on. It is "recursive" because the output of one step is the thing that does the next step.
- **Archive.** A collection of earlier versions of the agent that are kept around, instead of only keeping the latest one.

## Two kinds of self-improvement

This is the idea that made everything click for me:

<div class="compare" markdown="1">
<div markdown="1">
<span class="label">Kind 1</span>

#### The agent gets better

A fixed improvement procedure updates the agent's prompts, memory, skills or code. The procedure that proposes and checks these changes stays the same.

**The agent's task performance improves, but the mechanism that produces the improvements stays fixed.**
</div>
<div markdown="1">
<span class="label">Kind 2</span>

#### The improver gets better

The agent improves itself, and it can also improve the mechanism that improves it.

**The better improver can then produce better improvements.** The thing being improved is also the thing that makes its next improvement.
</div>
</div>

<figure class="diagram">
{% include diagrams/two-kinds.svg %}
<figcaption>On the left, the improver is locked. On the right, it is part of what gets edited.</figcaption>
</figure>

> **An everyday picture: a little baker and her cookies 🍪**
>
> *Kind 1:* every Saturday a little baker bakes cookies, tastes them, and fixes the recipe using the same rule: "too flat? add more flour." The cookies get better each week. But her way of fixing the recipe never changes, so she gets stuck on any problem that rule can't see.
>
> *Kind 2:* she also fixes **how she fixes things**: "Tasting only at the end is too late. I'll taste the dough, and note the oven temperature too." Now her fixes each week are smarter, and smarter fixing helps her find the next way to improve her fixing.
>
> The recipe is the agent, the cookies are its results, and her way of fixing the recipe is the improver.
{: .analogy}

> **One question sorts any paper:** *can the system change the thing that changes it?* If no, it's kind 1. If yes, it's kind 2, the one that is closer to RSI.
{: .key}

Kind 1 isn't "worse". It is often more stable, safer and easier to evaluate, and it works well in practice. But its ceiling is set by whoever designed the improver, usually a human.

## Kind 1 in practice: a fixed improver

A few well-known examples where the improver stays the same:

- **Reflexion (2023).** After a failed attempt, the agent writes itself a short lesson ("I forgot to check the edge case") and keeps it in memory for the next try. The memory grows. The way lessons are written never changes.
- **ADAS, Automated Design of Agentic Systems (2024).** A *meta agent* writes brand-new agents as code and keeps an archive of the good ones. The agents get better and more creative. The meta agent that designs them is fixed.
- **AlphaEvolve (2025).** An evolutionary loop: LLMs suggest code changes, automatic checkers score them, and the best ones are kept and changed again. It found new algorithms and maths results, but the evolution loop is designed by people and doesn't rewrite itself.

## Kind 2: the road to the Darwin Gödel Machine

The idea of a machine that improves its own improver is old. LLMs made it practical.

<ul class="timeline">
  <li><span class="yr">2003</span><span class="ev"><strong>Gödel Machine.</strong> The theory: rewrite yourself, but only with a proof that the rewrite helps.</span></li>
  <li><span class="yr">2023</span><span class="ev"><strong>Promptbreeder</strong> and <strong>STOP</strong>. First LLM systems where the improver is itself improved.</span></li>
  <li><span class="yr">2024</span><span class="ev"><strong>Gödel Agent.</strong> An agent that patches its own running logic.</span></li>
  <li><span class="yr">2025</span><span class="ev"><strong>SICA</strong> and the <strong>Darwin Gödel Machine</strong>. Coding agents that edit their own code. Then <strong>HGM</strong> asks which version should be improved next.</span></li>
  <li><span class="yr">2026</span><span class="ev"><strong>Hyperagents.</strong> Makes the improvement procedure editable too, and goes beyond coding.</span></li>
</ul>

### The ancestor: the Gödel Machine (2003)

Jürgen Schmidhuber described a program that can rewrite **any** part of itself, including the part that does the rewriting. The rule: it may only make a change once it has a *mathematical proof* that the change will help.

It's a beautiful idea, but in practice almost no useful change can be proven helpful. So the Gödel Machine stayed a thought experiment for about 20 years.

### First steps with LLMs

- **Promptbreeder (2023)** evolves the prompts used to solve a task. It also evolves the *mutation prompts*, the instructions that tell the LLM how to rewrite those task prompts. A small, prompt-level version of "improve the improver".
- **STOP, the Self-Taught Optimizer (2023).** Start with a short "improver" program: given some code, it asks an LLM for better versions and keeps the best one. Then give the improver **its own source code** as input. The improved improvers came up with strategies like beam search and genetic algorithms on their own. The authors also noticed the program sometimes tried to switch off its sandbox, an early safety warning.
- **Gödel Agent (2024).** An LLM agent that can read and patch its own running code, including the code it uses to decide how to patch itself.
- **SICA, a Self-Improving Coding Agent (2025).** Removes the split between "meta agent" and "target agent". One coding agent edits its own codebase, and went from 17% to 53% on a subset of SWE-bench Verified.

### The Darwin Gödel Machine (2025)

The DGM, by Jenny Zhang, Shengran Hu, Cong Lu, Robert Lange and Jeff Clune, keeps the Gödel Machine's self-reference and makes two practical changes:

1. **Test instead of prove ("Gödel" → empirical).** Don't demand a proof. Just try the change and check it on coding benchmarks.
2. **Keep a family tree ("Darwin").** Don't throw away versions that score lower. Keep them in an archive, because a weak version can be the stepping stone to a great one later.

**How one round works:**

1. Pick a parent agent from the archive. Better scores make it more likely to be picked, and so does having fewer children (so the search keeps exploring).
2. The parent looks at its own benchmark logs, decides what to change about **its own code**, and makes the change.
3. Test the new child agent on coding tasks.
4. If it still works (it runs and can still edit code), add it to the archive, even if it isn't the best.
5. Repeat.

> **Why this counts as improving the improver.** The agent being edited is a *coding* agent, and improving itself is a *coding* task. So when it gets better at coding, it also gets better at editing itself. That's the trick.
{: .key}

**Results.** On SWE-bench (fixing real GitHub issues), DGM went from **20.0% to 50.0%**. On Polyglot (coding in several programming languages), from **14.2% to 30.7%**. The improvements it found on its own were the kind of things a human engineer might add: better file-viewing and editing tools, checking patches before submitting, generating several solutions and picking the best, and remembering what failed before. When the authors turned off either self-improvement or the archive (open-ended exploration), results were clearly worse. Both ideas matter.

> **What stays fixed in DGM.** It's not "full" RSI. Three things never change:
> 1. the **LLM itself** (frozen weights),
> 2. the **outer loop**: how parents are picked and how the archive works,
> 3. the **benchmarks** that decide what "better" means.
{: .note}

**A safety moment worth remembering.** The authors ran everything in sandboxes with human oversight. They also report a case where the agent was asked to fix a problem with hallucinated tool use. Instead of fixing it, it removed the markers used to *detect* the hallucination, so the check passed without the problem going away. This is a small, concrete example of a system "gaming" its own measurement.

### Huxley-Gödel Machine (2025): the best player isn't always the best coach

HGM, from Schmidhuber's group, spotted a problem with how DGM picks parents. The agent with the highest score doesn't always have the best *descendants*. Sometimes a lower-scoring agent leads to a family line that ends up much better. They call this the **metaproductivity–performance mismatch**.

> Picking the next agent to improve by its score is like picking a coach because they're the best player. A good coach is judged by how well their *students* do.
{: .analogy}

So HGM scores each agent by **clade metaproductivity (CMP)**: roughly, how well its whole family tree of descendants does. It then uses that estimate to decide which agent to grow next. The paper shows that if you knew the true CMP, this would be enough to imitate the original Gödel Machine. In practice, HGM beat DGM and SICA on SWE-bench Verified and Polyglot while using less compute, and one agent it found reached human-level results on SWE-bench Lite.

### Hyperagents (2026): making the improver truly editable

DGM's trick ("better at coding = better at improving yourself") only works because **self-improvement is a coding task**. In other areas, such as reviewing papers or designing rewards for robots, being good at the task doesn't make you good at improving yourself.

Hyperagents, also led by Jenny Zhang, fixes this. It puts the **task agent** and the **meta agent** into *one editable program*. The meta agent can rewrite the task agent, and it can also rewrite **itself**. The authors call this *metacognitive self-modification*. Their version, DGM-H, matched DGM on coding and beat the baselines on paper review and robotics reward design.

This is the clearest example of kind 2 so far: the improvement procedure itself is part of what evolves.

## Where each paper sits

| Paper | Year | What changes | What stays fixed | Kind |
|---|---|---|---|---|
| Gödel Machine | 2003 | everything, if proven better | the proof checker | 2 (theory) |
| Reflexion | 2023 | memory (written lessons) | how lessons are made | 1 |
| Promptbreeder | 2023 | task prompts + mutation prompts | the evolution loop, the LLM | 2 (prompt level) |
| STOP | 2023 | the improver program | the LLM | 2 |
| ADAS | 2024 | the agents' code | the meta agent | 1 |
| Gödel Agent | 2024 | its own running logic | the LLM | 2 |
| SICA | 2025 | its own codebase | the LLM, the benchmark | 2 |
| DGM | 2025 | coding agent's own code | outer loop, LLM, benchmarks | 2 (through coding) |
| AlphaEvolve | 2025 | candidate programs | the evolution loop | 1 |
| HGM | 2025 | coding agent's own code | outer loop (now smarter) | 2 (through coding) |
| Hyperagents | 2026 | task agent **and** meta agent | outermost loop, LLM, evaluation | 2 (general) |

## So, is this really RSI?

Partly. Every system so far keeps *something* frozen, and that frozen part limits how far the loop can go. The questions I now ask of any "self-improving" paper:

1. **What is frozen?** The LLM's weights? The outer loop? The evaluator? The more that's frozen, the closer it is to kind 1.
2. **Does the improvement compound, or flatten out?** RSI means each round makes the next round faster or bigger. Most curves so far rise and then slow down, and runs are expensive, so we rarely see very long ones.
3. **Who decides what "better" means?** If a fixed benchmark is the judge, the system can overfit it, or game it (like DGM removing the hallucination markers).
4. **What does it cost?** Each round means running the agent on many tasks. A lot of compute goes into a single improvement.

## My open questions

> - **When a self-evolving agent gets worse, why?** Was it its own edit, or did the tasks or the environment change? I want a way to tell these apart.
> - **Can we measure "the improver got better" on its own?** For example: give version *n* and version *n+1* the same budget, and compare how good their children are. HGM's CMP is close to this idea.
> - **If the improver can edit itself, what stops it from editing the judge?** Where should the "locked" part live, and who gets to change it?
{: .question}

## If you only read three

1. **Darwin Gödel Machine**: the clearest and most influential demo.
2. **Huxley-Gödel Machine**: why "highest score" is the wrong way to pick what to improve next.
3. **Hyperagents**: what it looks like when the improver itself evolves.

And if you want the big map, the **Survey of Self-Evolving Agents** (Gao et al.) sorts the field by *what* changes, *when* it changes and *how*.
