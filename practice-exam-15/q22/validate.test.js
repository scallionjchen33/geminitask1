import test from 'node:test';
import assert from 'node:assert/strict';
import { validatePassword, validateEmail, validateMember } from './validate.js';

test('password reports every failed rule in the specified order', () => {
  assert.deepEqual(validatePassword('short'), [
    'TOO_SHORT',
    'MISSING_UPPERCASE',
    'MISSING_DIGIT',
  ]);
  assert.deepEqual(validatePassword('LongEnough1'), []);
});

test('email validation rejects trailing text and malformed domains', () => {
  assert.equal(validateEmail('ada@example.com'), true);
  assert.equal(validateEmail('ada@example.com '), false);
  assert.equal(validateEmail('ada@localhost'), false);
});

test('member validation reports the first error and accepts inclusive age limits', () => {
  assert.throws(() => validateMember({}), { message: 'INVALID_NAME' });
  assert.equal(validateMember({
    name: 'Ada',
    email: 'ada@example.com',
    password: 'StrongPass1',
    age: 13,
  }), true);
  assert.throws(() => validateMember({
    name: 'Ada',
    email: 'ada@example.com',
    password: 'StrongPass1',
    age: 121,
  }), { message: 'INVALID_AGE' });
});
