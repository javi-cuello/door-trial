import { test } from 'node:test';
import assert from 'node:assert/strict';
import { last } from '../lib/last.mjs';
test('last', () => assert.deepEqual([last([7, 8]), last([])], [8, undefined]));
