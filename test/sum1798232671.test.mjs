import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sum1798232671 } from '../lib/sum1798232671.mjs';
test('sum', () => assert.deepEqual([sum1798232671([1, 2]), sum1798232671([])], [3, 0]));
