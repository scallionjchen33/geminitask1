import { describe, test, expect } from 'vitest';
import { validate, canStart, executionOrder } from './tasks';
import { Task } from './util';

const t = (id: string, ...deps: string[]): Task => ({ id, deps });

describe('validate', () => {
  test('a good list does not throw', () => {
    expect(() => validate([t('a'), t('b', 'a'), t('c', 'a', 'b')])).not.toThrow();
    expect(() => validate([])).not.toThrow();
  });
  test('duplicate id', () => {
    expect(() => validate([t('a'), t('b'), t('a')])).toThrow("Duplicate task 'a'");
  });
  test('reports the first duplicate', () => {
    expect(() => validate([t('a'), t('b'), t('b'), t('a')])).toThrow("Duplicate task 'b'");
  });
  test('unknown dependency', () => {
    expect(() => validate([t('a'), t('b', 'a', 'zzz')])).toThrow("Unknown dependency 'zzz' in task 'b'");
  });
  test('first unknown dependency in list order', () => {
    expect(() => validate([t('a', 'x'), t('b', 'y')])).toThrow("Unknown dependency 'x' in task 'a'");
  });
  test('duplicates are reported before unknown dependencies', () => {
    expect(() => validate([t('a', 'nope'), t('a')])).toThrow("Duplicate task 'a'");
  });
});

describe('canStart', () => {
  const tasks = [t('c', 'a', 'b'), t('a'), t('b', 'a'), t('d')];
  test('nothing done', () => {
    expect(canStart(tasks, [])).toStrictEqual(['a', 'd']);
  });
  test('some done', () => {
    expect(canStart(tasks, ['a'])).toStrictEqual(['b', 'd']);
    expect(canStart(tasks, ['a', 'b'])).toStrictEqual(['c', 'd']);
  });
  test('everything done', () => {
    expect(canStart(tasks, ['a', 'b', 'c', 'd'])).toStrictEqual([]);
  });
  test('empty list', () => {
    expect(canStart([], [])).toStrictEqual([]);
  });
});

describe('executionOrder', () => {
  test('dependencies first', () => {
    expect(executionOrder([t('c', 'a', 'b'), t('a'), t('b', 'a')])).toStrictEqual(['a', 'b', 'c']);
  });
  test('independent tasks keep their list order', () => {
    expect(executionOrder([t('x'), t('y'), t('z')])).toStrictEqual(['x', 'y', 'z']);
  });
  test('the earliest ready task is always chosen', () => {
    // once a is placed, both c and b are ready: the one listed first (c) goes first
    expect(executionOrder([t('c', 'a'), t('b', 'a'), t('a')])).toStrictEqual(['a', 'c', 'b']);
  });
  test('a later task can unlock an earlier one', () => {
    expect(executionOrder([t('b', 'c'), t('a'), t('c', 'a')])).toStrictEqual(['a', 'c', 'b']);
  });
  test('empty', () => {
    expect(executionOrder([])).toStrictEqual([]);
  });
  test('cycle', () => {
    expect(() => executionOrder([t('a', 'b'), t('b', 'a')])).toThrow('Cycle detected');
  });
  test('self dependency is a cycle', () => {
    expect(() => executionOrder([t('a', 'a')])).toThrow('Cycle detected');
  });
  test('a cycle after some valid tasks', () => {
    expect(() => executionOrder([t('x'), t('a', 'b'), t('b', 'a')])).toThrow('Cycle detected');
  });
  test('validation errors come first', () => {
    expect(() => executionOrder([t('a', 'nope')])).toThrow("Unknown dependency 'nope' in task 'a'");
    expect(() => executionOrder([t('a'), t('a')])).toThrow("Duplicate task 'a'");
  });
});
