// DO NOT MODIFY THE FUNCTION DEFINITIONS

/**
 * Reverse the ORDER of the words in a sentence (not the letters). Words are separated by one or
 * more spaces; the result has single spaces and no leading or trailing spaces.
 *
 * @param {string} str - The sentence.
 * @returns {string} - The sentence with its words in reverse order.
 *
 * @example
 * reverseWords('the quick brown fox')  // => 'fox brown quick the'
 * reverseWords('  hello   world ')     // => 'world hello'
 * reverseWords('')                     // => ''
 */
export function reverseWords(str) {
  return str
    .split(' ')
    .filter(word => word !== '')
    .reverse()
    .join(' ');
}

/**
 * Given an object mapping people to groups, return an object mapping each group to the array of
 * people in it. People keep the order they had in the original object.
 *
 * @param {Object} assignments - An object like { alice: 'A', bob: 'B' }.
 * @returns {Object} - An object like { A: ['alice'], B: ['bob'] }.
 *
 * @example
 * invertGroups({ alice: 'A', bob: 'B', cara: 'A' })  // => { A: ['alice', 'cara'], B: ['bob'] }
 * invertGroups({ solo: 'X' })                        // => { X: ['solo'] }
 * invertGroups({})                                   // => {}
 */
export function invertGroups(assignments) {
  const groups = {};
  for (const person of Object.keys(assignments)) {
    const group = assignments[person];
    if (groups[group] === undefined) {
      groups[group] = [];
    }
    groups[group].push(person);
  }
  return groups;
}

/**
 * Return the values that appear MORE THAN ONCE in the array. Each duplicated value is returned
 * once, in the order of its first appearance in the array.
 *
 * @param {any[]} arr - The values (numbers or strings).
 * @returns {any[]} - The duplicated values.
 *
 * @example
 * findDuplicates([1, 2, 1, 3, 2, 1])  // => [1, 2]
 * findDuplicates(['b', 'a', 'a', 'b']) // => ['b', 'a']
 * findDuplicates([1, 2, 3])           // => []
 * findDuplicates([])                  // => []
 */
export function findDuplicates(arr) {
  const counts = new Map();
  for (const value of arr) {
    counts.set(value, (counts.get(value) ?? 0) + 1);
  }
  return [...counts.entries()]
    .filter(([, count]) => count > 1)
    .map(([value]) => value);
}

/**
 * Merge two arrays that are each already sorted in ascending order into ONE sorted array.
 * Do not modify the inputs. When values are equal, the one from `a` comes first.
 *
 * @param {number[]} a - A sorted array.
 * @param {number[]} b - A sorted array.
 * @returns {number[]} - A new sorted array containing every number from both.
 *
 * @example
 * mergeSorted([1, 4, 7], [2, 3, 9])  // => [1, 2, 3, 4, 7, 9]
 * mergeSorted([], [5])               // => [5]
 * mergeSorted([1, 1], [1])           // => [1, 1, 1]
 * mergeSorted([], [])                // => []
 */
export function mergeSorted(a, b) {
  const merged = [];
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) {
      merged.push(a[i]);
      i++;
    } else {
      merged.push(b[j]);
      j++;
    }
  }
  return [...merged, ...a.slice(i), ...b.slice(j)];
}
