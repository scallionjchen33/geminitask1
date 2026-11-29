// DO NOT MODIFY THE FUNCTION DEFINITIONS

/**
 * Split an array into two arrays: elements that satisfy the predicate,
 * and elements that don't. Original order is preserved in both.
 *
 * @param {any[]} arr - Array to split.
 * @param {(item: any) => boolean} predicate - Test function.
 * @returns {any[][]} - [passing, failing]
 *
 * @example
 * partition([1, 2, 3, 4, 5], n => n % 2 === 0) // => [[2, 4], [1, 3, 5]]
 * partition([], n => n > 0)                    // => [[], []]
 */
export function partition(arr, predicate) {
  let result = [[], []];
  for (const a of arr) {
    if (predicate(a)) {
      result[0].push(a);
    } else {
      result[1].push(a);
    }
  }
  return result;
}

/**
 * Flatten an array with any depth of nesting into a single-level array.
 * Must not modify the input.
 *
 * @param {any[]} arr - Possibly nested array.
 * @returns {any[]} - Flat array.
 *
 * @example
 * deepFlatten([1, [2, [3, [4]]]])  // => [1, 2, 3, 4]
 * deepFlatten([[], [[]], 5])       // => [5]
 * deepFlatten([])                  // => []
 */
export function deepFlatten(arr) {
  let result = [];
  for (let a of arr) {
    if (typeof a === "array") {
      result = deepFlatten(arr);
    } else {
      result.push(a);
    }
  }
  return result;
}

/**
 * Return a memoized version of a single-argument function. The original function
 * must be called at most once per distinct argument - repeated calls with the
 * same argument return the cached result (including a cached `undefined`).
 *
 * @param {(arg: any) => any} fn - Function to memoize.
 * @returns {(arg: any) => any} - Memoized function.
 *
 * @example
 * const slowSquare = n => n * n;
 * const fast = memoize(slowSquare);
 * fast(4); // => 16 (computed)
 * fast(4); // => 16 (cached, slowSquare not called again)
 */
export function memoize(fn) {
  const 
}

/**
 * Return a new array rotated to the right by k places.
 * k may be larger than the array length, zero or negative (negative rotates left).
 *
 * @param {any[]} arr - Array to rotate.
 * @param {number} k - Number of places to rotate right.
 * @returns {any[]} - Rotated copy.
 *
 * @example
 * rotate([1, 2, 3, 4, 5], 2)  // => [4, 5, 1, 2, 3]
 * rotate([1, 2, 3, 4, 5], -1) // => [2, 3, 4, 5, 1]
 * rotate([1, 2, 3], 7)        // => [3, 1, 2]
 * rotate([], 3)               // => []
 */
export function rotate(arr, k) {
  let result = [];
  arr.slice(0, )
}
