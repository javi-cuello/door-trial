// Runs one part of the suite. The piece's code runs as the user `piece`, with an empty environment: it cannot read this
// process, write the job's outputs or reach the cache's token. A file that ran no test, or skipped one, is red.
import { execFileSync, spawnSync } from 'node:child_process';
import { appendFileSync, readdirSync } from 'node:fs';
const [part, of] = process.argv.slice(2).map(Number), sh = (...a) => execFileSync('sudo', a, { stdio: 'inherit' });
// no -m: the machine's model home folder is huge, and copying it took 25 to 48 seconds
sh('useradd', '-M', '-d', '/home/piece', 'piece');
sh('install', '-d', '-o', 'piece', '/home/piece');
sh('cp', '-r', 'r', '/home/piece/tree');
sh('chown', '-R', 'piece', '/home/piece/tree');
const all = readdirSync('r/test').filter((f) => f.endsWith('.test.mjs')).map((f) => `test/${f}`).sort();
const mine = all.filter((_, i) => i % of === part - 1);
const run = (file) => {
  const t = Date.now();
  const r = spawnSync('sudo', ['-u', 'piece', 'env', '-i', '-C', '/home/piece/tree', 'PATH=/usr/local/bin:/usr/bin:/bin', 'HOME=/home/piece', 'timeout', '-k', '2', '90', 'node', '--test-reporter=tap', file], { encoding: 'utf8', maxBuffer: 1e8 });
  const text = r.stdout + r.stderr, count = (k) => Number([...text.matchAll(new RegExp(`^# ${k} (\\d+)$`, 'gm'))].pop()?.[1] ?? 0);
  const tests = count('tests'), pass = count('pass');
  let lines = [];
  if (r.status === 124) lines = ['stopped after 90 seconds'];
  else if (r.status !== 0) lines = text.split('\n').filter((l, i, all) => /\|-$/.test(all[i - 1]) || /^\s*(not ok|location:|error:|expected:|actual:|\w*Error\b)/.test(l)).map((l) => l.trim());
  else if (!tests) lines = ['no test ran in this file'];
  else if (pass !== tests) lines = [`${tests - pass} of ${tests} tests were skipped or left to do`];
  if (r.status !== 0 && !lines.length) lines = [`ended with ${r.status}`, ...text.trim().split('\n').slice(-5)];
  return { file, tests, ms: Date.now() - t, lines: lines.slice(0, 12).map((l) => l.slice(0, 400)), text };
};
const files = mine.map((f) => { const a = run(f); if (!a.lines.length) return a; console.log(a.text); const b = run(f); return b.lines.length ? b : { ...b, flaked: a.lines }; });
spawnSync('sudo', ['pkill', '-KILL', '-u', 'piece']);
for (const f of files) { console.log(`${f.lines.length ? 'RED ' : 'ok  '} ${f.file} ${f.tests} tests ${f.ms} ms`); delete f.text; }
appendFileSync(process.env.GITHUB_OUTPUT, `p${part}=${JSON.stringify(files)}\n`);
process.exit(files.some((f) => f.lines.length) ? 1 : 0);
