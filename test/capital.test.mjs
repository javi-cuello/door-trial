import { test } from 'node:test';
import assert from 'node:assert/strict';
import { capital } from '../lib/words.mjs';
test('capital', () => assert.deepEqual([capital('ada'), capital('')], ['Ada', '']));
