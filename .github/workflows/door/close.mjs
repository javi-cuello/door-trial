// The last word on a piece: back to its request with the failing lines, or onto main. Runs nothing of the piece.
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { git, join } from './join.mjs';
const { GITHUB_REPOSITORY: R, GITHUB_SERVER_URL: S, GITHUB_RUN_ID: RUN, N, HEAD, SHA, MARK, WAKE, KEY, PARTS } = process.env;
delete process.env.KEY;
const gh = (...a) => execFileSync('gh', a, { encoding: 'utf8', maxBuffer: 1e9 }), api = (...a) => JSON.parse(gh('api', ...a) || 'null');
const parse = (s, or) => { try { return JSON.parse(s); } catch { return or; } };
const plain = (s) => String(s).replaceAll('`', "'").slice(0, 400);   // inside a fence: names nobody, renders nothing
const say = (body) => api(`repos/${R}/issues/${N}/comments`, '-f', `body=${body}\n\n[The door's run](${S}/${R}/actions/runs/${RUN}), on ${HEAD.slice(0, 9)}`);
const back = (why, lines) => {
  say(`**Not merged: ${why}.** Mend it, push, and put the label \`${MARK}\` back.\n\n\`\`\`text\n${lines.map(plain).join('\n')}\n\`\`\``);
  gh('api', '-X', 'DELETE', `repos/${R}/issues/${N}/labels/${MARK}`);
  console.log(`BACK #${N}: ${why}\n${lines.join('\n')}`);
};
const READ_BACK = 'door/reader';   // a commit status: a session's token can rewrite a comment of the door's, and cannot write a status

function judge() {
  const now = api(`repos/${R}/pulls/${N}`);
  if (now.state !== 'open' || !now.labels.some((l) => l.name === MARK)) return console.log(`DROPPED #${N}: closed, or its mark was taken off`);
  if (now.head.sha !== HEAD) return console.log(`AGAIN #${N}: ${now.head.sha} was pushed while ${HEAD} was being proven`);
  const conflict = parse(process.env.CONFLICT, []);
  if (conflict.length) return back('it conflicts with main', conflict.map((f) => `conflict in ${f}`));
  // every part, every file: a part that never spoke is as red as one that failed
  const want = parse(process.env.FILES, []), ran = [], red = [];
  for (const p of ['P1', 'P2', 'P3']) {
    const files = parse(process.env[p], null);
    if (!files) { red.push(`part ${p.slice(1)} did not finish`); continue; }
    for (const f of files) { ran.push(f.file); if (f.lines.length) red.push(f.file, ...f.lines.map((l) => `  ${l}`)); }
  }
  if (!red.length) red.push(...want.filter((f) => !ran.includes(f)).map((f) => `${f} was not run`));
  if (!red.length && (PARTS !== 'success' || !want.length)) red.push(`the parts ended "${PARTS}" with ${want.length} files`);
  const v = parse(process.env.VERDICT, null), faults = v?.verdict === 'return' ? v.faults : [];
  const told = faults.flatMap((f) => [`${f.file}:${f.line}  ${f.why}`, `  input ${f.input}`, `  gives ${f.got}, should give ${f.expected}`]);
  if (red.length) return back('its suite is red', [...red, ...(told.length ? ['', 'the reader, beside it:', ...told] : [])]);
  const commits = () => { git('fetch', '-q', 'origin', HEAD); return git('rev-list', `${process.env.MAIN}..${HEAD}`).split('\n'); };
  if (faults.length && !commits().some((c) => api(`repos/${R}/commits/${c}/statuses`).some((x) => x.context === READ_BACK))) {
    api(`repos/${R}/statuses/${HEAD}`, '-f', 'state=failure', '-f', `context=${READ_BACK}`, '-f', 'description=returned once by the reader');
    return back('the reader found a fault', told);
  }
  const made = join(process.env);
  if (made.sha !== SHA) throw new Error(`joined to ${made.sha}, proven was ${SHA}`);
  // GitHub's own list of its host keys, over TLS; the door's key stays in an agent's memory
  writeFileSync('hosts', gh('api', 'meta', '--jq', '.ssh_keys[]|"github.com "+.'));
  execFileSync('bash', ['-c', 'eval "$(ssh-agent)" >/dev/null; ssh-add -q -; GIT_SSH_COMMAND="ssh -o UserKnownHostsFile=$PWD/hosts" git -C r push -q "git@github.com:$GITHUB_REPOSITORY.git" "$SHA:refs/heads/main"; x=$?; ssh-agent -k >/dev/null; exit $x'], { input: KEY.trim() + '\n', stdio: ['pipe', 'inherit', 'inherit'] });
  console.log(`MERGED #${N} as ${SHA}, ${v ? 'read' : 'not read'}`);
  if (!v) { api(`repos/${R}/issues/${N}/labels`, '-f', 'labels[]=not read'); say('**Merged, not read.** Its suite passed; the reader gave no answer.'); }
  if (faults.length) say(`**Merged with the reader's second word against it**, for a report:\n\n\`\`\`text\n${told.map(plain).join('\n')}\n\`\`\``);
  return true;
}
const merged = judge();
const left = api('--paginate', `repos/${R}/pulls?state=open&base=main&per_page=100`).filter((p) => p.labels.some((l) => l.name === MARK) && !(merged && p.number === Number(N)));
if (left.length) { gh('workflow', 'run', WAKE, '-R', R, '--ref', 'main'); console.log(`woke the door for ${left.map((p) => '#' + p.number).join(' ')}`); }
