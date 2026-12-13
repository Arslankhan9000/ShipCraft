#!/usr/bin/env node
/**
 * Local search CLI over references/industry-products/index.json.
 * Usage:
 *   node scripts/search-kb.mjs --list
 *   node scripts/search-kb.mjs <keyword-or-product-or-category>
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const INDEX_PATH = path.join(ROOT, 'references/industry-products/index.json');

const data = JSON.parse(fs.readFileSync(INDEX_PATH, 'utf8'));
const args = process.argv.slice(2);

if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
  console.log('Usage: node scripts/search-kb.mjs [--list | <query>]');
  process.exit(0);
}

if (args.includes('--list')) {
  console.log(`ShipCraft Industry Knowledge Base (${data.total_products} products, verified ${data.last_verified}):\n`);
  for (const cat of data.categories) {
    console.log(`- [${cat.id}] ${cat.name} (${cat.products.length}): ${cat.products.join(', ')}`);
    console.log(`  File: ${cat.file}`);
  }
  process.exit(0);
}

const query = args.join(' ').toLowerCase();
const matches = data.categories.filter((cat) => {
  const hay = [cat.id, cat.name, ...cat.keywords, ...cat.products].join(' ').toLowerCase();
  return hay.includes(query);
});

if (matches.length === 0) {
  console.log(`No categories matched "${query}". Run \`node scripts/search-kb.mjs --list\` to see all 11 categories.`);
  process.exit(1);
}

console.log(`Matches for "${query}" (${matches.length} category file(s) — load only what you need):\n`);
for (const cat of matches) {
  console.log(`## ${cat.name} (${cat.id})`);
  console.log(`   Products: ${cat.products.join(', ')}`);
  console.log(`   File:     ${cat.file}\n`);
}
