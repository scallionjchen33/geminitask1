# COMP1531 Practice Exam 11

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
console.log('a-b-c'.split('-').reverse().join('+'));
```
- A) `a+b+c`
- B) `c-b-a`
- C) `c+b+a`
- D) `a-b-c`

**2.** What is printed?
```js
const x = { a: { b: null } };
console.log(x.a?.b?.c ?? 'none');
```
- A) `undefined`
- B) `none`
- C) `null`
- D) A `TypeError` is thrown

**3.** Which HTTP header most commonly carries a bearer token?
- A) `Authorization`
- B) `Accept`
- C) `Content-Length`
- D) `Host`

**4.** What is `PATCH` mainly used for?
- A) Deleting a resource
- B) Creating a resource that already exists
- C) Replacing a whole resource
- D) Partially updating a resource

**5.** Why do tests often call `clear()` in a `beforeEach`?
- A) To make the tests run faster
- B) So that each test starts from a known state and doesn't depend on the others
- C) To reduce code coverage
- D) Because vitest requires it

**6.** Which Scrum event is used to reflect on how the team worked and what to improve?
- A) The daily stand-up
- B) Backlog refinement
- C) The sprint retrospective
- D) Sprint planning

**7.** What is the cyclomatic complexity of a function with one `if`/`else` and one `for` loop (and nothing else)?
- A) 3
- B) 2
- C) 4
- D) 5

**8.** Why run the CI pipeline on every merge request?
- A) So the code runs faster in production
- B) To catch failing tests and lint errors before the code reaches `main`
- C) To replace code review entirely
- D) To delete old branches

**9.** What does `git clone` do?
- A) Creates a new branch
- B) Merges two branches
- C) Copies a remote repository to your machine
- D) Deletes the remote repository

**10.** A team replaces three copies of the same discount calculation with one function. Which principle is this?
- A) DRY
- B) YAGNI
- C) KISS
- D) Single Responsibility

**11.** Which call is a compile error?
```ts
type ID = string | number;
function f(x: ID) { /* ... */ }
```
- A) `f('a')`
- B) `f(5)`
- C) `f(String(5))`
- D) `f(true)`

**12.** Why should a login route return the **same** error for an unknown email and a wrong password?
- A) It is faster
- B) It makes the code shorter
- C) So an attacker can't discover which emails have accounts
- D) HTTP requires it

## Multi-Select
In `mcq.md`, write all options that are correct. It may be the case that no options are correct, or all options are correct. For example: `# 13. A B C` — or leave it blank if none are correct.

**13.** Multi-Select — Which are categories of **non-functional** requirement?
- A) Product requirements
- B) Organisational requirements
- C) External requirements
- D) Functional requirements
- E) Temporal requirements

**14.** Multi-Select — Which are properties of good unit tests?
- A) They run quickly
- B) They test one unit in isolation
- C) They need a running server
- D) They give the same result every time
- E) They only pass if run in a particular order

**15.** Multi-Select — Which are true when you call `JSON.stringify` on a JavaScript object?
- A) Function properties are included
- B) Properties whose value is `undefined` are left out
- C) A `Date` becomes a string
- D) A `Map` becomes a list of its entries
- E) The result is a string

---

## 16. User Stories (4 marks)
Three stories are on a team's backlog:
- **Story 1:** *As a user, I want the whole application redesigned so that it looks modern.*
- **Story 2:** *As a user, I want the system to be fast so that I'm not frustrated.*
- **Story 3:** *As a student, I want to see my grades — but it can't be built until Story 7 ("Log in") is finished.*

In `q16.md`:
- a) For each story name the **INVEST** criterion it most clearly violates (Independent, Negotiable, Valuable, Estimable, Small, Testable) and explain why. **(3 marks)**
- b) Split Story 1 into two smaller stories that each deliver value on their own. **(1 mark)**

## 17. State Machines in Code (4 marks)
A vending machine has the states `idle`, `hasMoney` and `dispensing`, and the events `insertCoin`, `selectItem`, `refund` and `collect`. Allowed transitions:
- `idle` + `insertCoin` → `hasMoney`
- `hasMoney` + `insertCoin` → `hasMoney`
- `hasMoney` + `refund` → `idle`
- `hasMoney` + `selectItem` → `dispensing`
- `dispensing` + `collect` → `idle`

In `q17.md` write TypeScript for:
- a) the `State` and `VendingEvent` types (literal unions), and a type for the transition table (a record from state to a partial record from event to state). **(1 mark)**
- b) the transition table itself. **(1 mark)**
- c) `next(state, event)` which returns the new state, or throws an `Error` (with a useful message) if that event is not allowed in that state. **(2 marks)**

## 18. Reading a Swagger Definition (4 marks)
```
POST /booking
Header:  SESSION  (string)
Body:    { "room": string, "hours": integer from 1 to 4 }
200:     { "bookingId": integer }
401:     UNAUTHORISED   SESSION is missing or not valid
400:     INVALID_ROOM   the room does not exist
         INVALID_HOURS  hours is not a whole number from 1 to 4
409:     ROOM_TAKEN     the room is already booked
```
Errors are checked in the order the codes are listed (401, then the 400s, then 409). In `q18.md`:
- a) Write a valid request (the header and the JSON body). **(1 mark)**
- b) Give the status code **and** error code for each, assuming room `R1` exists and is already booked: **(1 mark each)**
  - (i) a valid `SESSION`, room `R1`, `hours: 0`
  - (ii) no `SESSION` header, room `R1`, `hours: 2`
  - (iii) a valid `SESSION`, room `R1`, `hours: 2`

## 19. Persistence Bugs (4 marks)
```js
import fs from 'fs';

let data = { users: new Map(), nextId: 1 };

function load() {
  data = JSON.parse(fs.readFileSync('data.json', 'utf8'));
}

function save() {
  fs.writeFileSync('data.json', JSON.stringify(data));
}

load();

app.post('/user', (req, res) => {
  const id = data.nextId++;
  data.users.set(id, req.body);
  save();
  res.json({ id });
});

app.delete('/user/:id', (req, res) => {
  data.users.delete(Number(req.params.id));
  res.json({});
});
```
In `q19.md`:
- a) Find **three** bugs related to persistence and say how to fix each. **(3 marks)**
- b) Give one advantage of saving after every change, and one advantage of saving on a timer instead. **(1 mark)**

## 20. Complexity (5 marks)
```js
function canVote(age, citizen, registered) {
  if (age >= 18) {
    if (citizen) {
      if (registered) {
        return true;
      } else {
        return false;
      }
    } else {
      return false;
    }
  } else {
    return false;
  }
}
```
In `q20.md`:
- a) Is each of these **essential** or **accidental** complexity? **(3 marks)**
  - (i) Refunds are only allowed within 30 days of purchase.
  - (ii) Three different modules each store dates in a different string format, so conversions are needed everywhere.
  - (iii) The deep nesting in `canVote`.
- b) Rewrite `canVote` so it has no nesting and behaves identically. **(1 mark)**
- c) What is the cyclomatic complexity of the original `canVote`? Show your working. **(1 mark)**

---

## 21. Small Functions (10 marks)
Complete the functions in `q21/assorted.js`. Do NOT modify function prototypes.

| Function | Marks |
|---|---|
| `reverseWords(str)` — reverse the order of the words | 2 |
| `invertGroups(assignments)` — turn person → group into group → people | 2 |
| `findDuplicates(arr)` — values that appear more than once | 3 |
| `mergeSorted(a, b)` — merge two sorted arrays | 3 |

Run: `cd q21 && npm test`

## 22. Type Safety & Linting (10 marks)
Based on the JSDoc comments and your understanding of each function, modify `q22/shapes.ts` so that it is **type-safe and lint free**.
- You must type all function parameters and return types (no `any`).
- Model the two kinds of shape so that TypeScript knows which fields exist for each `kind` (a discriminated union).
- You may create interfaces or type aliases (in `interface.ts` or the main file).
- You must NOT modify variable names, function prototypes, parameters or logic (apart from changes the linter requires).
- Remove anything that makes the linter fail.

Validate with `npm test`, `npm run tsc` and `npm run lint` inside `q22`.

## 23. Task Scheduler (10 marks)
Tasks can depend on other tasks (see `q23/util.ts`). Complete the three functions in `q23/tasks.ts`. Do NOT modify function prototypes. Validate with `npm test` inside `q23`.

- a) `validate(tasks)` — throw an `Error` with the EXACT message `Duplicate task '<id>'` for the first task whose id appeared earlier, and otherwise `Unknown dependency '<dep>' in task '<id>'` for the first dependency (scanning tasks in order, then each task's deps in order) that isn't a task. Duplicates are checked first. **(3 marks)**
- b) `canStart(tasks, done)` — the ids of tasks that are not done and whose dependencies are all done, in list order. **(3 marks)**
- c) `executionOrder(tasks)` — call `validate`, then repeatedly pick the **earliest task in the list** that hasn't been placed and whose dependencies have all been placed. If tasks remain but none can be placed, throw `Error('Cycle detected')`. **(4 marks)**

## 24. Calendar Arithmetic (10 marks)
Complete the functions in `q24/calendar.ts`. **Do not use the built-in `Date` object.** Validate with `npm test` inside `q24`.

- a) `isLeapYear(year)` and `daysInMonth(year, month)` (throw `Error('Invalid month')` unless the month is a whole number from 1 to 12). **(3 marks)**
- b) `dayOfYear(date)` for a `'YYYY-MM-DD'` string (1 January is day 1). Throw `Error('Invalid date')` if the format is wrong or the date doesn't exist. **(3 marks)**
- c) `daysBetween(from, to)` — the signed number of days from one date to another, possibly in different years. *(Hint: reuse `dayOfYear` and `isLeapYear`.)* **(4 marks)**

## 25. Quiz API (14 marks)
You are building the back end of a quiz site. Players can read a quiz and attempt it; the correct answers must **never** be sent to them.

**a) Backend (6 marks)** — In `q25/quiz.ts`, implement `createQuiz`, `getQuiz`, `attemptQuiz` and `leaderboard`. `clear` and the helpers are done. Error conditions are checked in the order listed in each function's comment.
**b) Server (8 marks)** — In `q25/server.ts`, implement **all four** routes below (`/clear` is done). Status codes: `200` success; `404` for `QUIZ_NOT_FOUND`; `409` for `ATTEMPT_EXISTS`; `400` for every other error. A query parameter that isn't supplied must reach the backend as `undefined`.

Tests: `npm test` (backend) and `npm run test-server` (server must be running).

**POST `/quiz/create`** — body `{ title, questions: [{ text, options: string[], answer: number }] }` → `200 { quizId }`. Errors: `INVALID_TITLE`, `INVALID_QUESTIONS`.

**GET `/quiz/{quizId}`** — → `200 { quizId, title, questions: [{ text, options }] }` (no answers). Error: `QUIZ_NOT_FOUND`.

**POST `/quiz/{quizId}/attempt`** — body `{ name, answers: number[] }` → `200 { attemptId, score, total }`. Errors: `QUIZ_NOT_FOUND`, `INVALID_NAME`, `INVALID_ANSWERS`, `ATTEMPT_EXISTS`.

**GET `/quiz/{quizId}/leaderboard`** — optional query `limit` (1–10, default 3) → `200 { entries: [{ name, score }] }`. Errors: `QUIZ_NOT_FOUND`, `INVALID_LIMIT`.

**DELETE `/clear`** → `200 {}`.

All errors have the shape `{ "error": "ERROR_CODE", "message": "Descriptive message" }`.

## 26. Run-Length Encoding — Testing (10 marks)
`encode` and `decode` in `q26/rle.ts` compress and expand text made of lowercase letters, e.g. `'aaabcc'` ↔ `'a3b1c2'`. Both throw an `Error` for bad input. There are no tests.

**a) Basic Coverage (6 marks)** — In `q26/rle.test.ts` write tests to achieve **100% statement, branch, function and line coverage** of `rle.ts`.
- You may only make **1 function call per test**.
- Assume the implementation is correct. Test clarity is not assessed — only coverage.
- Run: `npm run test-rle`. View the report at `q26/coverage/index.html`.

**b) HTTP Coverage (4 marks)** — In `q26/server.test.ts` write HTTP tests for `POST /rle/encode` (body `{ text }` → `200 { encoded }`) and `POST /rle/decode` (body `{ encoded }` → `200 { text }`). Either route returns `400 { error }` when the function throws. Achieve 100% statement coverage of `rle.ts` **and** `server.ts`.
- Start the server with coverage: `npm run start-coverage`, run `npm run test-server`, then stop with Ctrl+C to print the report.
- Hint: consider how you might reuse part (a).

## 27. API Design (10 marks)
A to-do app wants **shared lists**. Requirements:
- A logged-in user can create a list with a name (1–50 characters). They become its **owner**.
- The owner can **share** the list with another user as an `editor` (can add and tick items) or a `viewer` (read only). Sharing again with a different role changes the role.
- Owners and editors can add an item (text, 1–200 characters) and mark an item as done/not done.
- Any member (owner, editor or viewer) can **get** the list with all its items.
- Users identify themselves with a `SESSION` header.

In `q27/design.md` design **five** HTTP routes covering: create list, share list, add item, set an item's done status, get a list. For each route give:
- method + path, headers / query / path / body parameters (with example JSON)
- every success response (status + JSON body)
- every error response: status code, error code and when it occurs
- sensible use of HTTP methods and status codes (200 / 400 / 401 / 403 / 404)

Also answer: (i) When a user who is **not a member** of a list asks for it, should the server respond `403` or `404`? Pick one and justify it in a sentence or two. (ii) Which HTTP method did you use to set an item's done status, and why?

Use `q27/sample.md` as a guide to format. Hand-marked: clarity and completeness matter more than exact syntax. **Do not write in `sample.md`.**
