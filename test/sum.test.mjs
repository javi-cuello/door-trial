import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sum } from '../lib/numbers.mjs';
test('sum', () => assert.deepEqual([sum([1, 2]), sum([])], [3, 0]));
