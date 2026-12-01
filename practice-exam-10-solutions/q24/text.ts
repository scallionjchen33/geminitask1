///////////////////////////////////////////////////////////////////////////////
// Interfaces
///////////////////////////////////////////////////////////////////////////////

export interface WordCount {
  word: string;
  count: number;
}

export interface ReadingStats {
  words: number;
  sentences: number;
  averageWordLength: number;
  longestWord: string;
}

///////////////////////////////////////////////////////////////////////////////
// Functions
///////////////////////////////////////////////////////////////////////////////

/**
 * Splits text into lowercase words. A word is a run of letters a-z (any case), optionally with
 * apostrophes BETWEEN letters, e.g. "don't". Everything else (spaces, digits, punctuation) separates words.
 * An apostrophe at the start or end of a word is not part of it.
 *   tokenize("It's 3 o'clock, Bob!")  => ["it's", "o'clock", "bob"]
 */
export function tokenize(text: string): string[] {
  return text.toLowerCase().match(/[a-z]+(?:'[a-z]+)*/g) ?? [];
}

/**
 * The `k` most common words (using `tokenize`) with how many times each appears, ordered by count
 * (highest first) and then A-Z. If there are fewer than k different words, return them all.
 */
export function topWords(text: string, k: number): WordCount[] {
  const counts = new Map<string, number>();
  for (const word of tokenize(text)) {
    counts.set(word, (counts.get(word) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([word, count]) => ({ word, count }))
    .sort((a, b) => b.count - a.count || a.word.localeCompare(b.word))
    .slice(0, k);
}

/**
 * Statistics about a piece of text:
 *  - words: the number of words (using `tokenize`)
 *  - sentences: the number of non-blank pieces when the text is split on '.', '!' and '?'
 *  - averageWordLength: the mean number of characters per word (apostrophes count), rounded to 1 decimal place
 *  - longestWord: the longest word (the first one if there is a tie)
 * For text with no words: 0, the sentence count as above, 0 and ''.
 */
export function readingStats(text: string): ReadingStats {
  const words = tokenize(text);
  const sentences = text.split(/[.!?]+/).filter(piece => piece.trim() !== '').length;

  let longestWord = '';
  let totalLength = 0;
  for (const word of words) {
    totalLength += word.length;
    if (word.length > longestWord.length) {
      longestWord = word;
    }
  }

  const averageWordLength = words.length === 0 ? 0 : Math.round((totalLength / words.length) * 10) / 10;
  return { words: words.length, sentences, averageWordLength, longestWord };
}
