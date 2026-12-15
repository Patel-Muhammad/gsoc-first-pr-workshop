// CI check: every changed file in participants/ must be YOUR-NAME.json and be valid.
import { execFileSync } from 'node:child_process';
import { readFileSync, existsSync } from 'node:fs';

const base = process.argv[2] || 'origin/main';
const changed = execFileSync('git', ['diff', '--name-only', `${base}...HEAD`], { encoding: 'utf8' })
  .split('\n').filter(Boolean);

const problems = [];
for (const file of changed) {
  if (!file.startsWith('participants/')) continue;
  if (file.endsWith('README.md') || file.endsWith('_TEMPLATE.json')) continue;
  if (!/^participants\/[A-Za-z0-9_-]+\.json$/.test(file)) {
    problems.push(`${file}: use participants/YOUR-GITHUB-NAME.json`);
    continue;
  }
  if (!existsSync(file)) continue; // deleted
  try {
    const data = JSON.parse(readFileSync(file, 'utf8'));
    if (typeof data.name !== 'string' || !data.name.trim()) problems.push(`${file}: "name" is required`);
  } catch (err) {
    problems.push(`${file}: not valid JSON (${err.message})`);
  }
}
if (problems.length) {
  console.log(problems.join('\n'));
  process.exit(1);
}
console.log('Participant files look good.');
