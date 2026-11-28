import { describe, test, expect } from 'vitest';
import { SubmissionProfile } from '../util';
import { validateSubmission } from '../validate';

const words = (n: number) => Array.from({ length: n }, (_, i) => `word${i}`).join(' ');

describe('validateSubmission', () => {
  const base: SubmissionProfile = {
    title: 'Testing with Vitest',
    abstract: words(25),
    speakerEmail: 'speaker@conf.org',
    durationMins: 40,
    topic: 'Frontend',
  };

  test('success - meets all requirements', () => {
    expect(validateSubmission(base)).toBe('Submission accepted.');
  });

  test('success - boundary values', () => {
    expect(validateSubmission({ ...base, title: 'abcde', abstract: words(20), durationMins: 20 }))
      .toBe('Submission accepted.');
    expect(validateSubmission({ ...base, title: 'x'.repeat(60), durationMins: 60 }))
      .toBe('Submission accepted.');
  });

  test('extra spaces in the abstract do not inflate the word count', () => {
    expect(() => validateSubmission({ ...base, abstract: words(19).replace(/ /g, '   ') }))
      .toThrow("Abstract has '19' words; minimum is 20.");
  });

  test.each(['abcd', 'x'.repeat(61), ''])('error - title "%s" wrong length', (title) => {
    expect(() => validateSubmission({ ...base, title }))
      .toThrow(`Title '${title}' must be 5-60 characters.`);
  });

  test.each(['nope', 'a@b', 'a b@c.com', ''])('error - bad email "%s"', (speakerEmail) => {
    expect(() => validateSubmission({ ...base, speakerEmail }))
      .toThrow(`Invalid speaker email '${speakerEmail}'.`);
  });

  test('error - abstract too short', () => {
    expect(() => validateSubmission({ ...base, abstract: words(5) }))
      .toThrow("Abstract has '5' words; minimum is 20.");
  });

  test('error - empty abstract has 0 words', () => {
    expect(() => validateSubmission({ ...base, abstract: '' }))
      .toThrow("Abstract has '0' words; minimum is 20.");
  });

  test.each([0, 30, 45, 90])('error - duration %s not allowed', (durationMins) => {
    expect(() => validateSubmission({ ...base, durationMins }))
      .toThrow(`Duration '${durationMins}' not allowed; choose 20, 40 or 60.`);
  });

  test('error - one missing field', () => {
    const { topic, ...rest } = base;
    expect(() => validateSubmission(rest)).toThrow("Incomplete submission. Missing fields; 'topic'.");
  });

  test('error - all fields missing, alphabetised', () => {
    expect(() => validateSubmission({}))
      .toThrow("Incomplete submission. Missing fields; 'abstract', 'durationMins', 'speakerEmail', 'title', 'topic'.");
  });

  test('error order - missing, title, email, abstract, duration', () => {
    const bad: SubmissionProfile = { title: 'a', abstract: '', speakerEmail: 'bad', durationMins: 5, topic: 'DevOps' };
    expect(() => validateSubmission(bad)).toThrow("Title 'a' must be 5-60 characters.");
    expect(() => validateSubmission({ ...bad, title: 'abcde' })).toThrow("Invalid speaker email 'bad'.");
    expect(() => validateSubmission({ ...bad, title: 'abcde', speakerEmail: 'a@b.co' }))
      .toThrow("Abstract has '0' words; minimum is 20.");
    expect(() => validateSubmission({ ...bad, title: 'abcde', speakerEmail: 'a@b.co', abstract: words(20) }))
      .toThrow("Duration '5' not allowed; choose 20, 40 or 60.");
  });
});
