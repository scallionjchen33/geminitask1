import { describe, test, expect } from 'vitest';
import { buildSchedule } from '../process';
import { SubmissionProfile } from '../util';

const words = Array.from({ length: 22 }, (_, i) => `w${i}`).join(' ');
const talk = (title: string, durationMins = 20, extra: Partial<SubmissionProfile> = {}): SubmissionProfile => ({
  title, abstract: words, speakerEmail: 'a@b.co', durationMins, topic: 'Backend', ...extra,
});

describe('buildSchedule()', () => {
  test('empty batch', () => {
    expect(buildSchedule([])).toStrictEqual({ accepted: [], rejected: [], totalMinutes: 0 });
  });

  test('accepts valid talks in input order and totals the minutes', () => {
    expect(buildSchedule([talk('First talk', 40), talk('Second talk', 20)])).toStrictEqual({
      accepted: [
        { title: 'First talk', durationMins: 40 },
        { title: 'Second talk', durationMins: 20 },
      ],
      rejected: [],
      totalMinutes: 60,
    });
  });

  test('rejected submissions give the validation message', () => {
    expect(buildSchedule([talk('Bad one', 45)])).toStrictEqual({
      accepted: [],
      rejected: [{ title: 'Bad one', reason: "Duration '45' not allowed; choose 20, 40 or 60." }],
      totalMinutes: 0,
    });
  });

  test('exactly 240 minutes fits', () => {
    const subs = [talk('Talk one', 60), talk('Talk two', 60), talk('Talk three', 60), talk('Talk four', 60)];
    const result = buildSchedule(subs);
    expect(result.accepted).toHaveLength(4);
    expect(result.totalMinutes).toBe(240);
  });

  test('a talk that would exceed 240 minutes is rejected as full', () => {
    const subs = [talk('Talk one', 60), talk('Talk two', 60), talk('Talk three', 60), talk('Talk four', 40), talk('Too much', 40)];
    const result = buildSchedule(subs);
    expect(result.totalMinutes).toBe(220);
    expect(result.rejected).toStrictEqual([{ title: 'Too much', reason: "Schedule full; 'Too much' does not fit." }]);
  });

  test('a shorter later talk can still fit after a longer one was rejected', () => {
    const subs = [talk('Talk one', 60), talk('Talk two', 60), talk('Talk three', 60), talk('Talk four', 40), talk('Too long', 60), talk('Small fit', 20)];
    const result = buildSchedule(subs);
    expect(result.accepted.map(t => t.title)).toStrictEqual(['Talk one', 'Talk two', 'Talk three', 'Talk four', 'Small fit']);
    expect(result.totalMinutes).toBe(240);
    expect(result.rejected.map(r => r.title)).toStrictEqual(['Too long']);
  });

  test('invalid talks never use up time', () => {
    const subs = [talk('Bad email', 60, { speakerEmail: 'nope' }), talk('Good talk', 60)];
    const result = buildSchedule(subs);
    expect(result.totalMinutes).toBe(60);
    expect(result.rejected[0]?.reason).toBe("Invalid speaker email 'nope'.");
  });

  test('incomplete submission is rejected with an undefined title and processing continues', () => {
    const result = buildSchedule([{ topic: 'DevOps' }, talk('After it')]);
    expect(result.accepted).toStrictEqual([{ title: 'After it', durationMins: 20 }]);
    expect(result.rejected[0]?.title).toBeUndefined();
    expect(result.rejected[0]?.reason)
      .toBe("Incomplete submission. Missing fields; 'abstract', 'durationMins', 'speakerEmail', 'title'.");
  });
});
