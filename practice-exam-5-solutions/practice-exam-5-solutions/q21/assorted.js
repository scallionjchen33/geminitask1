// DO NOT MODIFY THE FUNCTION DEFINITIONS

/**
 * Build an acronym from the first letter of each word, in upper case.
 * Words are separated by one or more spaces.
 * Return '' for an empty or blank string.
 *
 * @param {string} str - The input sentence.
 * @returns {string} - The acronym.
 *
 * @example
 * acronym('portable network graphics')   // => 'PNG'
 * acronym('  as soon   as possible ')    // => 'ASAP'
 * acronym('')                            // => ''
 */
export function acronym(str) {
  return str
    .split(' ')
    .filter(word => word !== '')
    .map(word => word.charAt(0).toUpperCase())
    .join('');
}

/**
 * Count how many words there are of each length.
 * Returns an object mapping a word length to how many words have that length.
 *
 * @param {string[]} words - Array of words.
 * @returns {Object} - Object of length -> count.
 *
 * @example
 * countByLength(['a', 'bb', 'cc', 'd', 'eee'])  // => { 1: 2, 2: 2, 3: 1 }
 * countByLength(['hello', 'world'])             // => { 5: 2 }
 * countByLength([])                             // => {}
 */
export function countByLength(words) {
  const count = {};
  for (const word of words) {
    count[word.length] = (count[word.length] ?? 0) + 1;
  }
  return count;
}

/**
 * Find the smallest and largest numbers in an array (do not use Math.min / Math.max).
 * Return undefined for an empty array.
 *
 * @param {number[]} nums - Array of numbers.
 * @returns {{min: number, max: number} | undefined}
 *
 * @example
 * minMax([3, 1, 2])     // => { min: 1, max: 3 }
 * minMax([5])           // => { min: 5, max: 5 }
 * minMax([-2, -9, -4])  // => { min: -9, max: -2 }
 * minMax([])            // => undefined
 */
export function minMax(nums) {
  if (nums.length === 0) {
    return undefined;
  }
  let min = nums[0];
  let max = nums[0];
  for (const n of nums) {
    if (n < min) {
      min = n;
    }
    if (n > max) {
      max = n;
    }
  }
  return { min, max };
}

/**
 * Add up the prices of items in each category.
 * Returns an object mapping each category to the total price of its items.
 *
 * @param {{category: string, price: number}[]} items - Array of items.
 * @returns {Object} - Object of category -> total price.
 *
 * @example
 * totalByCategory([
 *   { category: 'food', price: 5 },
 *   { category: 'toys', price: 12 },
 *   { category: 'food', price: 3 },
 * ])  // => { food: 8, toys: 12 }
 * totalByCategory([])  // => {}
 */
export function totalByCategory(items) {
  const totals = {};
  for (const item of items) {
    totals[item.category] = (totals[item.category] ?? 0) + item.price;
  }
  return totals;
}
