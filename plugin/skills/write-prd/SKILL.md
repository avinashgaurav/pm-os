---
name: write-prd
description: Write a product requirements document (PRD) from notes, a request, a Slack thread or a feature idea. Use when the user asks for a PRD, product spec, requirements doc or feature spec. Do not use when the user only wants user stories or acceptance criteria; use write-user-stories for that.
---

# Write a PRD

Turn rough input into a PRD an engineering lead and a designer can work from.

## Sections, in this order

1. **Executive summary:** one paragraph.
2. **Problem:** what is broken or missing, for whom, with the evidence the input gives.
3. **Target users:** who they are and what they are trying to get done.
4. **Goals and success metrics:** measurable; any number not in the input is a labelled target.
5. **Requirements:** functional and non-functional, numbered so they can be referenced.
6. **User stories:** "As a [user], I want [capability], so that [benefit]", each with acceptance criteria.
7. **Scope:** in and out, explicitly.
8. **Technical considerations:** dependencies, data, integrations, open technical questions.
9. **Risks:** each with a mitigation.
10. **Timeline:** milestones; only dates from the input, otherwise "TBD".
11. **Next steps:** a short prioritized list.

## Look for

- The real need behind the request. If the input asks for a solution ("add an export button"), name the underlying job and say whether the requested solution is the best fit.
- Conflicts between stakeholders in the input. Surface them; do not quietly pick a side.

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
