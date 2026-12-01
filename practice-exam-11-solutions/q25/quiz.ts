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
  if (!isNonEmptyString(title)) {
    return err('INVALID_TITLE', 'Title cannot be empty');
  }
  const valid = Array.isArray(questions) && questions.length > 0 && questions.every(q =>
    isNonEmptyString(q.text) &&
    Array.isArray(q.options) &&
    q.options.length >= 2 &&
    q.options.every(isNonEmptyString) &&
    Number.isInteger(q.answer) &&
    q.answer >= 0 &&
    q.answer < q.options.length
  );
  if (!valid) {
    return err('INVALID_QUESTIONS', 'Questions are not valid');
  }

  const quiz: Quiz = {
    quizId: nextQuizId++,
    title,
    questions: questions.map(q => ({ text: q.text, options: [...q.options], answer: q.answer })),
  };
  quizzes.push(quiz);
  return { quizId: quiz.quizId };
}

/**
 * Returns the quiz for a player to read: its title and each question's text and options.
 * The correct answers must NOT be included. Errors: QUIZ_NOT_FOUND
 */
export function getQuiz(quizId: number): { quizId: number, title: string, questions: { text: string, options: string[] }[] } | ErrorObject {
  const quiz = findQuiz(quizId);
  if (!quiz) {
    return err('QUIZ_NOT_FOUND', 'Quiz does not exist');
  }
  return {
    quizId: quiz.quizId,
    title: quiz.title,
    questions: quiz.questions.map(q => ({ text: q.text, options: q.options })),
  };
}

/**
 * Records one attempt. `answers[i]` is the index of the option chosen for question i. The score is the
 * number of correct answers and `total` is the number of questions.
 * Errors (in this order): QUIZ_NOT_FOUND, INVALID_NAME (not a non-empty string), INVALID_ANSWERS (not an array,
 * the wrong length, or an entry that is not a whole number index into that question's options),
 * ATTEMPT_EXISTS (this name has already attempted this quiz - names are case-sensitive)
 */
export function attemptQuiz(quizId: number, name: string, answers: number[]): { attemptId: number, score: number, total: number } | ErrorObject {
  const quiz = findQuiz(quizId);
  if (!quiz) {
    return err('QUIZ_NOT_FOUND', 'Quiz does not exist');
  }
  if (!isNonEmptyString(name)) {
    return err('INVALID_NAME', 'Name cannot be empty');
  }
  const validAnswers = Array.isArray(answers) &&
    answers.length === quiz.questions.length &&
    answers.every((a, i) => Number.isInteger(a) && a >= 0 && a < quiz.questions[i]!.options.length);
  if (!validAnswers) {
    return err('INVALID_ANSWERS', 'Answers do not match the quiz');
  }
  if (attempts.some(a => a.quizId === quizId && a.name === name)) {
    return err('ATTEMPT_EXISTS', 'This name has already attempted the quiz');
  }

  const score = answers.filter((a, i) => a === quiz.questions[i]!.answer).length;
  const attempt: Attempt = { attemptId: nextAttemptId++, quizId, name, score };
  attempts.push(attempt);
  return { attemptId: attempt.attemptId, score, total: quiz.questions.length };
}

/**
 * The best attempts for a quiz: highest score first, then the earlier attempt first (lower attemptId).
 * `limit` (default DEFAULT_LIMIT) says how many entries to return.
 * Errors (in this order): QUIZ_NOT_FOUND, INVALID_LIMIT (not a whole number from 1 to MAX_LIMIT)
 */
export function leaderboard(quizId: number, limit?: number): { entries: { name: string, score: number }[] } | ErrorObject {
  if (!findQuiz(quizId)) {
    return err('QUIZ_NOT_FOUND', 'Quiz does not exist');
  }
  const count = limit ?? DEFAULT_LIMIT;
  if (!Number.isInteger(count) || count < 1 || count > MAX_LIMIT) {
    return err('INVALID_LIMIT', 'limit must be a whole number from 1 to 10');
  }

  const entries = attempts
    .filter(a => a.quizId === quizId)
    .sort((a, b) => b.score - a.score || a.attemptId - b.attemptId)
    .slice(0, count)
    .map(a => ({ name: a.name, score: a.score }));
  return { entries };
}
