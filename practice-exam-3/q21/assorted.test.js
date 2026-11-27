import { describe, test, expect } from 'vitest';
import { groupBy, countWords, flatten, sumBy } from './assorted.js';
describe('q21', () => {
  test('groupBy', () => {
    expect(groupBy([1, 2, 3, 4], (n) => (n % 2 === 0 ? 'even' : 'odd'))).toStrictEqual({ odd: [1, 3], even: [2, 4] });
    expect(groupBy([], (n) => n)).toStrictEqual({});
  });
  test('countWords', () => {
    expect(countWords('The cat and the  Hat')).toStrictEqual({ the: 2, cat: 1, and: 1, hat: 1 });
    expect(countWords('   ')).toStrictEqual({});
  });
  test('flatten', () => {
    expect(flatten([1, [2, [3]], 4])).toStrictEqual([1, 2, [3], 4]);
    expect(flatten([])).toStrictEqual([]);
  });
  test('sumBy', () => {
    expect(sumBy([{ mark: 50 }, { mark: 70 }], 'mark')).toBe(120);
    expect(sumBy([], 'mark')).toBe(0);
  });
});
