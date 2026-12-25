import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mean } from '../lib/numbers.mjs';
test('mean', () => assert.equal(mean([1, 2, 3]), 2));
test('of nothing', () => assert.equal(mean([]), null));
