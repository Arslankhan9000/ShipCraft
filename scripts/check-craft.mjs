#!/usr/bin/env node
/**
 * ShipCraft Deterministic Craft, Code, Anti-AI & Security Checker
 * Zero dependencies for static analysis; optional Playwright DOM/overflow check with --url.
 *
 * Usage:
 *   node scripts/check-craft.mjs <target-dir-or-file> [--json] [--url http://localhost:3000]
 */
import fs from 'node:fs';
import path from 'node:path';

const CODE_EXTS = new Set(['.ts', '.tsx', '.js', '.jsx', '.mjs', '.cjs', '.vue', '.svelte', '.css', '.scss', '.kt', '.kts', '.swift', '.dart', '.py', '.go', '.rs']);
const UI_EXTS = new Set(['.tsx', '.jsx', '.vue', '.svelte', '.css', '.scss', '.kt', '.swift', '.dart']);
const SKIP_DIRS = new Set(['.git', 'node_modules', 'dist', 'build', '.gradle', '.idea', '.kotlin', '.next', 'DerivedData', 'Pods', '.agents', '.venv', '__pycache__']);

const RULES = [
  { id: 'SEC-SECRET', priority: 'P0', scope: 'code', re: /(?:JWT_SECRET|API_KEY|SECRET_KEY|PRIVATE_KEY)\s*=\s*['"][^'"]{8,}['"]/, msg: 'Hardcoded secret literal detected; load from environment/Keychain/Keystore.' },
  { id: 'SEC-SQLI', priority: 'P0', scope: 'code', re: /`[^`]*\b(?:SELECT|INSERT|UPDATE|DELETE)\b[^`]*\$\{/, msg: 'Unparameterized SQL template string interpolation (SQL injection risk).' },
  { id: 'SEC-XSS', priority: 'P0', scope: 'code', re: /\b(?:dangerouslySetInnerHTML|innerHTML\s*=|\beval\s*\()/, msg: 'Unsafe DOM/eval sink detected (XSS / code-injection risk).' },
  { id: 'UI-TRANSITION-ALL', priority: 'P1', scope: 'ui', re: /transition\s*:\s*all\b/i, msg: 'Banned Craft Floor pattern: `transition: all`. Animate specific compositor properties only.' },
  { id: 'UI-OVERFLOW-HIDDEN', priority: 'P2', scope: 'ui', re: /overflow-x\s*:\s*hidden\b/i, msg: 'Prefer `overflow-x: clip` over `overflow-x: hidden` to avoid breaking sticky elements.' },
  { id: 'UI-STUB-TODO', priority: 'P1', scope: 'ui', re: /onClick\s*=\s*\{\s*\(\)\s*=>\s*console\.log\(/, msg: 'Dead AI stub handler (`onClick={() => console.log(...)}`) left in UI.' },
  { id: 'COPY-AI-CLICHE', priority: 'P2', scope: 'ui', re: /\b(?:unlock your potential|supercharge your workflow|elevate your experience|harness the power of|game-changing)\b/i, msg: 'Banned AI marketing cliché detected; rewrite in plain human language.' },
];

function collectFiles(target) {
  const stat = fs.statSync(target);
  if (stat.isFile()) return [target];
  const out = [];
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (SKIP_DIRS.has(entry.name)) continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (CODE_EXTS.has(path.extname(entry.name))) out.push(full);
    }
  }
  walk(target);
  return out.sort();
}

export function scanCraft(targetPath) {
  const abs = path.resolve(targetPath);
  if (!fs.existsSync(abs)) throw new Error(`Target does not exist: ${abs}`);
  const isDir = fs.statSync(abs).isDirectory();
  const files = collectFiles(abs);
  const findings = [];

  for (const fp of files) {
    const rel = isDir ? path.relative(abs, fp) : path.basename(fp);
    const ext = path.extname(fp);
    const isUi = UI_EXTS.has(ext);
    const content = fs.readFileSync(fp, 'utf8');
    const lines = content.split(/\r?\n/);

    // Human-grade file size check
    if (lines.length > 350) {
      findings.push({
        id: 'CODE-LONG-FILE',
        priority: 'P2',
        file: rel,
        line: 1,
        message: `File has ${lines.length} lines (human-grade target <= 300); consider splitting along cohesive boundaries.`,
      });
    }

    // Catch-all utils/helpers dumping ground check
    if (/(?:^|\/)(?:utils|helpers|misc)\.[a-z]+$/i.test(rel) && lines.length > 200) {
      findings.push({
        id: 'DIR-DUMPING-GROUND',
        priority: 'P2',
        file: rel,
        line: 1,
        message: `Catch-all file (${lines.length} lines); group helpers by feature/domain instead.`,
      });
    }

    lines.forEach((lineText, idx) => {
      for (const rule of RULES) {
        if (rule.scope === 'ui' && !isUi) continue;
        if (rule.re.test(lineText)) {
          findings.push({
            id: rule.id,
            priority: rule.priority,
            file: rel,
            line: idx + 1,
            message: rule.msg,
          });
        }
      }
    });
  }

  const counts = { P0: 0, P1: 0, P2: 0, P3: 0 };
  for (const f of findings) counts[f.priority] = (counts[f.priority] || 0) + 1;

  return {
    target: abs,
    evidenceType: 'Measured (Static)',
    filesScanned: files.length,
    counts,
    findings,
  };
}

async function checkLiveUrl(url) {
  try {
    const pw = await import('playwright');
    const browser = await pw.chromium.launch();
    const results = [];
    for (const vp of [{ name: 'desktop', width: 1280, height: 800 }, { name: 'mobile', width: 390, height: 844 }]) {
      const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height } });
      const consoleErrors = [];
      page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });
      await page.goto(url, { waitUntil: 'networkidle', timeout: 15000 });
      const metrics = await page.evaluate(() => ({
        horizontalOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
        missingImgAlt: Array.from(document.querySelectorAll('img')).filter((i) => !i.hasAttribute('alt')).length,
      }));
      results.push({ viewport: vp.name, ...metrics, consoleErrors: consoleErrors.length });
      await page.close();
    }
    await browser.close();
    return { status: 'Executed (Playwright)', results };
  } catch (err) {
    return { status: 'Skipped — Playwright unavailable in environment', reason: err.message.split('\n')[0] };
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname)) {
  const args = process.argv.slice(2);
  const jsonMode = args.includes('--json');
  const urlIdx = args.indexOf('--url');
  const url = urlIdx !== -1 ? args[urlIdx + 1] : null;
  const target = args.find((a, i) => !a.startsWith('-') && (urlIdx === -1 || i !== urlIdx + 1));
  if (!target) {
    console.log('Usage: node scripts/check-craft.mjs <target-dir-or-file> [--json] [--url http://localhost:3000]');
    process.exit(1);
  }
  const report = scanCraft(target);
  if (url) report.liveBrowserCheck = await checkLiveUrl(url);

  if (jsonMode) {
    console.log(JSON.stringify(report, null, 2));
  } else {
    console.log(`ShipCraft Craft & Security Check (${report.evidenceType})`);
    console.log(`  Target:        ${report.target}`);
    console.log(`  Files scanned: ${report.filesScanned}`);
    console.log(`  Findings:      P0=${report.counts.P0} P1=${report.counts.P1} P2=${report.counts.P2}`);
    for (const f of report.findings.slice(0, 30)) {
      console.log(`    [${f.priority}] ${f.id} ${f.file}:${f.line} — ${f.message}`);
    }
    if (report.findings.length > 30) {
      console.log(`    ... and ${report.findings.length - 30} more finding(s) (use --json for full list).`);
    }
    if (report.liveBrowserCheck) {
      console.log(`  Live Browser:  ${report.liveBrowserCheck.status}`);
    }
  }
}
