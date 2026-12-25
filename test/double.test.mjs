import { test } from 'node:test';
import assert from 'node:assert/strict';
import { double } from '../lib/double.mjs';
test('two is four', () => assert.equal(double(2), 4));
test('five is ten', () => assert.equal(double(5), 10));
