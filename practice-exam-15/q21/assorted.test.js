import test from 'node:test';
import assert from 'node:assert/strict';
import { initials, wordFrequency, topRated, rotateLeft } from './assorted.js';

test('initials ignores repeated spaces and normalizes case', () => {
  assert.equal(initials('  Ada   LOVELACE '), 'A.L');
  assert.equal(initials(''), '');
});

test('wordFrequency is case-insensitive and trims edge punctuation', () => {
  assert.deepEqual(wordFrequency('Hi, hi!  THERE.'), { hi: 2, there: 1 });
  assert.deepEqual(wordFrequency('  '), {});
});

test('topRated returns the first item in a tie', () => {
  assert.equal(topRated([{ title: 'A', rating: 5 }, { title: 'B', rating: 5 }]), 'A');
  assert.equal(topRated([]), undefined);
});

test('rotateLeft handles large rotations without mutating input', () => {
  const input = [1, 2, 3, 4];
  assert.deepEqual(rotateLeft(input, 6), [3, 4, 1, 2]);
  assert.deepEqual(input, [1, 2, 3, 4]);
  assert.deepEqual(rotateLeft([], 2), []);
});
