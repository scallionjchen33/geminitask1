import { describe, test, expect, beforeEach } from 'vitest';
import { clear, createLink, getLink, deleteLink, listLinks } from './links.ts';

const e = (code: string) => expect.objectContaining({ error: code });

beforeEach(() => {
  clear();
});

describe('createLink', () => {
  test('generated codes', () => {
    expect(createLink('amy', 'https://example.com')).toStrictEqual({ code: 'l1' });
    expect(createLink('amy', 'http://example.com/a')).toStrictEqual({ code: 'l2' });
  });
  test('custom alias', () => {
    expect(createLink('amy', 'https://example.com', 'my-link')).toStrictEqual({ code: 'my-link' });
  });
  test('a generated code skips codes taken by aliases', () => {
    for (let i = 0; i < 9; i++) {
      createLink('amy', 'https://example.com'); // l1 ... l9
    }
    createLink('amy', 'https://example.com', 'l10');
    expect(createLink('amy', 'https://example.com')).toStrictEqual({ code: 'l11' });
  });
  test.each([[undefined], ['']])('invalid owner %j', owner => {
    expect(createLink(owner, 'https://example.com')).toStrictEqual(e('INVALID_OWNER'));
  });
  test.each([[''], ['example.com'], ['ftp://example.com'], ['https://exa mple.com'], ['https://']])('invalid url %j', url => {
    expect(createLink('amy', url)).toStrictEqual(e('INVALID_URL'));
  });
  test.each([[''], ['ab'], ['has space'], ['UPPER'], ['a'.repeat(21)], ['under_score']])('invalid alias %j', alias => {
    expect(createLink('amy', 'https://example.com', alias)).toStrictEqual(e('INVALID_ALIAS'));
  });
  test('alias of exactly 3 and 20 characters is fine', () => {
    expect(createLink('amy', 'https://example.com', 'abc')).toStrictEqual({ code: 'abc' });
    expect(createLink('amy', 'https://example.com', 'a'.repeat(20))).toStrictEqual({ code: 'a'.repeat(20) });
  });
  test('alias taken (even by another owner)', () => {
    createLink('amy', 'https://example.com', 'taken');
    expect(createLink('bob', 'https://other.com', 'taken')).toStrictEqual(e('ALIAS_TAKEN'));
  });
  test('errors in order', () => {
    expect(createLink(undefined, 'nope', 'X')).toStrictEqual(e('INVALID_OWNER'));
    expect(createLink('amy', 'nope', 'X')).toStrictEqual(e('INVALID_URL'));
  });
});

describe('getLink', () => {
  test('counts clicks', () => {
    createLink('amy', 'https://example.com', 'abc');
    expect(getLink('abc')).toStrictEqual({ url: 'https://example.com', clicks: 1 });
    expect(getLink('abc')).toStrictEqual({ url: 'https://example.com', clicks: 2 });
  });
  test('unknown code', () => {
    expect(getLink('nope')).toStrictEqual(e('LINK_NOT_FOUND'));
  });
});

describe('deleteLink', () => {
  beforeEach(() => {
    createLink('amy', 'https://example.com', 'abc');
  });
  test('owner can delete', () => {
    expect(deleteLink('amy', 'abc')).toStrictEqual({});
    expect(getLink('abc')).toStrictEqual(e('LINK_NOT_FOUND'));
  });
  test('the alias is free again afterwards', () => {
    deleteLink('amy', 'abc');
    expect(createLink('bob', 'https://other.com', 'abc')).toStrictEqual({ code: 'abc' });
  });
  test('someone else cannot', () => {
    expect(deleteLink('bob', 'abc')).toStrictEqual(e('FORBIDDEN'));
  });
  test('unknown link', () => {
    expect(deleteLink('amy', 'zzz')).toStrictEqual(e('LINK_NOT_FOUND'));
  });
  test('invalid owner is reported first', () => {
    expect(deleteLink(undefined, 'zzz')).toStrictEqual(e('INVALID_OWNER'));
    expect(deleteLink('', 'abc')).toStrictEqual(e('INVALID_OWNER'));
  });
});

describe('listLinks', () => {
  beforeEach(() => {
    createLink('amy', 'https://a.com', 'bbb');
    createLink('amy', 'https://b.com', 'aaa');
    createLink('amy', 'https://c.com', 'ccc');
    createLink('bob', 'https://d.com', 'ddd');
    getLink('ccc');
    getLink('ccc');
    getLink('bbb');
  });
  test('default order is by code', () => {
    expect((listLinks('amy') as { links: { code: string }[] }).links.map(l => l.code)).toStrictEqual(['aaa', 'bbb', 'ccc']);
  });
  test('sorted by clicks, then code', () => {
    expect(listLinks('amy', 'clicks')).toStrictEqual({
      links: [
        { code: 'ccc', url: 'https://c.com', clicks: 2 },
        { code: 'bbb', url: 'https://a.com', clicks: 1 },
        { code: 'aaa', url: 'https://b.com', clicks: 0 },
      ],
    });
  });
  test('only the owner\'s links, and listing is not a click', () => {
    expect(listLinks('bob')).toStrictEqual({ links: [{ code: 'ddd', url: 'https://d.com', clicks: 0 }] });
    expect(listLinks('bob')).toStrictEqual({ links: [{ code: 'ddd', url: 'https://d.com', clicks: 0 }] });
  });
  test('an owner with no links', () => {
    expect(listLinks('cat')).toStrictEqual({ links: [] });
  });
  test('errors', () => {
    expect(listLinks(undefined)).toStrictEqual(e('INVALID_OWNER'));
    expect(listLinks('amy', 'newest')).toStrictEqual(e('INVALID_SORT'));
    expect(listLinks(undefined, 'newest')).toStrictEqual(e('INVALID_OWNER'));
  });
});
