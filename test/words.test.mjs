import { test } from 'node:test';
import assert from 'node:assert/strict';
import { words } from '../lib/words.mjs';
test('joins with one space', () => assert.equal(words(['a', ' b ']), 'a b'));
test('an empty part leaves no space', () => assert.equal(words(['a', '', 'b']), 'a b'));
