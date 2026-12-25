import { test } from 'node:test';
import assert from 'node:assert/strict';
import { unique } from '../lib/lists.mjs';
test('once each', () => assert.deepEqual(unique([2, 1, 2]), [2, 1]));
