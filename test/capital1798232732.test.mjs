import { test } from 'node:test';
import assert from 'node:assert/strict';
import { capital1798232732 } from '../lib/capital1798232732.mjs';
test('capital', () => assert.deepEqual([capital1798232732('ada'), capital1798232732('')], ['Ada', '']));
