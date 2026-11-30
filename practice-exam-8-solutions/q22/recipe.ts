import { Ingredient } from './interface.ts';

const DEFAULT_SERVINGS = 4;

/**
 * Scale one ingredient by a factor (e.g. 2 doubles the quantity).
 * @param {Ingredient} ingredient - The ingredient to scale
 * @param {number} factor - What to multiply the quantity by
 * @returns {Ingredient} - A new ingredient with the scaled quantity (the original is not changed)
 */
export function scaleIngredient(ingredient: Ingredient, factor: number): Ingredient {
  return { ...ingredient, qty: ingredient.qty * factor };
}

/**
 * Scale a whole recipe from the number of servings it was written for to a new number of servings.
 * If targetServings is not given, DEFAULT_SERVINGS is used.
 * @param {Ingredient[]} ingredients - The ingredients of the recipe
 * @param {number} servings - The number of servings the recipe was written for
 * @param {number} [targetServings] - The number of servings wanted
 * @returns {Ingredient[]} - The scaled ingredients, in the same order
 */
export function scaleRecipe(ingredients: Ingredient[], servings: number, targetServings?: number): Ingredient[] {
  const target = targetServings ?? DEFAULT_SERVINGS;
  const factor = target / servings;
  return ingredients.map(i => scaleIngredient(i, factor));
}

/**
 * Describe an ingredient as text, e.g. "200 g flour" or "3 eggs" (when there is no unit).
 * @param {Ingredient} ingredient - The ingredient to describe
 * @returns {string} - The description
 */
export function describeIngredient(ingredient: Ingredient): string {
  const unit = ingredient.unit ? `${ingredient.unit} ` : '';
  return `${ingredient.qty} ${unit}${ingredient.name}`;
}

/**
 * Add up the quantities for each unit. Ingredients without a unit are grouped under 'none'.
 * @param {Ingredient[]} ingredients - The ingredients to add up
 * @returns {Record<string, number>} - Total quantity per unit
 */
export function totalByUnit(ingredients: Ingredient[]): Record<string, number> {
  const totals: Record<string, number> = {};
  for (const i of ingredients) {
    const key = i.unit ?? 'none';
    totals[key] = (totals[key] ?? 0) + i.qty;
  }
  return totals;
}
