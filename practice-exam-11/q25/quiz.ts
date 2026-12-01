///////////////////////////////////////////////////////////////////////////////
// Types
///////////////////////////////////////////////////////////////////////////////

export interface Question {
  text: string;
  options: string[];
  answer: number; // index into options
}

export interface Quiz {
  quizId: number;
  title: string;
  questions: Question[];
}

export interface Attempt {
  attemptId: number;
  quizId: number;
  name: string;
  score: number;
}

export interface ErrorObject {
  error: string;
  message: string;
}

// TODO: add any additional interfaces here!

///////////////////////////////////////////////////////////////////////////////
// Data and helpers (done for you)
///////////////////////////////////////////////////////////////////////////////

let quizzes: Quiz[] = [];
let attempts: Attempt[] = [];
let nextQuizId = 1;
let nextAttemptId = 1;

const DEFAULT_LIMIT = 3;
const MAX_LIMIT = 10;

const err = (error: string, message: string): ErrorObject => ({ error, message });

const isNonEmptyString = (value: unknown): boolean => typeof value === 'string' && value !== '';

const findQuiz = (quizId: number): Quiz | undefined => quizzes.find(q => q.quizId === quizId);

///////////////////////////////////////////////////////////////////////////////
// Functions
///////////////////////////////////////////////////////////////////////////////

export function clear(): Record<string, never> {
  quizzes = [];
  attempts = [];
  nextQuizId = 1;
  nextAttemptId = 1;
  return {};
}

/**
 * Creates a quiz. Errors (in this order):
 *  - INVALID_TITLE      title is not a non-empty string
 *  - INVALID_QUESTIONS  `questions` is not an array, is empty, or any question has: empty text, fewer than 2
 *                       options (every option must be a non-empty string), or an `answer` that is not a whole
 *                       number index into its options
 */
export function createQuiz(title: string, questions: Question[]): { quizId: number } | ErrorObject {
// TODO: complete me!
return { quizId: -1 };
}

/**
 * Returns the quiz for a player to read: its title and each question's text and options.
 * The correct answers must NOT be included. Errors: QUIZ_NOT_FOUND
 */
export function getQuiz(quizId: number): { quizId: number, title: string, questions: { text: string, options: string[] }[] } | ErrorObject {
// TODO: complete me!
return { quizId: -1, title: '', questions: [] };
}

/**
 * Records one attempt. `answers[i]` is the index of the option chosen for question i. The score is the
 * number of correct answers and `total` is the number of questions.
 * Errors (in this order): QUIZ_NOT_FOUND, INVALID_NAME (not a non-empty string), INVALID_ANSWERS (not an array,
 * the wrong length, or an entry that is not a whole number index into that question's options),
 * ATTEMPT_EXISTS (this name has already attempted this quiz - names are case-sensitive)
 */
export function attemptQuiz(quizId: number, name: string, answers: number[]): { attemptId: number, score: number, total: number } | ErrorObject {
// TODO: complete me!
return { attemptId: -1, score: -1, total: -1 };
}

/**
 * The best attempts for a quiz: highest score first, then the earlier attempt first (lower attemptId).
 * `limit` (default DEFAULT_LIMIT) says how many entries to return.
 * Errors (in this order): QUIZ_NOT_FOUND, INVALID_LIMIT (not a whole number from 1 to MAX_LIMIT)
 */
export function leaderboard(quizId: number, limit?: number): { entries: { name: string, score: number }[] } | ErrorObject {
// TODO: complete me!
return { entries: [] };
}
