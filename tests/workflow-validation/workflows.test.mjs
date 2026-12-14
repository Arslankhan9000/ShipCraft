import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '../..');

test('all 13 end-to-end workflows exist and are non-empty', () => {
  const expected = [
    'new-product.md',
    'research-idea.md',
    'improve-existing-product.md',
    'build-web-app.md',
    'build-mobile-app.md',
    'build-backend.md',
    'audit-existing-project.md',
    'redesign-product.md',
    'optimize-performance.md',
    'secure-product.md',
    'modernize-legacy.md',
    'audit-skill.md',
    'improve-skill.md',
  ];
  for (const wf of expected) {
    const p = path.join(ROOT, 'workflows', wf);
    assert.ok(fs.existsSync(p), `Missing workflow: ${wf}`);
    const txt = fs.readFileSync(p, 'utf8');
    assert.ok(txt.length > 300, `Workflow too short: ${wf}`);
  }
});

test('new-product workflow enforces all 11 phases and Hard Gates 1-3', () => {
  const txt = fs.readFileSync(path.join(ROOT, 'workflows/new-product.md'), 'utf8');
  for (let i = 1; i <= 11; i++) {
    assert.match(txt, new RegExp(`Phase ${i}\\b`), `Missing Phase ${i} in new-product.md`);
  }
  assert.match(txt, /HARD GATE 1/);
  assert.match(txt, /HARD GATE 2/);
  assert.match(txt, /HARD GATE 3/);
});

test('50-product knowledge base covers all 11 categories and valid files', () => {
  const kb = JSON.parse(
    fs.readFileSync(path.join(ROOT, 'references/industry-products/index.json'), 'utf8')
  );
  assert.equal(kb.categories.length, 11);
  assert.equal(kb.total_products, 50);
  let total = 0;
  for (const cat of kb.categories) {
    total += cat.products.length;
    const fp = path.join(ROOT, cat.file);
    assert.ok(fs.existsSync(fp), `Missing KB category file: ${cat.file}`);
    const body = fs.readFileSync(fp, 'utf8');
    for (const prod of cat.products) {
      assert.ok(body.includes(prod), `${cat.file} must document ${prod}`);
    }
  }
  assert.equal(total, 50);
});
