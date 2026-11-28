# COMP1531 Practice Exam 5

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

**1.** A team is building firmware for a medical device. The requirements are stable and heavily regulated, and thorough documentation is mandatory. Which model is most appropriate?
- A) Agile
- B) Waterfall
- C) Kanban
- D) Extreme Programming (XP)

**2.** An Express route throws an unhandled exception and the server crashes while handling the request. Which HTTP status code is most appropriate?
- A) 200
- B) 404
- C) 500
- D) 403

**3.** You freshly clone a project from GitLab and `node_modules/` does not exist. What should you run before running the project?
- A) `npm init`
- B) `git add node_modules`
- C) `npm test`
- D) `npm install`

**4.** What is the purpose of a unit test?
- A) To test an individual function or component in isolation
- B) To test the whole system the way a real user would
- C) To check that multiple modules work together
- D) To check that the user interface looks good

**5.** What is the cyclomatic complexity of this function?
```js
function steps(n) {
  let count = 0;
  while (n > 1) {
    if (n % 2 === 0) {
      n = n / 2;
    } else {
      n = 3 * n + 1;
    }
    count++;
  }
  return count;
}
```
- A) 1
- B) 2
- C) 3
- D) 4

**6.** A student logs in successfully, then opens the staff-only marking page and receives a `403` response. Which statement is correct?
- A) Authentication failed
- B) Authorisation succeeded but authentication failed
- C) Authentication succeeded but authorisation failed
- D) Both authentication and authorisation succeeded

**7.** A 400-line `utils.js` file contains user-session state, date formatting and maths helpers. Which principle is mainly violated?
- A) Single Responsibility Principle (SRP)
- B) DRY
- C) YAGNI
- D) KISS

**8.** Which of the following is an example of **dynamic** verification?
- A) The TypeScript compiler rejects a call with the wrong argument type
- B) Running a Vitest suite that executes the code with test data
- C) ESLint reporting an unused variable
- D) A teammate reading the code in a merge request

**9.** In git, what is a branch?
- A) A pointer to a particular commit, which moves forward as you commit
- B) A complete second copy of the repository stored on the server
- C) A request for review before merging
- D) A label that can never be changed

**10.** Why should you regularly merge the latest `main` into your feature branch while developing?
- A) To delete old commits from the history
- B) So you never need to open a merge request
- C) To move the `main` branch pointer forward
- D) To stay up to date with bug fixes and teammates' changes

**11.** A function's documentation says "`items` must be a non-empty array". A test calls it with an empty array. How is the behaviour for this input best described?
- A) Implementation-defined behaviour
- B) A compile-time error
- C) A logic error
- D) Undefined behaviour

**12.** In a layered system, which layer is most likely to hold state?
- A) Interface layer
- B) Business logic layer
- C) Data layer
- D) None of them — all layers are stateless

## Multi-Select
In `mcq.md`, write all options that are correct. It may be the case that no options are correct, or all options are correct. For example: `# 13. A B C`

**13.** Multi-Select — Which statements about HTTP are true?
- A) A GET request typically sends its parameters in the URL query string
- B) A POST request sends its data in the request body
- C) 4xx status codes indicate a client error
- D) 5xx status codes indicate the client did something wrong
- E) Headers can never carry authentication tokens

**14.** Multi-Select — Which are benefits of code review through merge requests?
- A) Knowledge is shared across the team
- B) Bugs are discovered earlier
- C) Coding standards are maintained
- D) The need for automated tests is eliminated
- E) No single person is the only one who understands the code

**15.** Multi-Select — Which of the following are **functional** requirements?
- A) The system shall allow tutors to mark attendance for a class
- B) The system shall respond to every request within 2 seconds
- C) The system shall let a tutor export the class marks as a CSV file
- D) The system shall be available 99.9% of the time
- E) The system shall email a student when their marks are released

---

## 16. Requirements Engineering (4 marks)
In `q16.md`:
- a) List the four steps of requirements engineering in order, and give **one** technique used for elicitation. **(2 marks)**
- b) Classify each requirement as functional or non-functional, and justify: (i) *"The system shall let a student download their results as a PDF."* (ii) *"The system shall support 500 concurrent users."* **(2 marks)**

## 17. Conceptual Modelling (4 marks)
A library book can be **Available**, **OnLoan**, **Overdue** or **Lost**.
- Borrowing an available book makes it OnLoan.
- Returning a book that is OnLoan or Overdue makes it Available.
- If an OnLoan book passes its due date, it becomes Overdue.
- If a book stays Overdue for 60 days, it becomes Lost.
- If a Lost book is found, it becomes Available.

In `q17.md`:
- a) Draw a state diagram for a book. Use text/ASCII, Mermaid or a clear list of `State --event--> State` transitions. Show all states and label every transition with its event. **(3 marks)**
- b) Is a state diagram a structural or behavioural model? Name one other model of the same kind. **(1 mark)**

## 18. Refactoring (4 marks)
```js
function f(a, b, c) {
  if (c === 'student') {
    return a * b * 0.85;
  } else if (c === 'staff') {
    return a * b * 0.7;
  } else {
    return a * b;
  }
}
```
In `q18.md`:
- a) Refactor this function to be more maintainable, without changing its behaviour. Name the refactorings you applied. **(2 marks)**
- b) Explain why a strong test suite should exist before you refactor. **(2 marks)**

## 19. Persistence (4 marks)
An Express project stores all of its data in a global `data` object. Every time the server restarts, all data is lost.

In `q19.md`:
- a) Describe how the simple in-file persistence approach used in the course would fix this (what happens on start-up, and when is data saved?). **(2 marks)**
- b) Give **two** trade-offs of saving after every route call compared with saving on a timer. **(2 marks)**

## 20. Cyclomatic Complexity & Coverage (5 marks)
```js
function bonus(sales, years, isManager) {
  let bonus = 0;

  if (sales > 100000) {
    bonus = 5000;
  } else if (sales > 50000) {
    bonus = 2000;
  }

  if (years >= 5) {
    bonus += 1000;
  }

  if (isManager) {
    bonus *= 2;
  }

  return bonus;
}
```
In `q20.md`:
- a) What is the cyclomatic complexity of this function? Show your working. **(2 marks)**
- b) Give a **minimum** set of calls (arguments) that achieves 100% branch coverage, and explain why you can't do it with fewer. **(3 marks)**

---

## 21. Small Functions (10 marks)
Complete the functions in `q21/assorted.js`. Do NOT modify function prototypes.

| Function | Marks |
|---|---|
| `acronym(str)` — first letter of each word, upper case | 2 |
| `countByLength(words)` — how many words of each length | 3 |
| `minMax(nums)` — smallest and largest (no `Math.min`/`Math.max`) | 2 |
| `totalByCategory(items)` — add up prices per category | 3 |

Run: `cd q21 && npm test`

## 22. Type Safety & Linting (10 marks)
Based on the JSDoc comments and your understanding of each function, modify `q22/bank.ts` so that it is **type-safe and lint free**.
- You must type all function parameters and return types.
- You must fix wrong parameter/return types to match the JSDoc (account types are a fixed set of values).
- You may create interfaces or type aliases (in `interface.ts` or the main file).
- You must NOT modify variable names, function prototypes, parameters or logic.
- Remove anything that makes the linter fail.

Validate with `npm test`, `npm run tsc` and `npm run lint` inside `q22`.

## 23. Conference Schedule (10 marks)
Complete `q23/validate.ts` and `q23/process.ts`. Do NOT modify function prototypes or parameters. Validate with `npm test`.

### a) `validate.ts > validateSubmission()` (5 marks)
Returns `"Submission accepted."` on success, otherwise throws an `Error` with the EXACT message:

| Condition | Error message |
|---|---|
| Any required field is missing (`undefined`) | `Incomplete submission. Missing fields; 'x', 'y'.` — alphabetical order |
| `title` shorter than 5 or longer than 60 characters | `Title '<title>' must be 5-60 characters.` |
| `speakerEmail` doesn't match `emailRegex` | `Invalid speaker email '<email>'.` |
| `abstract` has fewer than 20 words (words are separated by one or more spaces; an empty string has 0 words) | `Abstract has '<n>' words; minimum is 20.` |
| `durationMins` is not one of 20, 40 or 60 | `Duration '<d>' not allowed; choose 20, 40 or 60.` |

If several errors apply, throw them in the order listed.

### b) `process.ts > buildSchedule()` (5 marks)
Takes an array of submissions, in order, and returns a `Schedule`:
- `accepted`: `{ title, durationMins }` for each talk that was accepted, in input order
- `rejected`: `{ title, reason }` for each rejected submission, in input order (`title` may be `undefined`)
- `totalMinutes`: sum of the accepted talks' durations

A submission that **fails validation** is rejected with the validation error message. A submission that **passes** validation is accepted unless adding it would make `totalMinutes` exceed `MAX_TOTAL_MINUTES` (240) — then it is rejected with the reason `Schedule full; '<title>' does not fit.` A rejected talk uses no time, so a later, shorter talk may still fit.

## 24. Food Delivery (10 marks)
Complete the functions in `q24/delivery.ts`. Validate with `npm test`. **Only orders with status `'delivered'` are counted in any report.**

- a) `deliveredPerZone()` — number of delivered orders in each zone. (4 marks)
- b) `earningsByDriver()` — an object mapping each driver's name to their total earnings. (6 marks)

**Earnings for one order** = `fee` + `carBonus` + `tip`, where
- `fee = (5 + 1.5 × distanceKm)`, multiplied by `1.2` if it is raining (the tip and car bonus are *not* multiplied)
- `carBonus = 2` if the driver's vehicle is a `'car'`, otherwise `0`
- promo codes do **not** change what the driver earns

A driver only appears in the result if they have at least one delivered order.

## 25. Playlist API (14 marks)
You are building a REST API for a music playlist app.

**a) Backend (6 marks)** — In `q25/playlists.ts`, implement `playlistGet`, `songAdd` and `songRemove`. `playlistCreate`, `playlistList` and `clear` are done.
**b) Server (8 marks)** — In `q25/server.ts`, implement **all** routes below (`/clear` is done).

Users identify themselves with a **`userid` header** (a plain string). Status codes: `200` success, `401` for `INVALID_USER`, `403` for `NOT_OWNER`, `400` for every other error.

Tests: `npm test` (backend) and `npm run test-server` (server must be running).

**POST `/playlist/create`** — header `userid`; body `{ name, isPublic }` → `200 { playlistId }`. Ids start at 1 and increment. Errors (in order): `INVALID_USER` (header missing/empty), `INVALID_NAME` (empty or > 40 chars), `INVALID_PUBLIC` (`isPublic` not a boolean), `INVALID_PLAYLIST` (this user already has a playlist with that name).

**GET `/playlist/list`** — optional header `userid`; optional query `owner` (exact match) and `public` (`true`/`false`). Returns the playlists the requester can see: every public playlist plus the requester's own private ones, in creation order → `200 { playlists: [{ playlistId, name, owner, isPublic, songCount }] }`. Error: `INVALID_PUBLIC` (`public` present but not `true`/`false`).

**GET `/playlist/{playlistId}`** — optional header `userid` → `200 { playlistId, name, owner, isPublic, songs: [{ songId, title, artist, durationSec }], totalDurationSec }`. Errors (in order): `INVALID_PLAYLIST_ID`, `NOT_OWNER` (playlist is private and the requester is not its owner).

**POST `/playlist/{playlistId}/song/add`** — header `userid`; body `{ title, artist, durationSec }` → `200 { songId }`. `songId` starts at 1 within each playlist and is never reused. Errors (in order): `INVALID_USER`, `INVALID_PLAYLIST_ID`, `NOT_OWNER` (only the owner may add), `INVALID_TITLE` (empty), `INVALID_ARTIST` (empty), `INVALID_DURATION` (not an integer between 1 and 1200).

**DELETE `/playlist/{playlistId}/song/{songId}`** — header `userid` → `200 {}`. Errors (in order): `INVALID_USER`, `INVALID_PLAYLIST_ID`, `NOT_OWNER`, `INVALID_SONG_ID`.

**DELETE `/clear`** → `200 {}`.

All errors have the shape `{ "error": "ERROR_CODE", "message": "Descriptive message" }`.

## 26. Library Fines — Testing (10 marks)
The library's `calculateFine` function in `q26/fines.ts` has no tests.

**a) Basic Coverage (6 marks)** — In `q26/fines.test.ts` write tests for `calculateFine` to achieve **100% statement, branch, function and line coverage** of `fines.ts`.
- You may only make **1 function call per test**.
- Assume the implementation is correct. Test clarity is not assessed — only coverage.
- Run: `npm run test-fines`. View the report at `q26/coverage/index.html`.

**b) HTTP Coverage (4 marks)** — In `q26/server.test.ts` write HTTP tests for `POST /fine/calculate` (body `{ itemType, daysLate, member }`, returns the result) to achieve 100% statement coverage of `fines.ts` **and** `server.ts`.
- Start the server with coverage: `npm run start-coverage`, run `npm run test-server`, then stop with Ctrl+C to print the report.
- Hint: consider how you might reuse part (a).

## 27. API Design (10 marks)
The course wants a **forum** for questions. Requirements:
- Students and staff can create posts with a title (1–100 characters), a body, and an `isPrivate` flag. Private posts can only be seen by their author and staff.
- A student may post anonymously. Other students then see no author name — but staff must **always** be able to see the real author.
- Anyone logged in can list the posts they are allowed to see, optionally filtered to unresolved posts only.
- Staff can mark a post as resolved.
- A post can be deleted by its author or by staff.
- Users identify themselves with a `SESSION` header; staff sessions are distinguishable from student sessions.

In `q27/design.md` design **four** HTTP routes covering: create post, list posts, mark a post resolved, delete a post. For each route give:
- method + path, headers / query / path / body parameters (with example JSON)
- every success response (status + JSON body)
- every error response: status code, error code and when it occurs
- sensible use of HTTP methods and status codes (200 / 400 / 401 / 403)

Use `q27/sample.md` as a guide to format. Hand-marked: clarity and completeness matter more than exact syntax. **Do not write in `sample.md`.**
