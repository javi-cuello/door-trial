import { test } from 'node:test';
import assert from 'node:assert/strict';
import { first } from '../lib/first.mjs';
test('first', () => assert.deepEqual([first([7, 8]), first([])], [7, undefined]));
