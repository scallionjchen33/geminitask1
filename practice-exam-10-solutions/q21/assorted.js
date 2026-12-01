// DO NOT MODIFY THE FUNCTION DEFINITIONS

/**
 * Are the two strings anagrams of each other? Ignore case and spaces.
 *
 * @param {string} a - The first string.
 * @param {string} b - The second string.
 * @returns {boolean} - True if they use exactly the same letters the same number of times.
 *
 * @example
 * isAnagram('Listen', 'Silent')        // => true
 * isAnagram('dormitory', 'dirty room') // => true
 * isAnagram('aab', 'abb')              // => false
 * isAnagram('', '  ')                  // => true
 */
export function isAnagram(a, b) {
  const normalise = str => str.toLowerCase().split(' ').join('').split('').sort().join('');
  return normalise(a) === normalise(b);
}

/**
 * Count how many names start with each letter. Keys are UPPERCASE letters.
 * Empty names are ignored.
 *
 * @param {string[]} names - The names.
 * @returns {Object} - An object mapping an uppercase letter to a count.
 *
 * @example
 * countByInitial(['alice', 'Adam', 'bob'])  // => { A: 2, B: 1 }
 * countByInitial(['', 'zed'])               // => { Z: 1 }
 * countByInitial([])                        // => {}
 */
export function countByInitial(names) {
  const counts = {};
  for (const name of names) {
    if (name === '') {
      continue;
    }
    const initial = name[0].toUpperCase();
    counts[initial] = (counts[initial] ?? 0) + 1;
  }
  return counts;
}

/**
 * Given an array of players like { name: 'Amy', points: [3, 5, 2] }, return the name of the player
 * with the highest TOTAL points. If there is a tie, the player who appears first wins.
 * Return undefined if there are no players.
 *
 * @param {{ name: string, points: number[] }[]} players - The players.
 * @returns {string | undefined} - The name of the top scorer.
 *
 * @example
 * topScorer([{ name: 'Amy', points: [3, 5] }, { name: 'Bo', points: [10] }])  // => 'Bo'
 * topScorer([{ name: 'Amy', points: [4] }, { name: 'Bo', points: [1, 3] }])   // => 'Amy'
 * topScorer([{ name: 'Amy', points: [] }])                                    // => 'Amy'
 * topScorer([])                                                               // => undefined
 */
export function topScorer(players) {
  let bestName;
  let bestTotal = -Infinity;
  for (const player of players) {
    const total = player.points.reduce((sum, p) => sum + p, 0);
    if (total > bestTotal) {
      bestName = player.name;
      bestTotal = total;
    }
  }
  return bestName;
}

/**
 * Rotate an array to the right by k places (the last k items move to the front).
 * k can be bigger than the array length. Do not modify the input array.
 *
 * @param {any[]} arr - The array.
 * @param {number} k - How many places to rotate (0 or more).
 * @returns {any[]} - The rotated array.
 *
 * @example
 * rotate([1, 2, 3, 4, 5], 2)  // => [4, 5, 1, 2, 3]
 * rotate([1, 2, 3], 4)        // => [3, 1, 2]
 * rotate([1, 2, 3], 0)        // => [1, 2, 3]
 * rotate([], 3)               // => []
 */
export function rotate(arr, k) {
  if (arr.length === 0) {
    return [];
  }
  const shift = k % arr.length;
  return [...arr.slice(arr.length - shift), ...arr.slice(0, arr.length - shift)];
}
