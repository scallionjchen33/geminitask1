# COMP1531 Practice Exam 9

**Time allowed:** 3 hours (+ 10 min reading) | **Total:** 110 marks

| Section | Questions | Marks |
|---|---|---|
| Multiple choice | 1 – 15 | 15 |
| Short answer | 16 – 20 | 21 |
| Coding | 21 – 26 | 64 |
| API design | 27 | 10 |

---

## Single-Select
In `mcq.md`, write the answer you believe to be correct next to the question. For example: `# 1. A`

**1.** What is printed?
```js
const out = ['a', 'b', 'c'].map((x, i) => x + i).join('-');
console.log(out);
```
- A) `a-b-c`
- B) `a1-b2-c3`
- C) `0a-1b-2c`
- D) `a0-b1-c2`

**2.** What is printed?
```js
const { a, ...rest } = { a: 1, b: 2, c: 3 };
console.log(rest);
```
- A) `{ a: 1 }`
- B) `{ b: 2, c: 3 }`
- C) `[2, 3]`
- D) `undefined`

**3.** Why does `x.toUpperCase()` type-check inside the `if`?
```ts
function shout(x: string | number) {
  if (typeof x === 'string') {
    return x.toUpperCase();
  }
  return x.toFixed(1);
}
```
- A) TypeScript narrows `x` to `string` inside that branch
- B) `toUpperCase` exists on both strings and numbers
- C) `x` is secretly of type `any`
- D) The compiler runs the check when the program executes

**4.** A client sends a valid session token, but the user's role is not allowed to delete other users. Which status code is the best fit?
- A) `400`
- B) `401`
- C) `403`
- D) `404`

**5.** What is a merge request mainly used for?
- A) Deleting a branch from the remote
- B) Downloading a copy of the repository
- C) Proposing changes so they can be reviewed (and checked by CI) before being merged into another branch
- D) Making the repository private

**6.** In Scrum, who is responsible for ordering the product backlog?
- A) The Scrum Master
- B) The Product Owner
- C) The newest developer
- D) The customer's manager, during the retrospective

**7.** Which project is the best fit for a Waterfall approach?
- A) A startup app where the product idea may change every few weeks
- B) A game where players' feedback decides the next feature
- C) A prototype to explore what users might want
- D) A controller for a medical device with a fixed, regulated specification

**8.** A test creates a user, logs in, creates an order and then checks the order list through the real routes. What kind of test is this?
- A) An integration test
- B) A unit test
- C) A static check
- D) A usability test

**9.** Which is an example of **accidental** complexity?
- A) A business rule that refunds are only allowed within 30 days
- B) The fact that an order can be in several states
- C) Writing your own sorting routine when the language already provides one
- D) Needing to calculate tax for each country

**10.** A server saves its data to disk at the end of every route that changes it, instead of only when it shuts down. What is the main benefit?
- A) It makes the server respond faster
- B) The data is not lost if the server crashes
- C) Clients no longer need to authenticate
- D) The data no longer needs a schema

**11.** What does the YAGNI principle tell you?
- A) Don't build features until they are actually needed
- B) Always repeat code so each file is independent
- C) Every function should be at least 50 lines
- D) Never write comments

**12.** Which of these is **dynamic** verification?
- A) The TypeScript compiler checking types
- B) A linter flagging an unused variable
- C) A teammate reading your code in a review
- D) Running a test suite

## Multi-Select
In `mcq.md`, write all options that are correct. It may be the case that no options are correct, or all options are correct. For example: `# 13. A B C` — or leave it blank if none are correct.

**13.** Multi-Select — Which of these are part of the Agile Manifesto's "we value X over Y"?
- A) Working software over comprehensive documentation
- B) Responding to change over following a plan
- C) Comprehensive documentation over working software
- D) Individuals and interactions over processes and tools
- E) Contract negotiation over customer collaboration

**14.** Multi-Select — Which statements about storing passwords are true?
- A) A hash function is one-way: you can't compute the password from the hash
- B) A salt must be kept secret and must never be stored in the database
- C) Hashing the same input (with the same salt) always gives the same hash
- D) A hashed password can be decrypted by the server when a user forgets it
- E) Storing plain-text passwords is fine if the database is private

**15.** Multi-Select — Which of these are **functional** requirements?
- A) Users can reset their password
- B) Pages load within one second
- C) Teachers can export grades
- D) The system is available 99.9% of the time
- E) The system stores each submission with a timestamp

---

## 16. Agile Requirements (4 marks)
A university wants a feature that lets students **request an extension** on an assignment. In `q16.md`:
- a) Write a user story in the standard form ("As a … I want … so that …"). **(1 mark)**
- b) Write **three** testable acceptance criteria in Given / When / Then form. **(2 marks)**
- c) Write one **measurable** non-functional requirement for this feature and say which category it belongs to. **(1 mark)**

## 17. Behavioural Modelling (4 marks)
A library loan behaves like this: a loan starts as **active** when a book is borrowed. An active loan can be **renewed** (it stays active, but only once — a second renewal is refused). If the due date passes while it is active it becomes **overdue**. An overdue loan can be **returned** (late), and an active loan can be **returned**. Returned loans are finished.

In `q17.md`:
- a) Draw a state diagram (Mermaid or ASCII) with the states, the events on the transitions, and the start and end points. **(3 marks)**
- b) Is this a structural or a behavioural model? Name one thing it can show that a class diagram cannot. **(1 mark)**

## 18. Git Workflow (4 marks)
You are working on a team repository. You want to add a feature on a new branch called `feature/search`, and then get it into `main`.

In `q18.md`:
- a) Give the git commands, in order, to create and switch to the branch, record your work (one file, `search.ts`) in a commit, and publish the branch to GitLab. **(2 marks)**
- b) While merging, git reports a **merge conflict** in `search.ts`. Explain what that means and how you would resolve it. **(2 marks)**

## 19. Authentication Tokens (4 marks)
A server creates a session token like this:

`token = base64(userId) + '.' + HMAC_SHA256(SERVER_SECRET, userId)`

On each request it splits the token, recomputes the HMAC of the `userId` and checks that it matches the second part. In `q19.md`:
- a) Why use an HMAC with a secret instead of a plain hash such as `SHA256(userId)`? **(1 mark)**
- b) An attacker changes the `userId` in their token from `7` to `1` (an admin). What happens, and why? **(1 mark)**
- c) For each situation say whether it is an **authentication** or an **authorisation** failure, and name the usual status code: (i) the token's signature doesn't match; (ii) a valid student token is used on an admin-only route. **(2 marks)**

## 20. Exceptions (5 marks)
```js
function risky(n) {
  try {
    console.log('A');
    if (n < 0) {
      throw new Error('negative');
    }
    console.log('B');
    return n;
  } catch (e) {
    console.log('C');
    return -1;
  } finally {
    console.log('D');
  }
}

console.log(risky(-5));
console.log(risky(2));
```
In `q20.md`:
- a) What is printed, in order? **(2 marks)**
- b) `getAge` is written in the "easier to ask forgiveness" style. Rewrite it in the "look before you leap" style. **(1 mark)**
- c) Give one situation where throwing an exception is the better design, and one where returning an error object is better. **(2 marks)**

---

## 21. Small Functions (10 marks)
Complete the functions in `q21/assorted.js`. Do NOT modify function prototypes.

| Function | Marks |
|---|---|
| `capitalizeWords(str)` — capitalise each word, tidy the spaces | 2 |
| `groupByLength(words)` — group words by their length | 2 |
| `mostCommon(arr)` — the most frequent value (first one wins a tie) | 3 |
| `chunk(arr, size)` — split an array into chunks | 3 |

Run: `cd q21 && npm test`

## 22. Type Safety & Linting (10 marks)
Based on the JSDoc comments and your understanding of each function, modify `q22/inventory.ts` so that it is **type-safe and lint free**.
- You must type all function parameters and return types.
- You must fix wrong parameter/return types to match the JSDoc (note optional parameters/properties and values that might be missing).
- You may create interfaces or type aliases (in `interface.ts` or the main file).
- You must NOT modify variable names, function prototypes, parameters or logic (apart from changes the linter requires, such as the type of equality check).
- Remove anything that makes the linter fail.

Validate with `npm test`, `npm run tsc` and `npm run lint` inside `q22`.

## 23. Log Analysis (10 marks)
A web server writes one line per request, e.g. `2026-03-01T10:15:30 INFO GET /users 200 35ms`. The pattern and the `LogEntry` type are in `q23/util.ts`. Complete the functions in `q23/log.ts`. Do NOT modify function prototypes. Validate with `npm test` inside `q23`.

- a) `parseLogLine(line)` — turn a line into a `LogEntry` (`status` and `ms` as numbers). Throw an `Error` with the EXACT message `Invalid log line: '<line>'` if it doesn't match. **(3 marks)**
- b) `summarise(lines)` — count the valid entries at each level, list the invalid lines in order, and give the error rate (the fraction of valid entries with status 500 or more, rounded to 2 decimal places, 0 if none). Invalid lines must not stop the summary. *(Hint: reuse `parseLogLine`.)* **(4 marks)**
- c) `slowest(lines, n)` — the `n` slowest valid requests as `{ path, ms }`, slowest first; ties keep their original order; invalid lines are ignored. **(3 marks)**

## 24. Course Marks (10 marks)
Complete the functions in `q24/grades.ts`. Validate with `npm test` inside `q24`.

- a) `finalMark(assessments)` — the weighted final mark out of 100, rounded to the nearest whole number. Each assessment contributes `(mark / outOf) × weight`. **Hurdle rule:** if any assessment marked `hurdle: true` scored under 50%, and the rounded total is 50 or more, the final mark is capped at 49. Throw `Error('Invalid assessment')` if an assessment has `outOf <= 0`, a negative mark, or a mark above `outOf`. **(5 marks)**
- b) `gradeFor(mark)` — `HD` (85+), `DN` (75–84), `CR` (65–74), `PS` (50–64), otherwise `FL`. **(2 marks)**
- c) `rankStudents(students)` — final mark, grade and rank for each student, ordered by mark (highest first) then name A–Z. Students on the same mark share a rank and the next rank is skipped (1, 1, 3). **(3 marks)**

## 25. Library Lending API (14 marks)
You are building the back end of a small library.

**a) Backend (6 marks)** — In `q25/library.ts`, implement `addBook`, `borrow`, `returnLoan` and `memberLoans`. `clear` and the helpers (`isValidDate`, `addDays`, …) are done. Error conditions are checked in the order listed in each function's comment.
**b) Server (8 marks)** — In `q25/server.ts`, implement **all four** routes below (`/clear` is done). Status codes: `200` success; **`404`** for `BOOK_NOT_FOUND` and `LOAN_NOT_FOUND`; **`409`** for `ALREADY_BORROWED`, `LOAN_LIMIT`, `NO_COPIES` and `ALREADY_RETURNED`; `400` for every other error.

Tests: `npm test` (backend) and `npm run test-server` (server must be running).

**POST `/book/add`** — body `{ title, copies }` → `200 { bookId }`. Errors: `INVALID_TITLE`, `INVALID_COPIES`.

**POST `/loan/borrow`** — body `{ memberId, bookId, date }` (`date` is `YYYY-MM-DD`) → `200 { loanId, dueDate }`. A loan is due 14 days after `date`; a member can have at most 3 active loans. Errors: `INVALID_MEMBER`, `INVALID_DATE`, `BOOK_NOT_FOUND`, `ALREADY_BORROWED`, `LOAN_LIMIT`, `NO_COPIES`.

**POST `/loan/{loanId}/return`** → `200 {}`. Errors: `LOAN_NOT_FOUND`, `ALREADY_RETURNED`.

**GET `/member/{memberId}/loans`** — optional query `overdue` (`true` or `false`) and `today` (`YYYY-MM-DD`) → `200 { loans: [{ loanId, bookId, title, dueDate }] }`. Only **active** loans are listed. With `overdue=true` only loans due **before** `today` are listed, and `today` is then required. Errors: `INVALID_MEMBER`, `INVALID_DATE`.

**DELETE `/clear`** → `200 {}`.

All errors have the shape `{ "error": "ERROR_CODE", "message": "Descriptive message" }`.

## 26. ISBN Checker — Testing (10 marks)
`isValidIsbn` in `q26/isbn.ts` checks whether a string is a valid ISBN-10 or ISBN-13 (hyphens and spaces are ignored). It throws an `Error` if the input is not a string. It has no tests.

**a) Basic Coverage (6 marks)** — In `q26/isbn.test.ts` write tests for `isValidIsbn` to achieve **100% statement, branch, function and line coverage** of `isbn.ts`.
- You may only make **1 function call per test**.
- Assume the implementation is correct. Test clarity is not assessed — only coverage.
- Valid examples: `0306406152` (ISBN-10), `080442957X` (ISBN-10 ending in X), `9780306406157` (ISBN-13).
- Run: `npm run test-isbn`. View the report at `q26/coverage/index.html`.

**b) HTTP Coverage (4 marks)** — In `q26/server.test.ts` write HTTP tests for `POST /isbn/check` (body `{ isbn }`; returns `200 { valid }`, or `400 { error }` when `isValidIsbn` throws) to achieve 100% statement coverage of `isbn.ts` **and** `server.ts`.
- Start the server with coverage: `npm run start-coverage`, run `npm run test-server`, then stop with Ctrl+C to print the report.
- Hint: consider how you might reuse part (a).

## 27. API Design (10 marks)
A campus cafe wants an **online food ordering** system. Requirements:
- A logged-in customer can place an order: a list of menu items with quantities (each quantity at least 1) and a pickup time.
- A customer can view **their own** order and see its status. Staff can view any order.
- Staff move an order through its statuses: `placed` → `preparing` → `ready` → `collected`. Only these forward steps are allowed.
- A customer can **cancel** their own order, but only while it is still `placed`.
- Staff can list orders, **filtered by status** and **paginated**.
- Users identify themselves with a `SESSION` header; the session knows whether the user is a `customer` or `staff`.

In `q27/design.md` design **five** HTTP routes covering: place order, get one order, advance an order's status (staff), cancel an order, list orders (staff, with status filter and pagination). For each route give:
- method + path, headers / query / path / body parameters (with example JSON)
- every success response (status + JSON body)
- every error response: status code, error code and when it occurs
- sensible use of HTTP methods and status codes (200 / 400 / 401 / 403 / 404 / 409)

Also include a short **table of the allowed status transitions**, and state in one sentence which status code you use when someone tries to cancel an order that is no longer `placed`, and why.

Use `q27/sample.md` as a guide to format. Hand-marked: clarity and completeness matter more than exact syntax. **Do not write in `sample.md`.**
