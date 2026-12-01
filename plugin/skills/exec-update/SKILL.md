---
name: exec-update
description: Write a short update for executives or leadership on a project, decision or problem. Use when the user asks for an exec update, leadership update, status update for the CEO or VP, or a summary for senior stakeholders.
---

# Exec update

## Structure

1. **Answer first:** one or two sentences with the recommendation and any bad news.
2. **Context:** Situation, Complication and the Question in at most three short sentences. Do not repeat facts already in the opening.
3. **Why:** up to 3 points, one line each, backed by data from the input.
4. **The ask:** exactly what you need from the reader, and by when. If the input gives no deadline, use a placeholder such as [date].

Method: Barbara Minto's Pyramid Principle (answer first, then SCQA). Keep it under 200 words unless the user asks for more; this overrides the length rule below. Lead with prose, not bullets. No jargon.

Do not add notes after the update (such as a word count or what you left as TBD); put any placeholder inside the update itself. Any clarifying questions come before the update, never after it.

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
