// DO NOT MODIFY THE FUNCTION DEFINITIONS

/**
 * Pad a number with leading zeros so it is at least `width` characters long.
 * If it is already `width` characters or longer, return it unchanged (as a string).
 *
 * @param {number} n - A non-negative integer.
 * @param {number} width - The minimum width.
 * @returns {string} - The padded number as a string.
 *
 * @example
 * padNumber(7, 3)     // => '007'
 * padNumber(123, 3)   // => '123'
 * padNumber(12345, 3) // => '12345'
 * padNumber(0, 2)     // => '00'
 */
export function padNumber(n, width) {
  // TODO: complete me!
  return null;
}

/**
 * Create a new object where every key and value are swapped.
 * (You can assume all values are unique strings or numbers.)
 *
 * @param {Object} obj - The original object.
 * @returns {Object} - A new object with keys and values swapped.
 *
 * @example
 * swapKeysAndValues({ a: 'x', b: 'y' })  // => { x: 'a', y: 'b' }
 * swapKeysAndValues({ one: 1, two: 2 })  // => { 1: 'one', 2: 'two' }
 * swapKeysAndValues({})                  // => {}
 */
export function swapKeysAndValues(obj) {
  // TODO: complete me!
  return null;
}

/**
 * Apply a function to a starting value `n` times in a row.
 * Applying it 0 times just returns the starting value.
 *
 * @param {(x: any) => any} fn - The function to apply.
 * @param {number} n - How many times to apply it (0 or more).
 * @param {any} x - The starting value.
 * @returns {any} - The final value.
 *
 * @example
 * applyN(x => x * 2, 3, 1)       // => 8   (1 -> 2 -> 4 -> 8)
 * applyN(s => s + '!', 2, 'hi')  // => 'hi!!'
 * applyN(x => x + 1, 0, 5)       // => 5
 */
export function applyN(fn, n, x) {
  // TODO: complete me!
  return null;
}

/**
 * Find the length of the longest run of equal values that sit next to each other.
 * Return 0 for an empty array.
 *
 * @param {any[]} arr - Array of values.
 * @returns {number} - Length of the longest streak.
 *
 * @example
 * longestStreak([1, 1, 2, 2, 2, 3])   // => 3
 * longestStreak(['a', 'b', 'a', 'a']) // => 2
 * longestStreak([7])                  // => 1
 * longestStreak([])                   // => 0
 */
export function longestStreak(arr) {
  // TODO: complete me!
  return null;
}
