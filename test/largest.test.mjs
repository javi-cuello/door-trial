import { test } from 'node:test';
import assert from 'node:assert/strict';
import { largest } from '../lib/largest.mjs';
test('largest', () => assert.equal(largest([3, 9, 4]), 9));
test('of nothing', () => assert.equal(largest([]), null));
