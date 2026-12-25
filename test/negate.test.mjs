import { test } from 'node:test';
import assert from 'node:assert/strict';
import { negate } from '../lib/negate.mjs';
test('negate', () => assert.deepEqual([negate(3), negate(-3), negate(0)], [-3, 3, 0]));
