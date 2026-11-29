/**
 * Groups items into an object. Each key is keyFn(item).
 * Each value is an array of the items with that key, in order.
 */
export function groupBy(arr, keyFn) {
  let result = {};
  for (let a of arr) {
    if (!result[keyFn(a)]) {
      result[keyFn(a)] = [a];
    } else {
      result[keyFn(a)].push(a);
    }
  }
  return result;
}

/**
 * Counts how many times each word appears.
 * Words are split by any whitespace and compared in lowercase.
 */
export function countWords(str) {
  let words = str.split(' ').map((word) => word.toLowerCase()).filter((word) => word !== "");
  let result = {};
  for (let word of words) {
    result[word] = (result[word] ?? 0) + 1;
  }
  return result;
}

/**
 * Flattens an array by one level only.
 * [1, [2, [3]], 4] -> [1, 2, [3], 4]
 */
export function flatten(arr) {
  let result = [];
  for (let a of arr) {
    if (Array.isArray(a)) {
      for (let b of a) {
        result.push(b);
      }
    } else {
      result.push(a);
    }
  }
  return result;
}

/**
 * Returns the sum of obj[key] for every object. You must use reduce.
 * Returns 0 for an empty array.
 */
export function sumBy(objs, key) {
  return objs.reduce((a, c) => {
    return a += c[key];
  }, 0)
}

console.log(sumBy([{ mark: 50 }, { mark: 70 }], "mark"))
