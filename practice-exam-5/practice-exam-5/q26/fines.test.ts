import { expect, test } from 'vitest';
import { calculateFine } from './fines.ts';


test('invalid days late', () => {
    const res = calculateFine('book', NaN, {tier: 'standard', hasWaiver: true});
    expect(res).toStrictEqual({ error: 'Invalid number of days late' });
})
test('invalid days late', () => {
    const res = calculateFine('book', -1, {tier: 'standard', hasWaiver: true});
    expect(res).toStrictEqual({ error: 'Invalid number of days late' });
})

test('0fines', () => {
    const res = calculateFine('book', 0, {tier: 'standard', hasWaiver: false});
    expect(res).toStrictEqual({ fine: 0 });
})
test('0fines', () => {
    const res = calculateFine('book', 12, {tier: 'standard', hasWaiver: true});
    expect(res).toStrictEqual({ fine: 0 });
})

test('rates', () => {
    const res = calculateFine('book', 1, {tier: 'standard', hasWaiver: false});
    expect(res).toStrictEqual({ fine:expect.any(Number) });
})
test('rates', () => {
    const res = calculateFine('dvd', 1, {tier: 'standard', hasWaiver: false});
    expect(res).toStrictEqual({ fine: expect.any(Number) });
})
test('rates', () => {
    const res = calculateFine('laptop', 1, {tier: 'standard', hasWaiver: false});
    expect(res).toStrictEqual({ fine: expect.any(Number) });
})
test('rates with premin', () => {
    const res = calculateFine('book', 1, {tier: 'premium', hasWaiver: false});
    expect(res).toStrictEqual({ fine: expect.any(Number) });
})

test('cap', () => {
    const res = calculateFine('book', 1000, {tier: 'standard', hasWaiver: false});
    expect(res).toStrictEqual({ fine: expect.any(Number) });
})
test('cap', () => {
    const res = calculateFine('laptop', 1000, {tier: 'standard', hasWaiver: false});
    expect(res).toStrictEqual({ fine: expect.any(Number) });
})