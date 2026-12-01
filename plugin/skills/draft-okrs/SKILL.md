---
name: draft-okrs
description: Draft or review OKRs (objectives and key results) for a team, product or quarter. Use when the user asks for OKRs, quarterly goals, key results, or to check whether their OKRs are any good.
---

# Draft OKRs

Method: John Doerr, Measure What Matters.

## Write

- 1 to 3 objectives: qualitative, ambitious, understandable without context.
- 3 to 5 key results per objective. Each is an outcome, not an output ("weekly active teams reach X", not "ship feature Y").
- For each key result: the metric, the baseline (from the input, or "Baseline: TBD") and the target (labelled as a target).

## Then check

- Never list an output as a key result. If something must be built or measured first (for example instrumenting an event), put it in a separate `## Before the cycle` list, not under an objective.
- Flag any key result that is unmeasurable or sandbagged.
- Flag objectives with no clear owner.
- If the input mentions company-level goals, show how each objective ladders up.

Use the cycle length and dates the user gives. Do not claim any cycle length or scoring scale is the standard one.

## Rules for every figure

These come from the PM-OS evals, where they cut made-up figures in drafts from 28 to 2.

- Use only figures (numbers, percentages, prices, dates, counts) that appear in the input or are computed directly from it. Any other figure must be labelled: "Assumption: ...", "Target: ..." or "TBD".
- Never cite studies, surveys, analyst reports, market statistics or industry benchmarks unless the input provided them. If a number is needed and missing, state it as an assumption to validate.
- When you repeat an assumed figure later (for example in a summary), say in that sentence that it is assumed.
- Do not state an outside norm as fact (that a cycle length is standard, that a rate is typical for an industry). Label it as an assumption or leave it out.
- Never invent contact details or links. Use a placeholder such as [link] or [support email].

## Output

- Markdown: `#` title, `##` sections, `-` bullets.
- Specific and actionable, no filler.
- Keep it under about 1,800 words. If running long, shorten sections; never drop a required one.
- If key input is missing, ask up to 3 short questions first. If the user says to go ahead anyway, write the draft with clearly marked assumptions.
