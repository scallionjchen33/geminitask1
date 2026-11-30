///////////////////////////////////////////////////////////////////////////////
// Interfaces
///////////////////////////////////////////////////////////////////////////////

// One person's rating (1 to 5) for one survey question
export interface Answer {
  respondent: string;
  question: string;
  rating: number;
}

export interface RankedQuestion {
  question: string;
  average: number;
}

///////////////////////////////////////////////////////////////////////////////
// Functions
///////////////////////////////////////////////////////////////////////////////

/**
 * The average rating of each question, rounded to 1 decimal place.
 * Questions with no answers do not appear in the result.
 */
export function averageByQuestion(answers: Answer[]): Record<string, number> {
  const sums: Record<string, { total: number, count: number }> = {};
  for (const a of answers) {
    const entry = sums[a.question] ?? { total: 0, count: 0 };
    entry.total += a.rating;
    entry.count += 1;
    sums[a.question] = entry;
  }

  const averages: Record<string, number> = {};
  for (const question of Object.keys(sums)) {
    const { total, count } = sums[question]!;
    averages[question] = Math.round((total / count) * 10) / 10;
  }
  return averages;
}

/**
 * Ranks the questions from highest average to lowest, using the ROUNDED averages
 * from averageByQuestion. Questions with the same rounded average are ordered A-Z.
 */
export function rankQuestions(answers: Answer[]): RankedQuestion[] {
  const averages = averageByQuestion(answers);
  return Object.keys(averages)
    .map(question => ({ question, average: averages[question]! }))
    .sort((a, b) => b.average - a.average || a.question.localeCompare(b.question));
}

/**
 * How many people gave each rating for one question. The result always has 5 numbers:
 * index 0 is the number of 1s, index 1 the number of 2s ... index 4 the number of 5s.
 * Answers with a rating outside 1-5 (or not a whole number) are ignored.
 * An unknown question gives [0, 0, 0, 0, 0].
 */
export function distribution(answers: Answer[], question: string): number[] {
  const counts = [0, 0, 0, 0, 0];
  for (const a of answers) {
    if (a.question === question && Number.isInteger(a.rating) && a.rating >= 1 && a.rating <= 5) {
      counts[a.rating - 1] = (counts[a.rating - 1] ?? 0) + 1;
    }
  }
  return counts;
}
