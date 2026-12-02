import { describe, test, expect } from 'vitest';
import { isBalanced, simplifyPath, calc } from './parse';

describe('isBalanced', () => {
  test.each([
    ['()', true], ['([]{})', true], ['{[()]}', true], ['a(b)c', true], ['', true], ['no brackets', true],
    ['(]', false], ['(()', false], ['())', false], [')(', false], ['([)]', false], ['{', false], ['}', false],
  ])('%j => %s', (text, expected) => {
    expect(isBalanced(text)).toBe(expected);
  });
});

describe('simplifyPath', () => {
  test.each([
    ['/home/', '/home'],
    ['/../', '/'],
    ['/home//foo/', '/home/foo'],
    ['/a/./b/../../c/', '/c'],
    ['/', '/'],
    ['', '/'],
    ['/a/b/c/../..', '/a'],
    ['/a/../../..', '/'],
    ['/...', '/...'],
    ['/a/./././b', '/a/b'],
  ])('%j => %j', (path, expected) => {
    expect(simplifyPath(path)).toBe(expected);
  });
});

describe('calc', () => {
  test.each([
    ['42', 42],
    [' 1 + 1 ', 2],
    ['2 + 3 * 4', 14],
    ['2*3+4*5', 26],
    ['10 - 4 - 3', 3],
    ['8 / 2 / 2', 2],
    ['7 / 2', 3.5],
    ['10 - 2 * 3', 4],
    ['100/10*3', 30],
    ['1+2+3+4', 10],
    ['0 * 5 + 1', 1],
  ])('%j => %d', (expression, expected) => {
    expect(calc(expression)).toBe(expected);
  });
  test.each([[''], ['   '], ['2 +'], ['+ 2'], ['2 + + 3'], ['2 3'], ['2 $ 3'], ['abc'], ['(1)'], ['-5'], ['1.5 + 2']])('invalid %j', expression => {
    expect(() => calc(expression)).toThrow('Invalid expression');
  });
  test.each([['5 / 0'], ['1 + 2 / 0'], ['0 / 0']])('division by zero %j', expression => {
    expect(() => calc(expression)).toThrow('Division by zero');
  });
  test('invalid is reported before division by zero', () => {
    expect(() => calc('5 / 0 +')).toThrow('Invalid expression');
  });
});
