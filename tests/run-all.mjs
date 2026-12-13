#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

execFileSync(
  'node',
  [
    '--test',
    path.join(ROOT, 'tests/compatibility/compatibility.test.mjs'),
    path.join(ROOT, 'tests/workflow-validation/workflows.test.mjs'),
    path.join(ROOT, 'tests/instruction-quality/quality.test.mjs'),
  ],
  { stdio: 'inherit' }
);
