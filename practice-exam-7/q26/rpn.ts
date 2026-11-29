///////////////////////////////////////////////////////////////////////////////
// Reverse Polish Notation (RPN) calculator
//
// In RPN the operator comes AFTER its operands, e.g. "3 4 +" means 3 + 4 and
// "5 1 2 + 4 * +" means 5 + ((1 + 2) * 4).
///////////////////////////////////////////////////////////////////////////////

const exampleExpression = '3 4 +';

export function evaluateRpn(expression: string): number {
  const tokens = expression.split(' ').filter(t => t !== '');
  const stack: number[] = [];

  for (const token of tokens) {
    // A number (optionally negative and/or with decimals) goes on the stack
    if (/^-?[0-9]+(\.[0-9]+)?$/.test(token)) {
      stack.push(Number(token));
      continue;
    }

    if (!['+', '-', '*', '/'].includes(token)) {
      throw new Error(`Unknown token '${token}'`);
    }

    if (stack.length < 2) {
      throw new Error('Not enough operands');
    }

    const b = stack.pop() as number;
    const a = stack.pop() as number;

    switch (token) {
      case '+':
        stack.push(a + b);
        break;
      case '-':
        stack.push(a - b);
        break;
      case '*':
        stack.push(a * b);
        break;
      case '/':
        if (b === 0) {
          throw new Error('Division by zero');
        }
        stack.push(a / b);
        break;
    }
  }

  // A well-formed expression leaves exactly one value
  if (stack.length !== 1) {
    throw new Error('Malformed expression');
  }

  return stack[0] as number;
}
