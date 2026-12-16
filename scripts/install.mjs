#!/usr/bin/env node
/**
 * Safe zero-dependency installer for ShipCraft into any project or globally (~/.agents).
 * Usage:
 *   node scripts/install.mjs --global [--dry-run] [--force]
 *   node scripts/install.mjs --target <codex|claude|gemini|cursor|copilot|windsurf|kimi|deepseek|generic|all> --dest <dir> [--dry-run] [--force]
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const VALID_TARGETS = ['codex', 'claude', 'gemini', 'cursor', 'copilot', 'windsurf', 'kimi', 'deepseek', 'generic', 'all'];

function parseArgs(argv) {
  const opts = { target: 'generic', dest: '', global: false, dryRun: false, force: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--target' && argv[i + 1]) opts.target = argv[++i];
    else if (a === '--dest' && argv[i + 1]) opts.dest = argv[++i];
    else if (a === '--global' || a === '-g') opts.global = true;
    else if (a === '--dry-run') opts.dryRun = true;
    else if (a === '--force') opts.force = true;
    else if (a === '--help' || a === '-h') opts.help = true;
  }
  return opts;
}

function rewriteInstalledPaths(content, prefix) {
  return content
    .replace(/`(skills|core|references|templates|workflows)\//g, `\`${prefix}$1/`)
    .replace(/node scripts\/(search-kb|check-craft|extract-keyframes)\.mjs/g, `node ${prefix}scripts/$1.mjs`);
}

function copySafe(src, dst, { dryRun, force, rewritePrefix = '' }, actions) {
  if (!fs.existsSync(src)) {
    throw new Error(`Missing source path: ${src}`);
  }
  if (fs.existsSync(dst) && !force) {
    actions.push(`SKIP (exists, use --force): ${dst}`);
    return;
  }
  actions.push(`${dryRun ? '[DRY-RUN] ' : ''}COPY ${path.relative(ROOT, src)} -> ${dst}`);
  if (!dryRun) {
    fs.mkdirSync(path.dirname(dst), { recursive: true });
    if (rewritePrefix && fs.statSync(src).isFile()) {
      const raw = fs.readFileSync(src, 'utf8');
      fs.writeFileSync(dst, rewriteInstalledPaths(raw, rewritePrefix), 'utf8');
    } else {
      fs.cpSync(src, dst, { recursive: true, force });
    }
  }
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help || (!opts.dest && !opts.global)) {
    console.log(
      `Usage:\n` +
      `  node scripts/install.mjs --global [--dry-run] [--force]\n` +
      `  node scripts/install.mjs --target <${VALID_TARGETS.join('|')}> --dest <project-dir> [--dry-run] [--force]`
    );
    process.exit(opts.help ? 0 : 1);
  }
  if (!VALID_TARGETS.includes(opts.target)) {
    console.error(`Invalid target "${opts.target}". Valid: ${VALID_TARGETS.join(', ')}`);
    process.exit(1);
  }

  const actions = [];

  if (opts.global) {
    const globalBase = path.join(os.homedir(), '.agents');
    for (const dir of ['core', 'skills', 'references', 'templates', 'workflows']) {
      copySafe(path.join(ROOT, dir), path.join(globalBase, dir), opts, actions);
    }
    for (const s of ['scripts/search-kb.mjs', 'scripts/check-craft.mjs', 'scripts/extract-keyframes.mjs']) {
      copySafe(path.join(ROOT, s), path.join(globalBase, s), opts, actions);
    }
    copySafe(
      path.join(ROOT, 'AGENTS.md'),
      path.join(globalBase, 'SHIPCRAFT_AGENTS.md'),
      { ...opts, rewritePrefix: '~/.agents/' },
      actions
    );
    for (const line of actions) console.log(line);
    console.log(`\nShipCraft global installation ${opts.dryRun ? '(dry-run) ' : ''}complete at ${globalBase}`);
    return;
  }

  const dest = path.resolve(opts.dest);
  if (dest === ROOT) {
    console.error('Refusing to install ShipCraft into its own source repository root.');
    process.exit(1);
  }

  const targets = opts.target === 'all'
    ? ['codex', 'claude', 'gemini', 'cursor', 'copilot', 'windsurf', 'kimi', 'deepseek']
    : [opts.target];

  const sharedBase = path.join(dest, '.agents');
  for (const dir of ['core', 'skills', 'references', 'templates', 'workflows']) {
    copySafe(path.join(ROOT, dir), path.join(sharedBase, dir), opts, actions);
  }
  for (const s of ['scripts/search-kb.mjs', 'scripts/check-craft.mjs', 'scripts/extract-keyframes.mjs']) {
    copySafe(path.join(ROOT, s), path.join(sharedBase, s), opts, actions);
  }

  const rwOpts = { ...opts, rewritePrefix: '.agents/' };
  copySafe(path.join(ROOT, 'AGENTS.md'), path.join(dest, 'AGENTS.md'), rwOpts, actions);

  for (const t of targets) {
    if (t === 'claude') {
      copySafe(path.join(ROOT, 'CLAUDE.md'), path.join(dest, 'CLAUDE.md'), rwOpts, actions);
    } else if (t === 'gemini') {
      copySafe(path.join(ROOT, 'GEMINI.md'), path.join(dest, 'GEMINI.md'), rwOpts, actions);
    } else if (t === 'cursor') {
      copySafe(
        path.join(ROOT, 'adapters/cursor/shipcraft-core.mdc'),
        path.join(dest, '.cursor/rules/shipcraft-core.mdc'),
        rwOpts,
        actions
      );
      copySafe(
        path.join(ROOT, 'adapters/cursor/shipcraft-ui-anti-slop.mdc'),
        path.join(dest, '.cursor/rules/shipcraft-ui-anti-slop.mdc'),
        rwOpts,
        actions
      );
    } else if (t === 'copilot') {
      copySafe(
        path.join(ROOT, 'adapters/copilot/copilot-instructions.md'),
        path.join(dest, '.github/copilot-instructions.md'),
        rwOpts,
        actions
      );
      copySafe(
        path.join(ROOT, 'adapters/copilot/security-and-api.instructions.md'),
        path.join(dest, '.github/instructions/security-and-api.instructions.md'),
        rwOpts,
        actions
      );
    } else if (t === 'windsurf') {
      copySafe(
        path.join(ROOT, 'adapters/windsurf/shipcraft-core.md'),
        path.join(dest, '.windsurf/rules/shipcraft-core.md'),
        rwOpts,
        actions
      );
    } else if (t === 'deepseek') {
      copySafe(
        path.join(ROOT, 'adapters/deepseek-glm/SYSTEM_PROMPT.md'),
        path.join(dest, '.deepcode/SYSTEM_PROMPT.md'),
        rwOpts,
        actions
      );
    }
  }

  for (const line of actions) console.log(line);
  console.log(`\nShipCraft installation ${opts.dryRun ? '(dry-run) ' : ''}complete for target(s): ${targets.join(', ')}`);
}

main();
