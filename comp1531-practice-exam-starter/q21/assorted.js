// DO NOT MODIFY THE FUNCTION DEFINITIONS

/**
 * Checks if a string is a palindrome, ignoring non-alphanumeric characters and case.
 * @param {string} str
 * @returns {boolean}
 * @example
 * isPalindrome("A man, a plan, a canal: Panama"); // => true
 * isPalindrome("race a car"); // => false
 */
export function isPalindrome(str) {
  str = str.toLowerCase()
  let regex = /^[a-z0-9]+$/i;
  let alphanum = [...str].filter(a => regex.test(a));
  let half = Math.floor(alphanum.length / 2);
  const firsthalf = alphanum.slice(0, half);
  const lasthalf = alphanum.slice(half + 1);
  if (firsthalf.join('') === lasthalf.reverse().join('')) {
    return true;
  };
  return false; 
}


/**
 * Truncates a string to at most `maxWords` words.
 * If the string contains more words than `maxWords`, append "..." to the end.
 * @param {string} str
 * @param {number} maxWords
 * @returns {string}
 * @example
 * truncateWords("The quick brown fox jumps", 3); // => "The quick brown..."
 * truncateWords("Hello world", 5); // => "Hello world"
 */
export function truncateWords(str, maxWords) {
  let result = '';
  let count = 0;
  for (const a of str) {
    if (a === ' ') {
      count++;
    }
    if (count === maxWords) {
      break;
    }
    result += a;
  }
  if (count < maxWords) {
    return str;
  }
  result += '...';
  return result;
}

/**
 * Finds all numbers that appear more than once in an array, returned in sorted ascending order.
 * @param {number[]} nums
 * @returns {number[]}
 * @example
 * findDuplicates([1, 2, 3, 2, 4, 1, 5]); // => [1, 2]
 * findDuplicates([1, 2, 3]); // => []
 */
export function findDuplicates(nums) {
  const asc = nums.sort((a, b) => a - b);
  const seen = new Set();
  const dupes = new Set();
  for (const num of asc) {
    if (seen.has(num)) {
      dupes.add(num);
    } else {
      seen.add(num);
    }
  }
  return [...dupes];
}
