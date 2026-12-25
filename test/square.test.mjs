import { test } from 'node:test';
import assert from 'node:assert/strict';
import { square } from '../lib/square.mjs';
test('square', () => assert.equal(square(3), 9));
