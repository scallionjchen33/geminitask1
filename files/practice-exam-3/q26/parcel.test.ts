import { describe, expect, test } from 'vitest';
import { Parcel, quoteParcel } from './parcel.js';

const sampleParcel: Parcel = {
  weightKg: 2,
  lengthCm: 30,
  widthCm: 20,
  heightCm: 10,
  destination: 'domestic',
  express: false,
  fragile: false,
};

describe('basic valid fail', () => {
    test('weight', () => {
        const weightfail = {...sampleParcel, weightKg: 0};
        let result = quoteParcel(weightfail);
        expect(result).toStrictEqual({ status: 'rejected', reason: 'Invalid weight or dimensions' });
    })
    test('volume', () => {
        const volfail = {...sampleParcel, widthCm:0};
        let result = quoteParcel(volfail);
        expect(result).toStrictEqual({ status: 'rejected', reason: 'Invalid weight or dimensions' });
    })
})
test('weightlimit', () => {
    const weightfail = {...sampleParcel, weightKg: 31};
    let result = quoteParcel(weightfail);
    expect(result).toStrictEqual({ status: 'rejected', reason: 'Parcel too heavy' });
})
test('sizelimit', () => {
    const volfail = {...sampleParcel, lengthCm: 151};
    let result = quoteParcel(volfail);
    expect(result).toStrictEqual({ status: 'rejected', reason: 'Parcel too large' })
})
test('exp is dom only', () => {
    const expfail:Parcel = {...sampleParcel, destination: 'international', express: true};
    let result = quoteParcel(expfail);
    expect(result).toStrictEqual({ status: 'rejected', reason: 'Express not available internationally' })
})
test('1', () => {
    const weightfail = {...sampleParcel, weightKg: 11};
    let result = quoteParcel(weightfail);
    expect(result).toStrictEqual({ status: 'ok', price: expect.any(Number) });
})
test('1', () => {
    const weightfail = {...sampleParcel, weightKg: 6};
    let result = quoteParcel(weightfail);
    expect(result).toStrictEqual({ status: 'ok', price: expect.any(Number) });
})
test('1', () => {
    const weightfail = {...sampleParcel,   lengthCm: 100,
  widthCm: 100,
  heightCm: 100};
    let result = quoteParcel(weightfail);
    expect(result).toStrictEqual({ status: 'ok', price: expect.any(Number) });
})
test('1', () => {
    const weightfail = {...sampleParcel, fragile: true};
    let result = quoteParcel(weightfail);
    expect(result).toStrictEqual({ status: 'ok', price: expect.any(Number) });
})
test('1', () => {
    const weightfail = {...sampleParcel, express: true};
    let result = quoteParcel(weightfail);
    expect(result).toStrictEqual({ status: 'ok', price: expect.any(Number) });
})
test('1', () => {
    const weightfail:Parcel = {...sampleParcel, destination:"international", fragile: true};
    let result = quoteParcel(weightfail);
    expect(result).toStrictEqual({ status: 'ok', price: expect.any(Number) });
})
