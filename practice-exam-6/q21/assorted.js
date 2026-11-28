// DO NOT MODIFY THE FUNCTION DEFINITIONS

/**
 * Remove every vowel (a, e, i, o, u - in either case) from a string.
 *
 * @param {string} str - The input string.
 * @returns {string} - The string without vowels.
 *
 * @example
 * removeVowels('Hello World')  // => 'Hll Wrld'
 * removeVowels('AEIOU')        // => ''
 * removeVowels('xyz')          // => 'xyz'
 * removeVowels('')             // => ''
 */
export function removeVowels(str) {
  // TODO: complete me!
  return null;
}

/**
 * Return the length of every word in a string, in order.
 * Words are separated by one or more spaces.
 *
 * @param {string} str - The input sentence.
 * @returns {number[]} - Array of word lengths.
 *
 * @example
 * wordLengths('hello big world')  // => [5, 3, 5]
 * wordLengths('  a  bb ')         // => [1, 2]
 * wordLengths('')                 // => []
 */
export function wordLengths(str) {
  // TODO: complete me!
  return null;
}

/**
 * Count how many marks fall into each grade band.
 * HD: 85-100, DN: 75-84, CR: 65-74, PS: 50-64, FL: below 50.
 * The result ALWAYS contains all five keys (use 0 when nobody got that grade).
 *
 * @param {number[]} marks - Array of marks.
 * @returns {{HD: number, DN: number, CR: number, PS: number, FL: number}}
 *
 * @example
 * countGrades([90, 80, 70, 60, 40]) // => { HD: 1, DN: 1, CR: 1, PS: 1, FL: 1 }
 * countGrades([85, 100, 49])        // => { HD: 2, DN: 0, CR: 0, PS: 0, FL: 1 }
 * countGrades([])                   // => { HD: 0, DN: 0, CR: 0, PS: 0, FL: 0 }
 */
export function countGrades(marks) {
  // TODO: complete me!
  return null;
}

/**
 * For each category, find the NAME of the cheapest item.
 * If two items in a category have the same lowest price, the first one wins.
 *
 * @param {{name: string, category: string, price: number}[]} items - Array of items.
 * @returns {Object} - Object of category -> name of its cheapest item.
 *
 * @example
 * cheapestByCategory([
 *   { name: 'apple', category: 'fruit', price: 3 },
 *   { name: 'pear', category: 'fruit', price: 2 },
 *   { name: 'milk', category: 'dairy', price: 4 },
 * ])  // => { fruit: 'pear', dairy: 'milk' }
 * cheapestByCategory([])  // => {}
 */
export function cheapestByCategory(items) {
  // TODO: complete me!
  return null;
}
