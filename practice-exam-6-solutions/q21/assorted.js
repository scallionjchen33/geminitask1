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
  return str
    .split('')
    .filter(ch => !'aeiou'.includes(ch.toLowerCase()))
    .join('');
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
  return str
    .split(' ')
    .filter(word => word !== '')
    .map(word => word.length);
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
  const counts = { HD: 0, DN: 0, CR: 0, PS: 0, FL: 0 };
  for (const mark of marks) {
    if (mark >= 85) {
      counts.HD++;
    } else if (mark >= 75) {
      counts.DN++;
    } else if (mark >= 65) {
      counts.CR++;
    } else if (mark >= 50) {
      counts.PS++;
    } else {
      counts.FL++;
    }
  }
  return counts;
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
  const best = {};
  for (const item of items) {
    if (best[item.category] === undefined || item.price < best[item.category].price) {
      best[item.category] = item;
    }
  }
  const result = {};
  for (const category of Object.keys(best)) {
    result[category] = best[category].name;
  }
  return result;
}
