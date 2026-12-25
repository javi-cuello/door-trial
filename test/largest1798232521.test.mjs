import { test } from 'node:test';
import assert from 'node:assert/strict';
import { largest1798232521 } from '../lib/largest1798232521.mjs';
test('largest', () => assert.equal(largest1798232521([3, 9, 4]), 9));
test('of nothing', () => assert.equal(largest1798232521([]), null));
