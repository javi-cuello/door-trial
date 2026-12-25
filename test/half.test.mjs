import { test } from 'node:test';
import assert from 'node:assert/strict';
import { half } from '../lib/half.mjs';
test('half', () => assert.deepEqual([half(4), half(3)], [2, 1.5]));
