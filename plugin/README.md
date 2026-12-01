# PM-OS skills for Claude Code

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

## The one rule

Every figure in a draft comes from your input or is labelled as an assumption, target or TBD. No invented benchmarks, studies or links. In the PM-OS app's evals, this rule cut sentences stating an unsourced figure as fact from 28 to 3 across 10 test drafts (latest run, [EVALS.md](../EVALS.md)).

## Tested

`evals/` holds one case per skill for `claude plugin eval`. Five cases plant a trap a good PM would catch (a churned customer's loud request, an event renamed mid-week, the real need behind a feature request, an output posing as a key result, claims about a rival the input never made). Three check that the skill's required structure is there. Every case also checks the figure rule. Drafts were written by the default Claude Code model and judged by Sonnet. 3 runs per case, with and without the plugin, on 1 December 2026:

| Check                                   | With the plugin | Without |
| --------------------------------------- | --------------- | ------- |
| Right skill fired                       | **24 / 24**     | n/a     |
| Every figure from the input or labelled | **23 / 24**     | 14 / 24 |
| Planted trap caught (5 cases)           | **13 / 15**     | 10 / 15 |
| Required structure present (3 cases)    | **9 / 9**       | 0 / 9   |

Per skill, with / without:

- **Traps:** PRD 3/3 vs 3/3, prioritization 3/3 vs 3/3, funnel 3/3 vs 3/3, OKRs 3/3 vs 1/3, competitor profile **1/3** vs 0/3.
- **Structure:** user stories (INVEST check) 3/3 vs 0/3, launch checklist (go/no-go) 3/3 vs 0/3, exec update (answer first, short) 3/3 vs 0/3. These mostly show the skill asks for that structure, not extra judgement.

Read these numbers with care:

- **Small and self-written:** 8 cases, written by me. Not real users.
- **Tuned on these cases:** after a first run I changed two skills (exec update ran long; OKRs kept an output as a key result) and fixed two mistakes in the exec grader (it lacked facts from the prompt). Same cases, so the "with" numbers are the best case.
- **Weakest skill:** competitor profile. The judge found claims about the rival beyond the input in 2 of 3 runs, and an unlabelled figure in 1. Left as is and reported.
- **Without the plugin**, Claude already catches the PRD, prioritization and funnel traps; the plugin's gain there is the figure rule.

```
claude plugin eval plugin
```

## Releasing

The directory listings are pinned to a commit. See [RELEASING.md](RELEASING.md) for the steps when you ship a new version.

## Licence

MIT
