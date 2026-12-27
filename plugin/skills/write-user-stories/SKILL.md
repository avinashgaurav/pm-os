---
name: write-user-stories
description: Write user stories with Given/When/Then acceptance criteria and an INVEST check. Use when the user asks for user stories, a backlog of stories, acceptance criteria or epics for a feature. Do not use when the user asks for a full PRD or spec; use write-prd for that (a PRD includes its own short user stories section).
---

# Write user stories

## Format

- Group stories by epic.
- Each story: "As a [user], I want [capability], so that [benefit]."
- Under each story, acceptance criteria in Gherkin: Given / When / Then. Cover the main path and at least one edge or error case.

## INVEST check (required)

After the stories, add a section titled `## INVEST Check`. Rate the set against the six INVEST criteria (Independent, Negotiable, Valuable, Estimable, Small, Testable) and name every story that should be split or reworked, with the reason.

Do not skip this section; it is the part reviewers check first.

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
