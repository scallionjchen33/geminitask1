import { describe, test, expect } from 'vitest';
import { scaleIngredient, scaleRecipe, describeIngredient, totalByUnit } from './recipe.ts';

const flour = { name: 'flour', qty: 200, unit: 'g' };
const eggs = { name: 'eggs', qty: 2 };

describe('scaleIngredient()', () => {
  test('multiplies the quantity', () => {
    expect(scaleIngredient(flour, 1.5)).toStrictEqual({ name: 'flour', qty: 300, unit: 'g' });
  });
  test('does not change the original', () => {
    scaleIngredient(flour, 2);
    expect(flour.qty).toBe(200);
  });
  test('ingredients without a unit stay without a unit', () => {
    expect(scaleIngredient(eggs, 2)).toStrictEqual({ name: 'eggs', qty: 4 });
  });
});

describe('scaleRecipe()', () => {
  test('scales every ingredient in order', () => {
    expect(scaleRecipe([flour, eggs], 2, 4)).toStrictEqual([
      { name: 'flour', qty: 400, unit: 'g' },
      { name: 'eggs', qty: 4 },
    ]);
  });
  test('defaults to 4 servings', () => {
    expect(scaleRecipe([eggs], 2)).toStrictEqual([{ name: 'eggs', qty: 4 }]);
    expect(scaleRecipe([eggs], 8)).toStrictEqual([{ name: 'eggs', qty: 1 }]);
  });
  test('empty recipe', () => {
    expect(scaleRecipe([], 2, 4)).toStrictEqual([]);
  });
});

describe('describeIngredient()', () => {
  test('with a unit', () => {
    expect(describeIngredient(flour)).toBe('200 g flour');
  });
  test('without a unit', () => {
    expect(describeIngredient(eggs)).toBe('2 eggs');
  });
});

describe('totalByUnit()', () => {
  test('adds up per unit', () => {
    expect(totalByUnit([flour, { name: 'sugar', qty: 50, unit: 'g' }, eggs, { name: 'milk', qty: 1, unit: 'cup' }, { name: 'salt', qty: 1 }]))
      .toStrictEqual({ g: 250, none: 3, cup: 1 });
  });
  test('empty', () => {
    expect(totalByUnit([])).toStrictEqual({});
  });
});
