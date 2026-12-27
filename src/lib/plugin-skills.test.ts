import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

// Offline checks on the Claude Code plugin skills (plugin/skills/*/SKILL.md).
// They guard the wording the eval suite depends on; they do not call a model.
const SKILLS_DIR = join(process.cwd(), 'plugin', 'skills');
const read = (name: string) => readFileSync(join(SKILLS_DIR, name, 'SKILL.md'), 'utf8');
const skills = readdirSync(SKILLS_DIR);
const description = (name: string) => /^description: (.*)$/m.exec(read(name))?.[1] ?? '';

test('competitor-profile tells Delight, Hard to copy and Margin to write Unknown, not guesses (#123)', () => {
  const text = read('competitor-profile');
  assert.match(text, /Delight, Hard to copy and Margin/);
  assert.match(text, /"Unknown\. Check: \[what to look up/);
  assert.match(text, /To verify/);
});

test('every skill carries the shared figure rule with the "Assumption: ..." label', () => {
  for (const name of skills) {
    assert.match(read(name), /"Assumption: \.\.\.", "Target: \.\.\." or "TBD"/, name);
  }
});

test('no skill uses the old "(assumed)" label (#123)', () => {
  for (const name of skills) {
    assert.doesNotMatch(read(name), /\(assumed\)/, name);
  }
});

test('skills that could compete name each other in their descriptions (#123)', () => {
  const pairs: [string, string][] = [
    ['write-prd', 'write-user-stories'],
    ['read-funnel', 'prioritize-backlog'],
  ];
  for (const [a, b] of pairs) {
    assert.match(description(a), new RegExp(`Do not use [^.]*use ${b} for that`), a);
    assert.match(description(b), new RegExp(`Do not use [^.]*use ${a} for that`), b);
  }
});
