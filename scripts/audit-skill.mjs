#!/usr/bin/env node
/**
 * Mode D Deterministic AI Skill Auditor
 * Audits any SKILL.md file or skill repository directory and outputs an evidence-backed report.
 * Usage:
 *   node scripts/audit-skill.mjs <path-to-skill-or-repo> [--json]
 */
import fs from 'node:fs';
import path from 'node:path';

const VAGUE_PATTERNS = [
  /\bmake it (?:great|excellent|awesome|perfect|amazing)\b/i,
  /\bjust make sure it works\b/i,
  /\buse best practices\b(?!\s*\()/i,
];

const DUPLICATE_HIDDEN_DIRS = [
  '.claude/skills',
  '.cursor/skills',
  '.gemini/skills',
  '.github/skills',
  '.windsurf/skills',
];

function collectSkillFiles(targetPath) {
  const stat = fs.statSync(targetPath);
  if (stat.isFile()) return [targetPath];
  const found = [];
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (['.git', 'node_modules', 'dist', 'build', 'benchmarks'].includes(entry.name)) continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name === 'SKILL.md') found.push(full);
    }
  }
  walk(targetPath);
  return found.sort();
}

export function auditTarget(targetPath) {
  const abs = path.resolve(targetPath);
  if (!fs.existsSync(abs)) {
    throw new Error(`Target path does not exist: ${abs}`);
  }
  const isDir = fs.statSync(abs).isDirectory();
  const skillFiles = collectSkillFiles(abs);
  const findings = [];
  let maxLines = 0;

  if (skillFiles.length === 0) {
    findings.push({
      priority: 'P0',
      file: path.relative(process.cwd(), abs) || '.',
      issue: 'No SKILL.md files found (missing agentskills.io standard format).',
    });
  }

  for (const sf of skillFiles) {
    const rel = isDir ? path.relative(abs, sf) : path.basename(sf);
    const content = fs.readFileSync(sf, 'utf8');
    const lines = content.split(/\r?\n/);
    if (lines.length > maxLines) maxLines = lines.length;

    // 1. Frontmatter check
    const fm = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (!fm) {
      findings.push({ priority: 'P0', file: rel, issue: 'Missing YAML frontmatter (name/description required by agentskills.io).' });
    } else {
      if (!/^name:\s*\S+/m.test(fm[1])) {
        findings.push({ priority: 'P0', file: rel, issue: 'Missing required frontmatter field: name.' });
      }
      if (!/^description:\s*\S+/m.test(fm[1])) {
        findings.push({ priority: 'P0', file: rel, issue: 'Missing required frontmatter field: description.' });
      }
    }

    // 2. Progressive-disclosure budget
    if (lines.length > 150) {
      findings.push({
        priority: lines.length > 300 ? 'P1' : 'P2',
        file: rel,
        issue: `Exceeds 150-line progressive-disclosure budget (${lines.length} lines); extract details to references/.`,
      });
    }

    // 3. Negative trigger / scope boundary check
    if (!/(do not use|not for|when not to use|never\b)/i.test(content)) {
      findings.push({
        priority: 'P1',
        file: rel,
        issue: 'Missing explicit negative triggers / scope exclusions (causes over-triggering on unrelated tasks).',
      });
    }

    // 4. Exit / validation criteria check
    if (!/(exit criteria|validation|verify|acceptance criteria)/i.test(content)) {
      findings.push({
        priority: 'P1',
        file: rel,
        issue: 'Missing verifiable Validation / Exit Criteria section.',
      });
    }

    // 5. Vague fluff check (strip quoted/inline-code examples so meta-skills citing anti-patterns aren't false positives)
    const unquoted = content.replace(/"[^"\n]*"/g, '').replace(/`[^`\n]*`/g, '');
    for (const pat of VAGUE_PATTERNS) {
      const m = unquoted.match(pat);
      if (m) {
        findings.push({
          priority: 'P2',
          file: rel,
          issue: `Vague non-deterministic instruction detected: "${m[0]}". Replace with concrete criteria.`,
        });
      }
    }

    // 6. Broken relative backtick links
    const linkRe = /`(\.\.?\/[^`]+)`/g;
    let lm;
    while ((lm = linkRe.exec(content)) !== null) {
      const ref = lm[1];
      if (ref.includes('*') || ref.includes('<')) continue;
      const resolved = path.resolve(path.dirname(sf), ref);
      if (!fs.existsSync(resolved)) {
        findings.push({ priority: 'P1', file: rel, issue: `Broken relative reference: ${ref}` });
      }
    }
  }

  // 7. Duplicated hidden skill trees (for repo directories)
  let dupDirsFound = 0;
  if (isDir) {
    for (const d of DUPLICATE_HIDDEN_DIRS) {
      if (fs.existsSync(path.join(abs, d))) {
        dupDirsFound++;
        findings.push({
          priority: 'P2',
          file: d,
          issue: 'Duplicated hidden skill directory detected; prefer single canonical skills/ + thin manifests.',
        });
      }
    }
  }

  // Compute deterministic static score (100 minus weighted penalties, clamped 0..100)
  const weights = { P0: 25, P1: 10, P2: 4, P3: 1 };
  const penalty = findings.reduce((sum, f) => sum + (weights[f.priority] || 0), 0);
  const score = Math.max(0, 100 - penalty);

  return {
    target: abs,
    evidenceType: 'Measured (Static)',
    skillCount: skillFiles.length,
    maxLines,
    duplicatedHiddenDirs: dupDirsFound,
    staticScore: score,
    findings,
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname)) {
  const args = process.argv.slice(2);
  const jsonMode = args.includes('--json');
  const target = args.find((a) => !a.startsWith('-'));
  if (!target) {
    console.log('Usage: node scripts/audit-skill.mjs <path-to-skill-or-repo> [--json]');
    process.exit(1);
  }
  const report = auditTarget(target);
  if (jsonMode) {
    console.log(JSON.stringify(report, null, 2));
  } else {
    console.log(`ShipCraft Skill Audit Report (${report.evidenceType})`);
    console.log(`  Target:           ${report.target}`);
    console.log(`  Skills inspected: ${report.skillCount}`);
    console.log(`  Max SKILL lines:  ${report.maxLines} (budget <= 150)`);
    console.log(`  Static Score:     ${report.staticScore}/100`);
    console.log(`  Findings:         ${report.findings.length}`);
    for (const f of report.findings) {
      console.log(`    [${f.priority}] ${f.file}: ${f.issue}`);
    }
  }
}
