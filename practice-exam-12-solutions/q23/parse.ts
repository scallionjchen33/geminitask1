///////////////////////////////////////////////////////////////////////////////
// Functions
///////////////////////////////////////////////////////////////////////////////

/**
 * Are the brackets in the text balanced? The brackets are (), [] and {}. Every opening bracket
 * must be closed by the same kind of bracket, in the right order. All other characters are ignored.
 *   isBalanced('{[()]}') => true    isBalanced('(]') => false    isBalanced('a(b)c') => true
 *   isBalanced('())') => false      isBalanced('(()') => false   isBalanced('') => true
 */
export function isBalanced(text: string): boolean {
  const pairs: Record<string, string> = { ')': '(', ']': '[', '}': '{' };
  const stack: string[] = [];

  for (const ch of text) {
    if (ch === '(' || ch === '[' || ch === '{') {
      stack.push(ch);
    } else if (ch in pairs) {
      if (stack.pop() !== pairs[ch]) {
        return false;
      }
    }
  }
  return stack.length === 0;
}

/**
 * Simplifies a Unix-style absolute path:
 *  - '.' means "this folder" and is removed
 *  - '..' means "go up one folder" (at the root it does nothing)
 *  - repeated and trailing slashes are removed
 * The result always starts with '/' and has no trailing '/' (except for the root itself).
 *   simplifyPath('/home//foo/') => '/home/foo'      simplifyPath('/a/./b/../../c/') => '/c'
 *   simplifyPath('/../') => '/'                      simplifyPath('') => '/'
 */
export function simplifyPath(path: string): string {
  const parts: string[] = [];
  for (const part of path.split('/')) {
    if (part === '' || part === '.') {
      continue;
    }
    if (part === '..') {
      parts.pop();
    } else {
      parts.push(part);
    }
  }
  return '/' + parts.join('/');
}

/**
 * Evaluates arithmetic on whole numbers using + - * / (no brackets, no negative numbers).
 * Spaces may appear anywhere between tokens. * and / happen before + and -, and operators of the same
 * level are evaluated left to right. Division is real division (7 / 2 = 3.5).
 *   calc('2 + 3 * 4') => 14      calc('10 - 4 - 3') => 3      calc('8 / 2 / 2') => 2      calc('42') => 42
 * Throws an Error (checked in this order):
 *  - 'Invalid expression'   if the text is not a number, or numbers separated by single operators
 *                           (e.g. '', '2 +', '+ 2', '2 + + 3', '2 3', '2 $ 3')
 *  - 'Division by zero'     if the expression divides by 0 (e.g. '5 / 0', '1 + 2 / 0')
 */
export function calc(expression: string): number {
  if (!/^\s*\d+(\s*[-+*/]\s*\d+)*\s*$/.test(expression)) {
    throw new Error('Invalid expression');
  }

  const tokens = expression.match(/\d+|[-+*/]/g) as string[];
  const values: number[] = [Number(tokens[0])];
  const ops: string[] = [];

  for (let i = 1; i < tokens.length; i += 2) {
    const op = tokens[i]!;
    const n = Number(tokens[i + 1]);
    const last = values.length - 1;
    if (op === '*') {
      values[last] = values[last]! * n;
    } else if (op === '/') {
      if (n === 0) {
        throw new Error('Division by zero');
      }
      values[last] = values[last]! / n;
    } else {
      ops.push(op);
      values.push(n);
    }
  }

  let result = values[0]!;
  ops.forEach((op, i) => {
    result = op === '+' ? result + values[i + 1]! : result - values[i + 1]!;
  });
  return result;
}
