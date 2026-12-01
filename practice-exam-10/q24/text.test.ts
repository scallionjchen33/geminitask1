import { describe, test, expect } from 'vitest';
import { tokenize, topWords, readingStats } from './text';

describe('tokenize', () => {
  test('lowercases and splits', () => {
    expect(tokenize('Hello, World!')).toStrictEqual(['hello', 'world']);
  });
  test('keeps apostrophes inside words only', () => {
    expect(tokenize("It's 3 o'clock, Bob!")).toStrictEqual(["it's", "o'clock", 'bob']);
    expect(tokenize("'quoted' rock'n'roll")).toStrictEqual(['quoted', "rock'n'roll"]);
  });
  test('digits and symbols separate words', () => {
    expect(tokenize('a1b-c_d')).toStrictEqual(['a', 'b', 'c', 'd']);
  });
  test('no words', () => {
    expect(tokenize('')).toStrictEqual([]);
    expect(tokenize('123 !!! ...')).toStrictEqual([]);
  });
});

describe('topWords', () => {
  const text = 'the cat and the dog and the bird. A cat!';
  test('highest count first, ties A-Z', () => {
    expect(topWords(text, 3)).toStrictEqual([
      { word: 'the', count: 3 },
      { word: 'and', count: 2 },
      { word: 'cat', count: 2 },
    ]);
  });
  test('k bigger than the number of words', () => {
    expect(topWords('b a b', 10)).toStrictEqual([{ word: 'b', count: 2 }, { word: 'a', count: 1 }]);
  });
  test('k of 0 and empty text', () => {
    expect(topWords(text, 0)).toStrictEqual([]);
    expect(topWords('', 3)).toStrictEqual([]);
  });
  test('case-insensitive', () => {
    expect(topWords('Go go GO', 1)).toStrictEqual([{ word: 'go', count: 3 }]);
  });
});

describe('readingStats', () => {
  test('typical text', () => {
    expect(readingStats('The cat. The dog! Is it?')).toStrictEqual({
      words: 6, sentences: 3, averageWordLength: 2.7, longestWord: 'the',
    });
  });
  test('longest word, first on a tie', () => {
    expect(readingStats('Tiny elephants run past gigantic zebras').longestWord).toBe('elephants');
    expect(readingStats('abc def').longestWord).toBe('abc');
  });
  test('apostrophes count towards the length', () => {
    expect(readingStats("don't").averageWordLength).toBe(5);
  });
  test('no trailing punctuation and repeated punctuation', () => {
    expect(readingStats('Hello there').sentences).toBe(1);
    expect(readingStats('Wow!!! Really?! Yes...').sentences).toBe(3);
  });
  test('no words', () => {
    expect(readingStats('')).toStrictEqual({ words: 0, sentences: 0, averageWordLength: 0, longestWord: '' });
    expect(readingStats('...')).toStrictEqual({ words: 0, sentences: 0, averageWordLength: 0, longestWord: '' });
  });
});
