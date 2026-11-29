#!/usr/bin/env node
// SPEC-HERO §4: list every number, date and URL the home opener's policy record added to src/data
// beside its value in the checked research, and fail (exit 1) on any difference.
//   node scripts/compare-hero-policy.mjs          a table
//   node scripts/compare-hero-policy.mjs --json   the rows
// The comparison itself is src/lib/hero-policy-compare.ts (src/lib/__tests__/hero-policy.test.ts runs it too).
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

process.removeAllListeners('warning');
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const { compareHeroPolicy } = await import(pathToFileURL(resolve(root, 'src/lib/hero-policy-compare.ts')).href);
const rows = compareHeroPolicy();
if (process.argv.includes('--json')) console.log(JSON.stringify(rows, null, 2));
else {
  const cut = (s, n) => (s.length > n ? `${s.slice(0, n - 1)}…` : s).padEnd(n);
  for (const r of rows) console.log(`${r.ok ? '✔' : '✖'} ${cut(r.where, 58)} ${cut(r.value, 34)} ${r.seen}`);
}
const bad = rows.filter((r) => !r.ok);
console.log(bad.length ? `✖ compare-hero-policy: ${bad.length} of ${rows.length} value(s) differ from the research` : `✔ compare-hero-policy: all ${rows.length} numbers, dates and URLs match the research`);
process.exit(bad.length ? 1 : 0);
