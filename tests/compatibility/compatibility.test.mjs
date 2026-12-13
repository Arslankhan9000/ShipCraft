import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '../..');

test('all platform plugin manifests are valid JSON and point to canonical ./skills/', () => {
  const skillManifests = [
    '.antigravity-plugin/plugin.json',
    '.claude-plugin/plugin.json',
    '.codex-plugin/plugin.json',
    '.cursor-plugin/plugin.json',
    '.kimi-plugin/plugin.json',
  ];
  for (const rel of skillManifests) {
    const obj = JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8'));
    assert.equal(obj.name, 'shipcraft', `${rel} name`);
    assert.equal(obj.skills, './skills/', `${rel} must point to canonical ./skills/`);
  }
  const gemExt = JSON.parse(fs.readFileSync(path.join(ROOT, 'gemini-extension.json'), 'utf8'));
  assert.equal(gemExt.contextFileName, 'GEMINI.md');
});

test('universal entry files exist (AGENTS.md, CLAUDE.md, GEMINI.md)', () => {
  for (const f of ['AGENTS.md', 'CLAUDE.md', 'GEMINI.md']) {
    assert.ok(fs.existsSync(path.join(ROOT, f)), `Missing ${f}`);
  }
});

test('install.mjs supports dry-run and real install into a temp project', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'shipcraft-test-'));
  try {
    const dryOut = execFileSync(
      'node',
      [path.join(ROOT, 'scripts/install.mjs'), '--target', 'all', '--dest', tmpDir, '--dry-run'],
      { encoding: 'utf8' }
    );
    assert.match(dryOut, /\[DRY-RUN\]/);
    assert.equal(fs.existsSync(path.join(tmpDir, 'AGENTS.md')), false);

    execFileSync(
      'node',
      [path.join(ROOT, 'scripts/install.mjs'), '--target', 'all', '--dest', tmpDir],
      { encoding: 'utf8' }
    );
    assert.ok(fs.existsSync(path.join(tmpDir, 'AGENTS.md')));
    assert.ok(fs.existsSync(path.join(tmpDir, 'CLAUDE.md')));
    assert.ok(fs.existsSync(path.join(tmpDir, 'GEMINI.md')));
    assert.ok(fs.existsSync(path.join(tmpDir, '.agents/skills/shipcraft-orchestrator/SKILL.md')));
    assert.ok(fs.existsSync(path.join(tmpDir, '.cursor/rules/shipcraft-core.mdc')));
    assert.ok(fs.existsSync(path.join(tmpDir, '.github/copilot-instructions.md')));
    assert.ok(fs.existsSync(path.join(tmpDir, '.windsurf/rules/shipcraft-core.md')));
    assert.ok(fs.existsSync(path.join(tmpDir, '.deepcode/SYSTEM_PROMPT.md')));
    assert.ok(fs.existsSync(path.join(tmpDir, '.agents/scripts/search-kb.mjs')));

    // Verify installed AGENTS.md and Cursor adapter rewrite paths to .agents/
    const installedAgents = fs.readFileSync(path.join(tmpDir, 'AGENTS.md'), 'utf8');
    assert.match(installedAgents, /\.agents\/skills\/shipcraft-orchestrator\/SKILL\.md/);
    const installedKbOut = execFileSync(
      'node',
      [path.join(tmpDir, '.agents/scripts/search-kb.mjs'), 'linear'],
      { encoding: 'utf8' }
    );
    assert.match(installedKbOut, /productivity-collaboration\.md/);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('generated adapters are fresh and in sync with canonical skills', () => {
  const before = fs.readFileSync(path.join(ROOT, 'adapters/cursor/shipcraft-core.mdc'), 'utf8');
  execFileSync('node', [path.join(ROOT, 'scripts/build-adapters.mjs')], { encoding: 'utf8' });
  const after = fs.readFileSync(path.join(ROOT, 'adapters/cursor/shipcraft-core.mdc'), 'utf8');
  assert.equal(after, before, 'Adapters drifted from canonical skills; run node scripts/build-adapters.mjs');
});

test('install.mjs supports --global --dry-run safely', () => {
  const out = execFileSync(
    'node',
    [path.join(ROOT, 'scripts/install.mjs'), '--global', '--dry-run'],
    { encoding: 'utf8' }
  );
  assert.match(out, /global installation \(dry-run\) complete/);
});

test('search-kb.mjs lists all 50 products and finds categories by keyword', () => {
  const listOut = execFileSync('node', [path.join(ROOT, 'scripts/search-kb.mjs'), '--list'], {
    encoding: 'utf8',
  });
  assert.match(listOut, /50 products/);
  const finOut = execFileSync('node', [path.join(ROOT, 'scripts/search-kb.mjs'), 'stripe'], {
    encoding: 'utf8',
  });
  assert.match(finOut, /fintech-payments\.md/);
});
