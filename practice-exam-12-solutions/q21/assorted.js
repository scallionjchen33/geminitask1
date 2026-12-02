// DO NOT MODIFY THE FUNCTION DEFINITIONS

/**
 * Is the text a palindrome? Ignore upper/lower case and ignore everything that is not a letter or digit.
 *
 * @param {string} str - The text.
 * @returns {boolean} - True if it reads the same forwards and backwards.
 *
 * @example
 * isPalindrome('Racecar')                        // => true
 * isPalindrome('A man, a plan, a canal: Panama') // => true
 * isPalindrome('hello')                          // => false
 * isPalindrome('')                               // => true
 */
export function isPalindrome(str) {
  const cleaned = str.toLowerCase().split('').filter(ch => /[a-z0-9]/.test(ch));
  return cleaned.join('') === [...cleaned].reverse().join('');
}

/**
 * Return the distinct numbers from the array, in ascending order. Do not modify the input.
 *
 * @param {number[]} nums - The numbers.
 * @returns {number[]} - The distinct numbers sorted from smallest to largest.
 *
 * @example
 * uniqueSorted([3, 1, 3, 2, 1])  // => [1, 2, 3]
 * uniqueSorted([10, 9, 100])     // => [9, 10, 100]
 * uniqueSorted([])               // => []
 */
export function uniqueSorted(nums) {
  return [...new Set(nums)].sort((a, b) => a - b);
}

/**
 * Add up the sales for each region. `sales` is an array like { region: 'north', amount: 120 }.
 *
 * @param {{ region: string, amount: number }[]} sales - The sales.
 * @returns {Object} - An object mapping each region to its total amount.
 *
 * @example
 * salesByRegion([{ region: 'north', amount: 100 }, { region: 'south', amount: 50 }, { region: 'north', amount: 25 }])
 *   // => { north: 125, south: 50 }
 * salesByRegion([{ region: 'east', amount: 0 }])  // => { east: 0 }
 * salesByRegion([])                               // => {}
 */
export function salesByRegion(sales) {
  const totals = {};
  for (const sale of sales) {
    totals[sale.region] = (totals[sale.region] ?? 0) + sale.amount;
  }
  return totals;
}

/**
 * The length of the longest run of equal values that sit next to each other in the array.
 *
 * @param {any[]} arr - The values.
 * @returns {number} - The length of the longest streak (0 for an empty array).
 *
 * @example
 * longestStreak([1, 1, 2, 2, 2, 1])  // => 3
 * longestStreak(['a', 'b', 'a'])     // => 1
 * longestStreak([7])                 // => 1
 * longestStreak([])                  // => 0
 */
export function longestStreak(arr) {
  let best = 0;
  let current = 0;
  for (let i = 0; i < arr.length; i++) {
    current = i > 0 && arr[i] === arr[i - 1] ? current + 1 : 1;
    best = Math.max(best, current);
  }
  return best;
}
