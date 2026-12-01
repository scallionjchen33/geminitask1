// DO NOT MODIFY THE FUNCTION DEFINITIONS

/**
 * Capitalise the first letter of every word and make the rest lowercase.
 * Words are separated by one or more spaces; the result has exactly one space between words
 * and no leading or trailing spaces.
 *
 * @param {string} str - The input sentence.
 * @returns {string} - The capitalised sentence.
 *
 * @example
 * capitalizeWords('hello wORLD')       // => 'Hello World'
 * capitalizeWords('  the   quick fox ') // => 'The Quick Fox'
 * capitalizeWords('')                  // => ''
 */
export function capitalizeWords(str) {
  return str
    .split(' ')
    .filter(word => word !== '')
    .map(word => word[0].toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

/**
 * Group words by their length. The keys are the lengths and each value lists the words of that
 * length in their original order.
 *
 * @param {string[]} words - The words.
 * @returns {Object} - An object mapping length to an array of words.
 *
 * @example
 * groupByLength(['cat', 'horse', 'dog', 'mouse'])  // => { 3: ['cat', 'dog'], 5: ['horse', 'mouse'] }
 * groupByLength(['a'])                              // => { 1: ['a'] }
 * groupByLength([])                                 // => {}
 */
export function groupByLength(words) {
  const groups = {};
  for (const word of words) {
    if (groups[word.length] === undefined) {
      groups[word.length] = [];
    }
    groups[word.length].push(word);
  }
  return groups;
}

/**
 * Return the value that appears most often in the array. If several values tie, return the one
 * that appears first in the array. Return undefined for an empty array.
 *
 * @param {any[]} arr - The values (numbers or strings).
 * @returns {any} - The most common value.
 *
 * @example
 * mostCommon([1, 2, 2, 3, 3, 3])    // => 3
 * mostCommon(['b', 'a', 'a', 'b'])  // => 'b'
 * mostCommon([7])                   // => 7
 * mostCommon([])                    // => undefined
 */
export function mostCommon(arr) {
  const counts = new Map();
  for (const value of arr) {
    counts.set(value, (counts.get(value) ?? 0) + 1);
  }

  let best;
  let bestCount = 0;
  for (const [value, count] of counts) {
    if (count > bestCount) {
      best = value;
      bestCount = count;
    }
  }
  return best;
}

/**
 * Split an array into chunks of the given size. The last chunk may be shorter.
 * Do not modify the input array.
 *
 * @param {any[]} arr - The array to split.
 * @param {number} size - The chunk size (1 or more).
 * @returns {any[][]} - An array of chunks.
 *
 * @example
 * chunk([1, 2, 3, 4, 5], 2)  // => [[1, 2], [3, 4], [5]]
 * chunk([1, 2, 3], 3)        // => [[1, 2, 3]]
 * chunk([1, 2], 5)           // => [[1, 2]]
 * chunk([], 2)               // => []
 */
export function chunk(arr, size) {
  const chunks = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
}
