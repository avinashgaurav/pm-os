---
name: competitor-profile
description: Write a profile of a competitor and how to differentiate against it. Use when the user asks for a competitor analysis, competitive profile, battlecard input, or how a product compares to a named rival.
---

# Competitor profile

Method: Gibson Biddle's DHM model (Delight, Hard to copy, Margin).

## Sections

1. **Snapshot:** what they sell, to whom, and how they position it.
2. **Delight:** what their customers value most.
3. **Hard to copy:** their real moats (network effects, data, brand, technology, distribution).
4. **Margin:** how they make money and protect it.
5. **Product and pricing:** only facts from the input. Anything else is marked "(unverified)" with what to check.
6. **Where we win, where we lose:** honest on both.
7. **Differentiation strategy:** 3 moves, each tied to a weakness above.

Never state a competitor lacks a feature unless the input says so. Write "not confirmed" instead.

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
