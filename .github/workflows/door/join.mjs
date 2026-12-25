// Joins a piece to main. The same three facts give the same commit hash on every machine, so what `part` proved is, to the
// byte, what `close` pushes; nothing is handed from one job to another but the hash.
import { execFileSync } from 'node:child_process';
export const git = (...a) => execFileSync('git', ['-C', 'r', '-c', 'core.hooksPath=/dev/null', ...a], { encoding: 'utf8', maxBuffer: 1e9, stdio: ['ignore', 'pipe', 'pipe'] }).trim();
export function join({ MAIN, HEAD, AT, N }) {
  for (const who of ['AUTHOR', 'COMMITTER']) Object.assign(process.env, { [`GIT_${who}_NAME`]: 'door', [`GIT_${who}_EMAIL`]: 'door@localhost', [`GIT_${who}_DATE`]: `${AT} +0000` });
  git('fetch', '-q', 'origin', MAIN, HEAD);
  git('checkout', '-q', '--detach', MAIN);
  try { git('merge', '-q', '--no-ff', '-m', `Request #${N} through the door`, HEAD); } catch (e) {
    const files = git('diff', '--name-only', '--diff-filter=U');
    if (!files) throw e;
    return { conflict: files.split('\n') };
  }
  return { sha: git('rev-parse', 'HEAD') };
}
if (process.argv[1].endsWith('join.mjs')) {
  const { sha } = join(process.env);
  if (sha !== process.env.SHA) { console.log(`joined to ${sha}, asked for ${process.env.SHA}`); process.exit(1); }
}
