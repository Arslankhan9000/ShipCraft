#!/usr/bin/env node
/**
 * ShipCraft Doctor — verifies repository health, manifests, SKILL.md schemas,
 * progressive-disclosure line budgets, knowledge-base integrity, and links.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const errors = [];
const warnings = [];

function checkJson(relPath) {
  const full = path.join(ROOT, relPath);
  if (!fs.existsSync(full)) {
    errors.push(`Missing manifest: ${relPath}`);
    return null;
  }
  try {
    return JSON.parse(fs.readFileSync(full, 'utf8'));
  } catch (e) {
    errors.push(`Invalid JSON in ${relPath}: ${e.message}`);
    return null;
  }
}

// 1. Check plugin manifests
const manifests = [
  '.agents/plugins/marketplace.json',
  '.antigravity-plugin/plugin.json',
  '.claude-plugin/plugin.json',
  '.claude-plugin/marketplace.json',
  '.codex-plugin/plugin.json',
  '.cursor-plugin/plugin.json',
  '.kimi-plugin/plugin.json',
  'gemini-extension.json',
  'hooks/hooks.json',
];
for (const m of manifests) checkJson(m);

// 2. Check all SKILL.md files
const skillsDir = path.join(ROOT, 'skills');
const skillDirs = fs.readdirSync(skillsDir, { withFileTypes: true }).filter((d) => d.isDirectory());
for (const d of skillDirs) {
  const rel = `skills/${d.name}/SKILL.md`;
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) {
    errors.push(`Missing SKILL.md in skills/${d.name}`);
    continue;
  }
  const content = fs.readFileSync(full, 'utf8');
  const lines = content.split(/\r?\n/);
  if (lines.length > 150) {
    errors.push(`${rel} exceeds 150-line progressive-disclosure budget (${lines.length} lines)`);
  }
  const fm = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!fm) {
    errors.push(`${rel} missing YAML frontmatter`);
    continue;
  }
  const nameMatch = fm[1].match(/^name:\s*(.+)$/m);
  const descMatch = fm[1].match(/^description:\s*(.+)$/m);
  if (!nameMatch) errors.push(`${rel} missing frontmatter 'name'`);
  else {
    const nm = nameMatch[1].trim().replace(/^["']|["']$/g, '');
    if (nm !== d.name) errors.push(`${rel} frontmatter name "${nm}" != folder "${d.name}"`);
    if (!/^[a-z0-9-]+$/.test(nm) || nm.length > 64) {
      errors.push(`${rel} invalid agentskills.io name "${nm}"`);
    }
  }
  if (!descMatch) errors.push(`${rel} missing frontmatter 'description'`);
  else if (descMatch[1].trim().length > 1024) {
    errors.push(`${rel} description exceeds 1024 chars`);
  }

  // Verify relative markdown file references inside SKILL.md
  const linkRe = /`(\.\.\/[^`]+)`/g;
  let m;
  while ((m = linkRe.exec(content)) !== null) {
    const target = m[1];
    if (target.includes('*') || target.includes('<')) continue;
    const resolved = path.resolve(path.dirname(full), target);
    if (!fs.existsSync(resolved)) {
      errors.push(`${rel} references missing path: ${target}`);
    }
  }
}

// 3. Check 50-product knowledge base index
const kb = checkJson('references/industry-products/index.json');
if (kb) {
  let count = 0;
  for (const cat of kb.categories || []) {
    count += (cat.products || []).length;
    if (!fs.existsSync(path.join(ROOT, cat.file))) {
      errors.push(`KB index references missing file: ${cat.file}`);
    }
  }
  if (count !== kb.total_products) {
    errors.push(`KB total_products (${kb.total_products}) != counted products (${count})`);
  }
}

// 4. Check generated adapters exist
for (const a of [
  'adapters/cursor/shipcraft-core.mdc',
  'adapters/cursor/shipcraft-ui-anti-slop.mdc',
  'adapters/copilot/copilot-instructions.md',
  'adapters/copilot/security-and-api.instructions.md',
  'adapters/windsurf/shipcraft-core.md',
  'adapters/deepseek-glm/SYSTEM_PROMPT.md',
  'adapters/generic/README.md',
]) {
  if (!fs.existsSync(path.join(ROOT, a))) {
    errors.push(`Missing generated adapter: ${a} (run node scripts/build-adapters.mjs)`);
  }
}

// 5. Check V2 benchmark schemas
for (const b of [
  'benchmarks/skill-quality/scenarios.json',
  'benchmarks/product-quality/rubric.json',
  'benchmarks/model-compatibility/profiles.json',
]) {
  checkJson(b);
}

console.log(`ShipCraft Doctor Report`);
console.log(`  Skills checked:    ${skillDirs.length}`);
console.log(`  Manifests checked: ${manifests.length}`);
console.log(`  KB products:       ${kb ? kb.total_products : 0}`);
console.log(`  Errors:            ${errors.length}`);
console.log(`  Warnings:          ${warnings.length}`);

if (warnings.length) {
  console.log('\nWarnings:');
  for (const w of warnings) console.log(`  - ${w}`);
}
if (errors.length) {
  console.log('\nErrors:');
  for (const e of errors) console.log(`  - ${e}`);
  process.exit(1);
}
console.log('\nStatus: HEALTHY');
