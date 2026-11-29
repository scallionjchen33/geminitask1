import { test, describe, expect} from 'vitest';
import request from 'sync-request-curl';
import config from './config.json' with { type: 'json' };
import { Parcel } from './parcel.ts';

const SERVER_URL = `${config.url}:${config.port}`;


const wrap = (res: { statusCode: number | string, getJSON: () => any }) => ({
  status: res.statusCode as number,
  body: res.getJSON(),
});

const parcel = (parcel:Parcel) => {
    return wrap(request('POST', SERVER_URL + '/parcel/quote', { json: { parcel } }));
}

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
        let result = parcel(weightfail);
        expect(result.body).toStrictEqual({ status: 'rejected', reason: 'Invalid weight or dimensions' });
    })
    test('volume', () => {
        const volfail = {...sampleParcel, widthCm:0};
        let result = parcel(volfail);
        expect(result.body).toStrictEqual({ status: 'rejected', reason: 'Invalid weight or dimensions' });
    })
})
test('weightlimit', () => {
    const weightfail = {...sampleParcel, weightKg: 31};
    let result = parcel(weightfail);
    expect(result.body).toStrictEqual({ status: 'rejected', reason: 'Parcel too heavy' });
})
test('sizelimit', () => {
    const volfail = {...sampleParcel, lengthCm: 151};
    let result = parcel(volfail);
    expect(result.body).toStrictEqual({ status: 'rejected', reason: 'Parcel too large' })
})
test('exp is dom only', () => {
    const expfail:Parcel = {...sampleParcel, destination: 'international', express: true};
    let result = parcel(expfail);
    expect(result.body).toStrictEqual({ status: 'rejected', reason: 'Express not available internationally' })
})
test('1', () => {
    const weightfail = {...sampleParcel, weightKg: 11};
    let result = parcel(weightfail);
    expect(result.body).toStrictEqual({ status: 'ok', price: expect.any(Number) });
})
test('1', () => {
    const weightfail = {...sampleParcel, weightKg: 6};
    let result = parcel(weightfail);
    expect(result.body).toStrictEqual({ status: 'ok', price: expect.any(Number) });
})
test('1', () => {
    const weightfail = {...sampleParcel,   lengthCm: 100,
  widthCm: 100,
  heightCm: 100};
    let result = parcel(weightfail);
    expect(result.body).toStrictEqual({ status: 'ok', price: expect.any(Number) });
})
test('1', () => {
    const weightfail = {...sampleParcel, fragile: true};
    let result = parcel(weightfail);
    expect(result.body).toStrictEqual({ status: 'ok', price: expect.any(Number) });
})
test('1', () => {
    const weightfail = {...sampleParcel, express: true};
    let result = parcel(weightfail);
    expect(result.body).toStrictEqual({ status: 'ok', price: expect.any(Number) });
})
test('1', () => {
    const weightfail:Parcel = {...sampleParcel, destination:"international", fragile: true};
    let result = parcel(weightfail);
    expect(result.body).toStrictEqual({ status: 'ok', price: expect.any(Number) });
})
