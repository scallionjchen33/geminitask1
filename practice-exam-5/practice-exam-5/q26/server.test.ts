import { test, expect } from 'vitest';
import request from 'sync-request-curl';
import config from './config.json' with { type: 'json' };
import { ItemType, Member } from './fines.ts';

const SERVER_URL = `${config.url}:${config.port}`;

const wrap = (res: { statusCode: number | string, getJSON: () => any }) => ({
  status: res.statusCode as number,
  body: res.getJSON(),
});

function req(itemType: ItemType, daysLate: number, member: Member) {
    return wrap(request('POST', SERVER_URL + '/fine/calculate', {json: {itemType, daysLate, member} }))
}

test('invalid days late', () => {
    const res = req('book', NaN, {tier: 'standard', hasWaiver: true});
    expect(res.body).toStrictEqual({ error: 'Invalid number of days late' });
})
test('invalid days late', () => {
    const res = req('book', -1, {tier: 'standard', hasWaiver: true});
    expect(res.body).toStrictEqual({ error: 'Invalid number of days late' });
})

test('0fines', () => {
    const res = req('book', 0, {tier: 'standard', hasWaiver: false});
    expect(res.body).toStrictEqual({ fine: 0 });
})
test('0fines', () => {
    const res = req('book', 12, {tier: 'standard', hasWaiver: true});
    expect(res.body).toStrictEqual({ fine: 0 });
})

test('rates', () => {
    const res = req('book', 1, {tier: 'standard', hasWaiver: false});
    expect(res.body).toStrictEqual({ fine:expect.any(Number) });
})
test('rates', () => {
    const res = req('dvd', 1, {tier: 'standard', hasWaiver: false});
    expect(res.body).toStrictEqual({ fine: expect.any(Number) });
})
test('rates', () => {
    const res = req('laptop', 1, {tier: 'standard', hasWaiver: false});
    expect(res.body).toStrictEqual({ fine: expect.any(Number) });
})
test('rates with premin', () => {
    const res = req('book', 1, {tier: 'premium', hasWaiver: false});
    expect(res.body).toStrictEqual({ fine: expect.any(Number) });
})

test('cap', () => {
    const res = req('book', 1000, {tier: 'standard', hasWaiver: false});
    expect(res.body).toStrictEqual({ fine: expect.any(Number) });
})
test('cap', () => {
    const res = req('laptop', 1000, {tier: 'standard', hasWaiver: false});
    expect(res.body).toStrictEqual({ fine: expect.any(Number) });
})