import { test, expect } from 'vitest';
import { validateMember } from './validate';
import { processMembers } from './process';
const ok = { memberId: 'GYM0042', name: 'Ann', age: 20, plan: 'Plus' };
test('validate', () => {
  expect(validateMember(ok)).toBe('Member approved.');
  expect(() => validateMember({ name: 'A', age: 10 })).toThrow("Incomplete member profile. Missing fields; 'memberId', 'plan'.");
  expect(() => validateMember({ ...ok, age: 15, memberId: 'bad' })).toThrow("Member age '15' below minimum.");
  expect(() => validateMember({ ...ok, memberId: 'GYM42' })).toThrow("Provided memberId 'GYM42' invalid format.");
  expect(() => validateMember({ ...ok, plan: 'Gold' })).toThrow("Plan 'Gold' not offered.");
});
test.only('process', () => {
  expect(processMembers([ok, { ...ok, plan: 'Gold' }, { name: 'B' }])).toStrictEqual([
    { memberId: 'GYM0042', approved: true, reason: 'Member approved.' },
    { memberId: 'GYM0042', approved: false, reason: "Plan 'Gold' not offered." },
    { memberId: null, approved: false, reason: "Incomplete member profile. Missing fields; 'age', 'memberId', 'plan'." },
  ]);
});
