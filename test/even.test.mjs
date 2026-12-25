import { test } from 'node:test';
import assert from 'node:assert/strict';
import { even } from '../lib/even.mjs';
test('even', () => assert.deepEqual([even(2), even(-3), even(0)], [true, false, true]));
