---
name: prioritize-backlog
description: Prioritize a list of features, requests or backlog items using RICE or ICE scoring. Use when the user asks what to build next, to rank or score features, to prioritize a backlog or roadmap items. Do not use to diagnose a conversion drop or analyze funnel numbers; use read-funnel for that.
---

# Prioritize a backlog

Method: RICE (Reach, Impact, Confidence, Effort), or ICE when reach is unknown.

## Steps

1. Make a table: item, reach, impact, confidence, effort, score. Use the user's numbers. Where a value is missing, put your estimate labelled "Assumption: [value]" (for example "Assumption: 2").
2. Compute scores with the formula shown once: RICE = Reach x Impact x Confidence / Effort.
3. Rank the items.
4. **Sanity-check the ranking.** Flag where the score disagrees with strategy or common sense, and say why. Look for:
   - a request that is loud but comes from one customer or a churned account;
   - items that depend on each other;
   - scores driven mostly by one assumed number.
5. Give the recommended order with a one-line reason per item, and name what you would not do this cycle.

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
