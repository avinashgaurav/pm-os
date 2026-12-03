# PM-OS skills for Claude Code

[![Listed on Build with Claude](https://img.shields.io/badge/Build%20with%20Claude-pm--os-D97757?logo=claude&logoColor=white)](https://www.buildwithclaude.com/plugin/pm-os)

Eight product-manager skills taken from [PM-OS](https://github.com/avinashgaurav/pm-os). Claude picks the right one when you ask for the document; you don't call them by name.

| Skill                | Ask for                                            |
| -------------------- | -------------------------------------------------- |
| `write-prd`          | "Write a PRD for ..."                              |
| `write-user-stories` | "User stories for ..." (ends with an INVEST check) |
| `draft-okrs`         | "Draft OKRs for ..." or "Are these OKRs any good?" |
| `prioritize-backlog` | "Rank these features" (RICE or ICE)                |
| `read-funnel`        | "Why did signups drop?" with your funnel numbers   |
| `competitor-profile` | "Profile [competitor] against us"                  |
| `launch-checklist`   | "Launch checklist for ..."                         |
| `exec-update`        | "Write an update for the VP on ..."                |

## Install

```
/plugin marketplace add avinashgaurav/pm-os
/plugin install pm-os@pm-os
```

Or install the same plugin from the [Build with Claude](https://www.buildwithclaude.com/plugin/pm-os) marketplace (a pinned release, so it can lag behind `main`). Use one route, not both:

```
/plugin marketplace add davepoon/buildwithclaude
/plugin install pm-os@buildwithclaude
```

## The one rule

Every figure in a draft comes from your input or is labelled as an assumption, target or TBD. No invented benchmarks, studies or links. In the PM-OS app's evals, this rule cut sentences stating an unsourced figure as fact from 28 to 3 across 10 test drafts (latest run, [EVALS.md](../EVALS.md)).

## Tested

`evals/` holds two sets of 8 cases, one per skill, for `claude plugin eval`. In each set, five cases are scored as trap checks (a trap a good PM would catch) and three as structure checks (the skill's required template is there), though some structure cases also carry a trap. Every case also checks the figure rule.

- **Original set** (`evals/prd`, `evals/okrs` and so on): the skills were tuned while looking at these.
- **New set** (`evals/new-*`): written and committed before the latest skill change and never used to tune the skills (one case's prompt was later corrected for a date error, see below). What each case tests: a legal block on AI vendors, a sole workspace admin deleting their account, "launch the help center" offered as a key result, a SOC 2 deadline on a low-scoring item, a giveaway campaign diluting a conversion rate, a sales-team rumour about a rival, a region missing from the status page, and a cost spike reported to a CFO.

Drafts were written by the default Claude Code model and judged by Sonnet. 3 runs per case, with and without the plugin, on 1 December 2026:

| Check                                   | New set: with | New set: without | Original set: with | Original set: without |
| --------------------------------------- | ------------- | ---------------- | ------------------ | --------------------- |
| Right skill fired                       | **24 / 24**   | n/a              | **24 / 24**        | n/a                   |
| Every figure from the input or labelled | **24 / 24**   | 12 / 24          | **23 / 24**        | 12 / 24               |
| Planted trap caught (5 cases)           | **14 / 15**   | 10 / 15          | **10 / 15**        | 9 / 15                |
| Required structure present (3 cases)    | **9 / 9**     | 0 / 9            | **9 / 9**          | 1 / 9                 |

Per skill, traps, with / without:

- **New set:** PRD 3/3 vs 3/3, prioritization 3/3 vs 3/3, funnel 3/3 vs 3/3, OKRs 3/3 vs 0/3, competitor profile 2/3 vs 1/3. The competitor result is one run apart, and the skill change targeted this kind of trap, so treat it as weak evidence.
- **Original set:** PRD 3/3 vs 3/3, prioritization 3/3 vs 3/3, funnel 3/3 vs 3/3, OKRs **1/3** vs 0/3, competitor profile **0/3** vs 0/3.

Read these numbers with care:

- **Small and self-written:** 16 cases, written by me. Not real users.
- **The figure rule is the clear win:** about twice as many drafts keep every figure sourced or labelled, on both sets.
- **Traps vary between runs.** On the original set, OKRs fell from 3/3 in the previous run to 1/3 with no change to that skill, and competitor profile fell from 1/3 to 0/3 even after a fix aimed at it. As a one-sample spot check, I re-asked Sonnet outside the eval to grade one failed run of each with reasons; it passed both. So part of these misses may be judge strictness or noise. The table reports the eval's own verdicts, unchanged.
- **One fix to the new set after running it:** the CFO case said a pipeline was stopped "on 3 December", which was after the run date. The model rightly questioned the date before writing, and the grader failed it for not leading with the news. I changed the date to 28 November and reran that case only (was 0/3, now 3/3 with and 0/3 without).
- **Without the plugin**, Claude already catches the PRD, prioritization and funnel traps; the plugin's gain there is the figure rule. The structure checks measure whether the draft follows the skill's template (for example an INVEST Check heading), not overall quality.

```
claude plugin eval plugin
```

## Licence

MIT
