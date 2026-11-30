// DO NOT MODIFY THE FUNCTION DEFINITIONS

/**
 * Return the words (separated by one or more spaces) that start with the given letter,
 * ignoring case. The words keep their original capitalisation and order.
 *
 * @param {string} str - The input sentence.
 * @param {string} letter - A single letter.
 * @returns {string[]} - The matching words.
 *
 * @example
 * wordsStartingWith('Big brown bear', 'b')       // => ['Big', 'brown', 'bear']
 * wordsStartingWith('apple  Avocado kiwi', 'A')  // => ['apple', 'Avocado']
 * wordsStartingWith('hello', 'z')                // => []
 * wordsStartingWith('', 'a')                     // => []
 */
export function wordsStartingWith(str, letter) {
  return str
    .split(' ')
    .filter(word => word !== '')
    .filter(word => word.charAt(0).toLowerCase() === letter.toLowerCase());
}

/**
 * Build an object from an array of keys and an array of values: keys[i] maps to values[i].
 * If the arrays have different lengths, stop at the shorter one.
 *
 * @param {string[]} keys - The keys.
 * @param {any[]} values - The values.
 * @returns {Object} - The new object.
 *
 * @example
 * zipObject(['a', 'b'], [1, 2])      // => { a: 1, b: 2 }
 * zipObject(['a', 'b', 'c'], [1])    // => { a: 1 }
 * zipObject(['a'], [1, 2, 3])        // => { a: 1 }
 * zipObject([], [])                  // => {}
 */
export function zipObject(keys, values) {
  const result = {};
  const length = Math.min(keys.length, values.length);
  for (let i = 0; i < length; i++) {
    result[keys[i]] = values[i];
  }
  return result;
}

/**
 * Return an array where each element is the largest number seen so far.
 *
 * @param {number[]} nums - Array of numbers.
 * @returns {number[]} - Array of running maximums (same length as the input).
 *
 * @example
 * runningMax([3, 1, 4, 1, 5])  // => [3, 3, 4, 4, 5]
 * runningMax([-2, -5, -1])     // => [-2, -2, -1]
 * runningMax([7])              // => [7]
 * runningMax([])               // => []
 */
export function runningMax(nums) {
  const result = [];
  let max;
  for (const n of nums) {
    if (max === undefined || n > max) {
      max = n;
    }
    result.push(max);
  }
  return result;
}

/**
 * Return the n largest numbers, from largest to smallest.
 * If n is larger than the array, return all of them. Do not modify the input array.
 *
 * @param {number[]} nums - Array of numbers.
 * @param {number} n - How many numbers to return (0 or more).
 * @returns {number[]} - The n largest numbers in descending order.
 *
 * @example
 * topN([5, 1, 9, 3], 2)   // => [9, 5]
 * topN([5, 1, 9, 3], 10)  // => [9, 5, 3, 1]
 * topN([4, 4, 2], 2)      // => [4, 4]
 * topN([1, 2], 0)         // => []
 */
export function topN(nums, n) {
  return [...nums].sort((a, b) => b - a).slice(0, n);
}
