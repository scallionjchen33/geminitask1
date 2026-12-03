export function initials(name) {
  return name.trim().split(/\s+/).filter(Boolean)
    .map((word) => word[0].toUpperCase())
    .join('.');
}

export function wordFrequency(text) {
  const counts = {};
  for (const raw of text.toLowerCase().split(/\s+/)) {
    const word = raw.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '');
    if (word) {
      counts[word] = (counts[word] ?? 0) + 1;
    }
  }
  return counts;
}

export function topRated(items) {
  if (items.length === 0) return undefined;
  let best = items[0];
  for (const item of items.slice(1)) {
    if (item.rating > best.rating) best = item;
  }
  return best.title;
}

export function rotateLeft(arr, k) {
  if (arr.length === 0) return [];
  const shift = k % arr.length;
  return [...arr.slice(shift), ...arr.slice(0, shift)];
}
