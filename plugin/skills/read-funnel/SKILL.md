---
name: read-funnel
description: Analyze a conversion funnel and explain where and why users drop off. Use when the user shares funnel numbers, signup or checkout steps, conversion rates, or asks why conversion fell. Do not use to rank or score a list of features or fixes; use prioritize-backlog for that.
---

# Read a funnel

## Steps

1. For each step: users in, users out, step conversion and drop-off. Compute these from the input and show the arithmetic once.
2. Name the biggest leak.
3. **Before calling a drop real, rule out measurement.** Check the input for an event renamed or added, a tracking or release change, a date range that differs between steps, a traffic-mix change, or a holiday. If any is present, say the drop may not be real and what to check.
4. Give 2 to 4 hypotheses for the leak, each with the data that would confirm or kill it.
5. Recommend fixes ranked by expected impact and effort. Impact estimates are labelled assumptions.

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
