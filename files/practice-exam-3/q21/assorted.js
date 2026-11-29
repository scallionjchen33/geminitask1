// DO NOT MODIFY THE FUNCTION DEFINITIONS

/**
 * Pair up elements of two arrays by index. Stops at the shorter array.
 *
 * @param {any[]} a - First array.
 * @param {any[]} b - Second array.
 * @returns {any[][]} - Array of [a[i], b[i]] pairs.
 *
 * @example
 * zip([1, 2, 3], ['a', 'b', 'c']) // => [[1, 'a'], [2, 'b'], [3, 'c']]
 * zip([1, 2, 3], ['a'])           // => [[1, 'a']]
 * zip([], [1, 2])                 // => []
 */
export function zip(a, b) {
  let result = [];
  for (let i = 0; i < a.length; i++) {
    if (b[i]) {
      result.push(a[i], b[i])
    }
  }
  return result;
}

/**
 * Group the elements of an array by the key returned from keyFn.
 * Elements keep their original relative order inside each group.
 *
 * @param {any[]} arr - Array to group.
 * @param {(item: any) => string | number} keyFn - Function returning the group key for an item.
 * @returns {Object} - Object whose keys map to arrays of grouped items.
 *
 * @example
 * groupBy([1.2, 1.5, 2.1], Math.floor)
 * // => { 1: [1.2, 1.5], 2: [2.1] }
 * groupBy(['apple', 'avocado', 'banana'], s => s[0])
 * // => { a: ['apple', 'avocado'], b: ['banana'] }
 * groupBy([], x => x) // => {}
 */
export function groupBy(arr, keyFn) {
  const result = {};
  for (let a of arr) {
    result[keyFn(a)] ? result[keyFn(a)].push(a) : [];
  }
  return result;
}

/**
 * Create a copy of an object containing only the listed keys.
 * Keys that don't exist on the object are ignored (NOT set to undefined).
 *
 * @param {Object} obj - Original object.
 * @param {string[]} keys - Keys to keep.
 * @returns {Object} - New object with only the requested keys.
 *
 * @example
 * pick({ a: 1, b: 2, c: 3 }, ['a', 'c']) // => { a: 1, c: 3 }
 * pick({ a: 1 }, ['x'])                   // => {}
 */
export function pick(obj, keys) {
  let result = {};
  for (let key of keys) {
    result[key] = obj[key];
  }
  return result;
}

/**
 * Compose functions right-to-left: compose(f, g, h)(x) === f(g(h(x))).
 * With no functions, the returned function is the identity function.
 *
 * @param {...Function} fns - Functions to compose.
 * @returns {Function} - A new function applying fns from right to left.
 *
 * @example
 * compose(x => x + 1, x => x * 2)(5) // => 11
 * compose()(7)                       // => 7
 */
export function compose(...fns) {
  let compose = x => x
  for (const func of fns) {
    compose = compose(func)
  }

  return compose;
}

console.log(compose(x => x + 1, x => x * 2)(5))