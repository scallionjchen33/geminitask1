// DO NOT MODIFY THE FUNCTION DEFINITIONS

/**
 * Capitalise the first letter of every word and make every other letter lower case.
 * Words are separated by single spaces. Keep the spaces as they are.
 *
 * @param {string} str - The text.
 * @returns {string} - The text in Title Case.
 *
 * @example
 * titleCase('the quick BROWN fox')  // => 'The Quick Brown Fox'
 * titleCase('hello')                // => 'Hello'
 * titleCase('')                     // => ''
 */
export function titleCase(str) {
  return str
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

/**
 * Count how many times each word appears. Ignore upper/lower case.
 * Words are separated by one or more spaces. Return an object whose keys are the lower case words.
 *
 * @param {string} text - The text.
 * @returns {Object<string, number>} - How many times each word appears.
 *
 * @example
 * wordFrequency('the cat The dog')  // => { the: 2, cat: 1, dog: 1 }
 * wordFrequency('  a  a ')          // => { a: 2 }
 * wordFrequency('')                 // => {}
 */
export function wordFrequency(text) {
  const counts = {};
  for (const word of text.toLowerCase().split(' ')) {
    if (word !== '') {
      counts[word] = (counts[word] ?? 0) + 1;
    }
  }
  return counts;
}

/**
 * Find the player with the highest score. `players` is an array like { name: 'Amy', score: 12 }.
 * If two players have the same highest score, return the one who comes first.
 *
 * @param {{ name: string, score: number }[]} players - The players.
 * @returns {string | undefined} - The name of the top player, or undefined if there are no players.
 *
 * @example
 * topPlayer([{ name: 'Amy', score: 12 }, { name: 'Bob', score: 20 }])  // => 'Bob'
 * topPlayer([{ name: 'Amy', score: 9 }, { name: 'Bob', score: 9 }])    // => 'Amy'
 * topPlayer([])                                                        // => undefined
 */
export function topPlayer(players) {
  let best;
  for (const p of players) {
    if (best === undefined || p.score > best.score) {
      best = p;
    }
  }
  return best?.name;
}

/**
 * Rotate an array to the right by `k` places: the last `k` items move to the front.
 * `k` is a whole number of 0 or more and may be bigger than the length of the array.
 * Do not modify the input.
 *
 * @param {number[]} arr - The array.
 * @param {number} k - How many places to rotate.
 * @returns {number[]} - The rotated array.
 *
 * @example
 * rotate([1, 2, 3, 4, 5], 2)  // => [4, 5, 1, 2, 3]
 * rotate([1, 2, 3], 4)        // => [3, 1, 2]
 * rotate([1, 2, 3], 0)        // => [1, 2, 3]
 * rotate([], 5)               // => []
 */
export function rotate(arr, k) {
  if (arr.length === 0) {
    return [];
  }
  const n = k % arr.length;
  return [...arr.slice(arr.length - n), ...arr.slice(0, arr.length - n)];
}
