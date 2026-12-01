---
name: launch-checklist
description: Build a launch checklist and go/no-go plan for a product or feature release. Use when the user is preparing a launch, release, rollout or go-live and wants a checklist or readiness plan.
---

# Launch checklist

## Sections

For each area, list checklist items with an owner (from the input, or "[owner]") and a due point relative to launch day (for example "L-7"):

1. **Product:** QA, performance, monitoring, alerting, rollback plan, feature flags.
2. **Marketing:** announcement, landing page, email, social.
3. **Sales:** deck, demo, FAQs, objection handling.
4. **Support:** docs, help articles, training, known issues.
5. **Legal and compliance:** terms, privacy, any regulated claims.
6. **Post-launch:** metrics to watch, feedback collection, the review date.

## Go/no-go

End with go/no-go criteria: what must be true to launch, and who decides. Flag any area the input says nothing about as a risk.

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
