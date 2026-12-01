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
// TODO: complete me!
return [];
}

/**
 * The `k` most common words (using `tokenize`) with how many times each appears, ordered by count
 * (highest first) and then A-Z. If there are fewer than k different words, return them all.
 */
export function topWords(text: string, k: number): WordCount[] {
// TODO: complete me!
return [];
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
// TODO: complete me!
return { words: -1, sentences: -1, averageWordLength: -1, longestWord: '' };
}
