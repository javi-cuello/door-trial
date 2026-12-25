// Takes the oldest open request that carries the mark, and joins it to main's newest commit.
import { execFileSync } from 'node:child_process';
import { appendFileSync } from 'node:fs';
import { git, join } from './join.mjs';
const { GITHUB_REPOSITORY: R, MARK, GITHUB_OUTPUT } = process.env;
const out = (o) => { for (const [k, v] of Object.entries(o)) appendFileSync(GITHUB_OUTPUT, `${k}=${v}\n`); };
const open = JSON.parse(execFileSync('gh', ['api', '--paginate', '--slurp', `repos/${R}/pulls?state=open&base=main&sort=created&direction=asc&per_page=100`], { encoding: 'utf8', maxBuffer: 1e9 })).flat();
// a fork's request is never taken: its branch is not ours
const waiting = open.filter((p) => p.labels.some((l) => l.name === MARK) && p.head.repo?.full_name === R);
console.log(`waiting: ${waiting.map((p) => '#' + p.number).join(' ') || 'none'}`);
const MAIN = git('rev-parse', 'origin/main');
for (const p of waiting) {
  const HEAD = p.head.sha, N = p.number, AT = Math.floor(Date.now() / 1000);
  git('fetch', '-q', 'origin', HEAD);
  try { git('merge-base', '--is-ancestor', HEAD, MAIN); continue; } catch { /* not on main yet: ours to take */ }
  const { sha = '', conflict } = join({ MAIN, HEAD, AT, N });
  const files = sha && git('ls-files', 'test').split('\n').filter((f) => f.endsWith('.test.mjs')).sort();
  out({ n: N, main: MAIN, head: HEAD, at: AT, sha, conflict: JSON.stringify(conflict ?? []), files: JSON.stringify(files || []), request: JSON.stringify({ title: p.title, body: (p.body ?? '').slice(0, 4000) }) });
  console.log(`took #${N} at ${HEAD}: ${sha || 'conflict in ' + conflict}`);
  break;
}
