import { test } from 'node:test';
import assert from 'node:assert/strict';
import { clamp } from '../lib/numbers.mjs';
test('inside', () => assert.equal(clamp(5, 1, 9), 5));
test('outside', () => assert.deepEqual([clamp(0, 1, 9), clamp(10, 1, 9)], [1, 9]));
