# Releasing a new plugin version

Anyone who installed with `/plugin marketplace add avinashgaurav/pm-os` gets the new version from `main` with no extra step. The directory listings below are pinned to a commit, so they keep serving the old version until you update them.

## Steps

1. Bump `version` in `plugin/.claude-plugin/plugin.json` and add an entry to `CHANGELOG.md`.
2. Run `claude plugin validate plugin` and, if a skill changed, `claude plugin eval plugin`. Update the Tested section in `plugin/README.md` if the numbers moved.
3. Merge to `main` and copy the full 40-character commit ID: `git rev-parse origin/main`.
4. Open one small PR to each listing:

| Listing                                                                                | File to change                                               | What to change             |
| -------------------------------------------------------------------------------------- | ------------------------------------------------------------ | -------------------------- |
| [buildwithclaude](https://github.com/davepoon/buildwithclaude)                         | `.claude-plugin/marketplace.json`, the `pm-os` entry         | `source.sha` and `version` |
| [claude-code-templates](https://github.com/davila7/claude-code-templates) (aitmpl.com) | `cli-tool/components/plugins/productivity/pm-os/source.json` | `commit`                   |

Title the PRs like the ones they already merge, for example "Update pm-os to 0.2.0 (pinned)".

## When to bother

Send listing PRs for releases that change what users get (a new skill, a rule change, a fixed miss). Skip them for typo fixes. claude-code-templates also checks weekly and keeps an issue listing listings whose source repos have newer commits, so it will notice eventually; buildwithclaude does not.
