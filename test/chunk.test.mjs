import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chunk } from '../lib/lists.mjs';
test('a shorter last piece', () => assert.deepEqual(chunk([1, 2, 3], 2), [[1, 2], [3]]));
