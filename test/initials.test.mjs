import { test } from 'node:test';
import assert from 'node:assert/strict';
import { initials } from '../lib/words.mjs';
test('first letters', () => assert.equal(initials('ada lovelace'), 'AL'));
test('no words', () => assert.equal(initials(' '), ''));
