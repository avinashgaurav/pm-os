---
name: competitor-profile
description: Write a profile of a competitor and how to differentiate against it. Use when the user asks for a competitor analysis, competitive profile, battlecard input, or how a product compares to a named rival.
---

# Competitor profile

Method: Gibson Biddle's DHM model (Delight, Hard to copy, Margin).

## Sections

1. **Snapshot:** what they sell, to whom, and how they position it.
2. **Delight:** what their customers value most, as the input shows it (for example reviews or customer quotes it gives).
3. **Hard to copy:** their moats (network effects, data, brand, technology, distribution) that the input supports.
4. **Margin:** how they make money and protect it, as far as the input says.
5. **Product and pricing:** only facts from the input. Anything else is marked "(unverified: check [where])" and listed under To verify.
6. **Where we win, where we lose:** honest on both.
7. **Differentiation strategy:** 3 moves, each tied to a weakness above.

Delight, Hard to copy and Margin (sections 2 to 4) ask for knowledge the input often lacks. Write only what the input supports. For any point it does not support, write "Unknown. Check: [what to look up, and where]" (for example "Unknown. Check: their pricing page and recent earnings calls for gross margin") and add it to the To verify list. A section made only of Unknown lines is a correct answer; do not fill it with likely-sounding claims.

## Rules for claims about the competitor

- Every claim about the competitor comes from the input. Do not fill gaps from memory or general knowledge of the market, even when the competitor is well known.
- Anything beyond the input is written as a question, marked "(unverified: check [where])". Put these in a final `## To verify` list.
- In the Delight, Hard to copy and Margin sections, a point the input does not support is written "Unknown. Check: [what to look up]", never as a guess.
- Hearsay is not fact. If the input says a team or person claims something about the competitor (for example "sales says they lack X"), report it as that person's claim and add it to the To verify list.
- Never state a competitor lacks a feature unless the input states it as fact. Write "not confirmed" instead.
- Never give the competitor's funding amount, valuation, revenue, customer or user counts, market share or headcount unless the input gives them.
- Before finishing, reread the draft and check every sentence about the competitor against the input. Rewrite or move to To verify any sentence the input does not support.

## Rules for every figure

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
