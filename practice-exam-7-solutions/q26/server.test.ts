import { describe, test, expect } from 'vitest';
import request from 'sync-request-curl';
import config from './config.json' with { type: 'json' };

const SERVER_URL = `${config.url}:${config.port}`;

const evaluate = (expression: string) => {
  const res = request('POST', SERVER_URL + '/rpn/evaluate', { json: { expression } });
  return { status: res.statusCode, body: res.getJSON() };
};

describe('POST /rpn/evaluate', () => {
  test.each([
    ['add', '3 4 +', 7],
    ['subtract', '10 4 -', 6],
    ['multiply', '2 5 *', 10],
    ['divide', '8 2 /', 4],
    ['decimals', '3.5 2 *', 7],
    ['negative', '-3 2 +', -1],
    ['long', '  5 1 2 +   4 * + ', 17],
  ])('%s', (_name, expression, result) => {
    expect(evaluate(expression)).toStrictEqual({ status: 200, body: { result } });
  });

  test.each([
    ['division by zero', '1 0 /', 'Division by zero'],
    ['not enough operands', '1 +', 'Not enough operands'],
    ['unknown token', '1 2 x', "Unknown token 'x'"],
    ['leftover values', '1 2', 'Malformed expression'],
    ['empty', '', 'Malformed expression'],
  ])('error: %s', (_name, expression, error) => {
    expect(evaluate(expression)).toStrictEqual({ status: 400, body: { error } });
  });
});
