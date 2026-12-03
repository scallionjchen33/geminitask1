import { describe, test, expect } from 'vitest';
import { isValidIsbn10, parseLoan, parseLoans } from './loans';

describe('isValidIsbn10', () => {
  test.each(['0306406152', '0-306-40615-2', '080442957X'])('valid %s', s => {
    expect(isValidIsbn10(s)).toStrictEqual(true);
  });
  test.each(['0306406153', '12345', '03064061X2', 'abcdefghij', '', '03064061520'])('invalid %s', s => {
    expect(isValidIsbn10(s)).toStrictEqual(false);
  });
});

describe('parseLoan', () => {
  test('valid', () => {
    expect(parseLoan('0306406152,M0042,2025-03-31')).toStrictEqual({
      isbn: '0306406152', memberId: 'M0042', due: { year: 2025, month: 3, day: 31 },
    });
  });
  test('trims and strips hyphens, leap day', () => {
    expect(parseLoan(' 0-306-40615-2 , M1234 , 2024-02-29 ')).toStrictEqual({
      isbn: '0306406152', memberId: 'M1234', due: { year: 2024, month: 2, day: 29 },
    });
  });
  test.each(['a,b', 'a,b,c,d', ''])('wrong field count %j', s => {
    expect(() => parseLoan(s)).toThrow('Expected 3 fields');
  });
  test('bad isbn', () => {
    expect(() => parseLoan('0306406153,M0042,2025-03-31')).toThrow('Invalid ISBN');
  });
  test.each(['X0042', 'M042', 'M00420', 'm0042'])('bad member %s', id => {
    expect(() => parseLoan(`0306406152,${id},2025-03-31`)).toThrow('Invalid member ID');
  });
  test.each(['2023-02-29', '2025-13-01', '2025-00-10', '2025-04-31', '2025-3-1', '31-03-2025', '1900-02-29'])(
    'bad date %s', d => {
      expect(() => parseLoan(`0306406152,M0042,${d}`)).toThrow('Invalid date');
    });
  test('2000 is a leap year', () => {
    expect(parseLoan('0306406152,M0042,2000-02-29').due).toStrictEqual({ year: 2000, month: 2, day: 29 });
  });
  test('checks in order: isbn before member', () => {
    expect(() => parseLoan('bad,bad,bad')).toThrow('Invalid ISBN');
  });
});

describe('parseLoans', () => {
  test('empty', () => {
    expect(parseLoans('')).toStrictEqual({ loans: [], errors: [] });
  });
  test('mixed block', () => {
    const text = [
      '# loans',
      '0306406152,M0042,2025-03-31',
      '',
      '080442957X,M1234,2024-02-29',
      'bad line',
      '0-306-40615-2,M0042,2025-04-01',
      '0306406153,M0001,2025-01-01',
      '   # indented comment',
    ].join('\n');
    expect(parseLoans(text)).toStrictEqual({
      loans: [
        { isbn: '0306406152', memberId: 'M0042', due: { year: 2025, month: 3, day: 31 } },
        { isbn: '080442957X', memberId: 'M1234', due: { year: 2024, month: 2, day: 29 } },
      ],
      errors: [
        'Line 5: Expected 3 fields',
        'Line 6: Duplicate loan',
        'Line 7: Invalid ISBN',
      ],
    });
  });
  test('same book, different member is not a duplicate', () => {
    const r = parseLoans('0306406152,M0042,2025-03-31\n0306406152,M0043,2025-03-31');
    expect(r.loans.length).toStrictEqual(2);
    expect(r.errors).toStrictEqual([]);
  });
});
