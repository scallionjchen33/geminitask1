/**
 * Q21 Small Functions
 */

/**
 * Returns the upper-case initials of a full name.
 * Words are separated by one or more spaces; ignore leading/trailing spaces.
 * initials('ada king lovelace') -> 'AKL'
 * initials('  grace   hopper ') -> 'GH'
 * initials('') -> ''
 */
export function initials(name) {
  return name
    .split(' ')
    .filter(w => w !== '')
    .map(w => w[0].toUpperCase())
    .join('');
}

/**
 * Given an array of words, returns an object whose keys are word lengths and
 * whose values are how many words have that length.
 * countByLength(['to', 'be', 'or', 'not']) -> { 2: 3, 3: 1 }
 * countByLength([]) -> {}
 */
export function countByLength(words) {
  const counts = {};
  for (const w of words) {
    counts[w.length] = (counts[w.length] || 0) + 1;
  }
  return counts;
}

/**
 * items is an array of { name, price, stock } objects.
 * Returns the name of the cheapest item that is in stock (stock > 0).
 * If several are equally cheap, return the first of them.
 * If nothing is in stock, return null.
 * cheapestInStock([{ name: 'tea', price: 3, stock: 0 }, { name: 'pie', price: 5, stock: 2 }]) -> 'pie'
 */
export function cheapestInStock(items) {
  let best = null;
  for (const item of items) {
    if (item.stock > 0 && (best === null || item.price < best.price)) {
      best = item;
    }
  }
  return best === null ? null : best.name;
}

/**
 * Splits an array into consecutive chunks of the given size.
 * The last chunk may be shorter. If size is less than 1, return [].
 * chunk([1, 2, 3, 4, 5], 2) -> [[1, 2], [3, 4], [5]]
 * chunk([1, 2], 5) -> [[1, 2]]
 * chunk([1, 2], 0) -> []
 */
export function chunk(arr, size) {
  if (size < 1) {
    return [];
  }
  const result = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}
