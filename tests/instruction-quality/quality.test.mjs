import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '../..');

test('all 20 skills satisfy agentskills.io schema, <=150-line budget, and negative triggers', () => {
  const skillsDir = path.join(ROOT, 'skills');
  const dirs = fs.readdirSync(skillsDir, { withFileTypes: true }).filter((d) => d.isDirectory());
  assert.equal(dirs.length, 20, `Expected 20 skills, found ${dirs.length}`);

  for (const d of dirs) {
    const p = path.join(skillsDir, d.name, 'SKILL.md');
    const content = fs.readFileSync(p, 'utf8');
    const lines = content.split(/\r?\n/);
    assert.ok(lines.length <= 150, `${d.name}/SKILL.md is ${lines.length} lines (max 150)`);
    assert.match(content, /^---\r?\n[\s\S]*?\r?\n---/, `${d.name} missing frontmatter`);
    assert.match(content, new RegExp(`^name:\\s*${d.name}\\s*$`, 'm'), `${d.name} name mismatch`);
    assert.match(content, /Do not use|Not for|Never/i, `${d.name} must declare negative triggers/guardrails`);
    assert.match(content, /## Validation & Exit Criteria/i, `${d.name} missing Exit Criteria section`);
  }
});

test('no duplicated SKILL.md trees inside hidden platform directories', () => {
  const forbiddenDupDirs = ['.claude/skills', '.cursor/skills', '.gemini/skills', '.github/skills', '.windsurf/skills'];
  for (const rel of forbiddenDupDirs) {
    assert.equal(
      fs.existsSync(path.join(ROOT, rel)),
      false,
      `Found duplicated skill tree at ${rel} — violates single-source-of-truth`
    );
  }
});
