// The reader: Claude Code over the piece as text. Nothing of the piece is loaded as settings: it starts in a folder of its
// own, in restricted mode, and the piece's own instruction files, settings and links are taken out of the copy.
import { execFileSync, spawnSync } from 'node:child_process';
import { appendFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { git } from './join.mjs';
const { MAIN, SHA, MODEL, REQUEST, GITHUB_OUTPUT } = process.env, brief = readFileSync('door/brief.md', 'utf8');
mkdirSync('read');
// --text, no textconv: a piece's .gitattributes cannot hide a file from the diff
writeFileSync('read/piece.diff', git('diff', '--text', '--no-ext-diff', '--no-textconv', MAIN, SHA));
writeFileSync('read/request.json', REQUEST);
execFileSync('cp', ['-r', 'r', 'read/piece']);
execFileSync('find', ['read/piece', '(', '-type', 'l', '-o', '-name', '.git', '-o', '-name', '.claude', '-o', '-name', '.mcp.json', '-o', '-iname', 'CLAUDE*.md', '-o', '-iname', 'AGENTS.md', ')', '-prune', '-exec', 'rm', '-rf', '{}', '+']);
const text = { type: 'string', minLength: 1 };
const schema = { type: 'object', additionalProperties: false, required: ['verdict', 'faults'], properties: { verdict: { enum: ['pass', 'return'] }, faults: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['file', 'line', 'input', 'got', 'expected', 'why'], properties: { file: text, line: { type: 'integer' }, input: text, got: text, expected: text, why: text } } } } };
const r = spawnSync('claude', ['-p', brief, '--model', MODEL, '--restricted', '--strict-mcp-config', '--tools', 'Read,Grep,Glob', '--allowedTools', 'Read,Grep,Glob', '--no-session-persistence', '--output-format', 'json', '--json-schema', JSON.stringify(schema)], { cwd: 'read', encoding: 'utf8', timeout: 200e3, maxBuffer: 1e8, env: { ...process.env, DISABLE_AUTOUPDATER: '1' } });
let a = {}; try { a = JSON.parse(r.stdout); } catch { /* said below */ }
const v = a.structured_output;
console.log(`exit ${r.status}, ${a.subtype}, ${Math.round(a.duration_ms / 1000)} s, ${a.num_turns} turns, refused tools ${a.permission_denials?.length}`);
if (r.status || a.is_error || !v) { console.log(`NOT READ: ${String(a.result ?? r.stderr).slice(0, 300)}`); process.exit(1); }
console.log(JSON.stringify(v, null, 1));
appendFileSync(GITHUB_OUTPUT, `verdict=${JSON.stringify(v)}\n`);
