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
// TODO: complete me!
return false;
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
// TODO: complete me!
return '';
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
// TODO: complete me!
return 0;
}
