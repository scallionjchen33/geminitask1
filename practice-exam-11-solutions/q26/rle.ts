/**
 * Run-length encodes text made only of lowercase letters: every run of the same letter becomes the
 * letter followed by the length of the run.   encode('aaabcc') => 'a3b1c2'     encode('') => ''
 * Throws an Error (checked in this order):
 *  - 'Text must be a string'                   if the input is not a string
 *  - 'Only lowercase letters are allowed'      if it contains anything other than a-z
 */
export function encode(text: string): string {
  if (typeof text !== 'string') {
    throw new Error('Text must be a string');
  }
  if (!/^[a-z]*$/.test(text)) {
    throw new Error('Only lowercase letters are allowed');
  }

  let result = '';
  let i = 0;
  while (i < text.length) {
    let j = i;
    while (j < text.length && text[j] === text[i]) {
      j++;
    }
    result += text[i] + String(j - i);
    i = j;
  }
  return result;
}

/**
 * The reverse of `encode`: decode('a3b1c2') => 'aaabcc'     decode('') => ''
 * Throws an Error (checked in this order):
 *  - 'Encoded text must be a string'   if the input is not a string
 *  - 'Invalid encoding'                if it isn't a sequence of (a lowercase letter followed by digits)
 *  - 'Count cannot be zero'            if any count is 0
 */
export function decode(encoded: string): string {
  if (typeof encoded !== 'string') {
    throw new Error('Encoded text must be a string');
  }
  if (!/^([a-z][0-9]+)*$/.test(encoded)) {
    throw new Error('Invalid encoding');
  }

  let result = '';
  for (const [, letter, count] of encoded.matchAll(/([a-z])([0-9]+)/g)) {
    const times = Number(count);
    if (times === 0) {
      throw new Error('Count cannot be zero');
    }
    result += letter.repeat(times);
  }
  return result;
}
