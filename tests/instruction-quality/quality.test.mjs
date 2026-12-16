import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '../..');

test('all 25 skills satisfy agentskills.io schema, <=150-line budget, and negative triggers', () => {
  const skillsDir = path.join(ROOT, 'skills');
  const dirs = fs.readdirSync(skillsDir, { withFileTypes: true }).filter((d) => d.isDirectory());
  assert.equal(dirs.length, 25, `Expected 25 skills, found ${dirs.length}`);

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

test('audit-skill.mjs scores ShipCraft 100/100 and catches defects in weak-skill fixture', () => {
  const selfJson = JSON.parse(
    execFileSync('node', [path.join(ROOT, 'scripts/audit-skill.mjs'), ROOT, '--json'], { encoding: 'utf8' })
  );
  assert.equal(selfJson.skillCount, 25);
  assert.equal(selfJson.staticScore, 100, `Expected ShipCraft self-audit 100/100, got ${selfJson.staticScore}: ${JSON.stringify(selfJson.findings)}`);
  assert.equal(selfJson.findings.length, 0);

  const weakJson = JSON.parse(
    execFileSync(
      'node',
      [path.join(ROOT, 'scripts/audit-skill.mjs'), path.join(ROOT, 'benchmarks/fixtures/weak-skill'), '--json'],
      { encoding: 'utf8' }
    )
  );
  assert.ok(weakJson.staticScore < 50, `Expected weak-skill fixture score < 50, got ${weakJson.staticScore}`);
  assert.ok(weakJson.findings.length >= 4, `Expected >=4 findings on weak-skill fixture, got ${weakJson.findings.length}`);
});

test('benchmark schemas (10 scenarios, 13 rubric dimensions, 3 model profiles) are valid', () => {
  const scenarios = JSON.parse(fs.readFileSync(path.join(ROOT, 'benchmarks/skill-quality/scenarios.json'), 'utf8'));
  assert.equal(scenarios.scenarios.length, 10);
  assert.equal(scenarios.rubric_dimensions.length, 5);

  const rubric = JSON.parse(fs.readFileSync(path.join(ROOT, 'benchmarks/product-quality/rubric.json'), 'utf8'));
  assert.equal(rubric.dimensions.length, 13);
  assert.deepEqual(rubric.evidence_types, ['measured', 'expert', 'estimated', 'unknown']);

  const profiles = JSON.parse(fs.readFileSync(path.join(ROOT, 'benchmarks/model-compatibility/profiles.json'), 'utf8'));
  assert.ok(profiles.profiles.standard && profiles.profiles.guided && profiles.profiles.constrained);
});

test('check-craft.mjs catches seeded P0 security defects in flawed-api-app and run-benchmarks.mjs passes', () => {
  const craftJson = JSON.parse(
    execFileSync(
      'node',
      [path.join(ROOT, 'scripts/check-craft.mjs'), path.join(ROOT, 'benchmarks/fixtures/flawed-api-app'), '--json'],
      { encoding: 'utf8' }
    )
  );
  assert.ok(craftJson.counts.P0 >= 2, `Expected >=2 P0 findings on flawed-api-app, got ${craftJson.counts.P0}`);

  const benchJson = JSON.parse(
    execFileSync('node', [path.join(ROOT, 'scripts/run-benchmarks.mjs')], { encoding: 'utf8' })
  );
  assert.equal(benchJson.selfAudit.score, 100);
  assert.equal(benchJson.perfBench.matchesExact, true);
  assert.ok(benchJson.tokenBudget.estimatedTier1Tokens < 3000);

  const kfHelp = execFileSync('node', [path.join(ROOT, 'scripts/extract-keyframes.mjs'), '--help'], {
    encoding: 'utf8',
  });
  assert.match(kfHelp, /Usage: node scripts\/extract-keyframes\.mjs/);
});
