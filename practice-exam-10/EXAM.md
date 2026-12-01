# COMP1531 Practice Exam 10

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
const total = [{ p: 2, q: 3 }, { p: 5, q: 1 }].reduce((s, i) => s + i.p * i.q, 0);
console.log(total);
```
- A) `7`
- B) `10`
- C) `11`
- D) `17`

**2.** What is printed?
```js
function counter() {
  let n = 0;
  return () => ++n;
}
const a = counter();
const b = counter();
a();
a();
console.log(a(), b());
```
- A) `3 1`
- B) `3 3`
- C) `1 1`
- D) `2 1`

**3.** What is printed?
```js
const nums = [10, 9, 1];
nums.sort();
console.log(nums);
```
- A) `[1, 9, 10]`
- B) `[10, 9, 1]`
- C) `[1, 10, 9]`
- D) `[9, 10, 1]`

**4.** A client sends `DELETE /orders/5`, but there is no order 5. Which status code fits best?
- A) `200`
- B) `400`
- C) `404`
- D) `500`

**5.** In pair programming, what does the "navigator" do?
- A) Types all of the code
- B) Acts as the customer
- C) Runs the daily stand-up
- D) Reviews the code and thinks ahead while the "driver" types

**6.** Which of these is typical of Scrum but **not** of Kanban?
- A) Work is shown on a board
- B) Fixed-length iterations called sprints
- C) Limiting work in progress
- D) Continuous flow of tasks

**7.** What does `Record<string, number>` describe in TypeScript?
- A) An object whose keys are strings and whose values are numbers
- B) An array of strings and numbers
- C) A function that takes a string and returns a number
- D) A string that contains only digits

**8.** Which is **NOT** a benefit of running automated tests in CI?
- A) Regressions are caught early
- B) Merge requests get fast feedback
- C) Tests document the expected behaviour
- D) It guarantees the software has no bugs

**9.** A swagger file for an API is most useful as...
- A) The code that gets deployed
- B) A description of the routes, parameters and responses
- C) A backup of the database
- D) A record of which tests failed

**10.** Compared with saving on a timer, what is a downside of saving to disk after **every** change?
- A) More frequent disk writes, which can slow the server down under load
- B) Data is lost if the server crashes
- C) The data cannot be loaded again
- D) A database is required

**11.** What does 100% **statement** coverage tell you?
- A) Every possible input has been tested
- B) The code has no bugs
- C) Every statement ran at least once during the tests
- D) Every branch of every `if` was taken both ways

**12.** Which is the best route for "list user 5's orders"?
- A) `GET /getOrders?user=5`
- B) `GET /users/5/orders`
- C) `POST /orders/list/user5`
- D) `GET /fetchUserOrders`

## Multi-Select
In `mcq.md`, write all options that are correct. It may be the case that no options are correct, or all options are correct. For example: `# 13. A B C` — or leave it blank if none are correct.

**13.** Multi-Select — Which are good practices for designing an HTTP API?
- A) Use nouns in route paths
- B) Use `GET` for requests that delete data
- C) Return meaningful status codes
- D) Return errors in a consistent JSON shape
- E) Send passwords in the query string

**14.** Multi-Select — Which are requirements elicitation techniques?
- A) Interviews
- B) Questionnaires
- C) Observing users at work
- D) Building a prototype for users to react to
- E) Guessing what users will want

**15.** Multi-Select — Which statements about git are true?
- A) A branch is a movable pointer to a commit
- B) `git commit` uploads your changes to the remote
- C) `git pull` fetches changes and then merges them
- D) Deleting a branch immediately deletes all of its commits
- E) Adding a file to `.gitignore` stops git tracking a file that is already committed

---

## 16. Requirements Elicitation (4 marks)
In `q16.md`:
- a) For each scenario, name the **most suitable** elicitation technique (interviews, questionnaires, observation/ethnography, prototyping) and give a one-line reason. **(3 marks)**
  - (i) 5,000 students are spread across the world and you want a broad view of how they study.
  - (ii) Warehouse staff say they do their job "the normal way", but find it hard to describe their routine.
  - (iii) Stakeholders can't say what they want from a new reporting screen until they see something.
- b) *"The system shall be user friendly."* Rewrite this as a testable (measurable) requirement. **(1 mark)**

## 17. Data Modelling (4 marks)
A first draft of a university model says: *Student — many-to-many — Course*. Each enrolment also needs a **grade** and a **semester**.

In `q17.md`:
- a) Redraw the model (UML class diagram or ER diagram — Mermaid or ASCII is fine) so that it can store the grade and semester. Show key attributes and multiplicities. **(3 marks)**
- b) Why can't the grade be stored on either `Student` or `Course`? **(1 mark)**

## 18. Continuous Delivery (4 marks)
In `q18.md`:
- a) Explain the difference between continuous **delivery** and continuous **deployment**. **(2 marks)**
- b) This `.gitlab-ci.yml` has **three** problems that mean the pipeline will not work as intended (the intent is: install and test the code, then build it, then deploy it, with deployment only happening on the `main` branch). Identify each one and write the corrected file. **(2 marks)**
```yaml
image: node:24

stages:
  - test
  - build
  - deploy

build-job:
  stage: build
  script: npm run build

test-job:
  stage: tests
  script:
    - npm ci
    - npm test

deploy-job:
  stage: deploy
  script:
    - ./deploy.sh
```

## 19. Code Review (4 marks)
You are reviewing this route in a pull request:
```js
app.post('/register', (req, res) => {
  const { email, password } = req.body;
  console.log('New user: ' + email + ' / ' + password);
  users.push({ email: email, password: password });
  if (users.length > 10000) {
    res.status(200).json({ error: 'Too many users' });
  } else {
    res.status(200).json({ ok: true });
  }
});
```
In `q19.md`, list **four** different problems and give a fix for each. **(1 mark each)**

## 20. Coverage (5 marks)
```js
function discount(price, isMember) {
  let d = 0;
  if (price > 100) {
    d = 10;
  }
  if (isMember) {
    d += 5;
  }
  return price - price * d / 100;
}
```
The only tests are `discount(200, true)` and `discount(50, true)`. In `q20.md`:
- a) What **statement** coverage do they give? **(1 mark)**
- b) What **branch** coverage do they give (there are 4 branches: two `if` statements, each taken or not)? **(1 mark)**
- c) Give one extra test that brings branch coverage to 100%. **(1 mark)**
- d) Does 100% coverage mean there are no bugs? Explain, using this function as an example. **(2 marks)**

---

## 21. Small Functions (10 marks)
Complete the functions in `q21/assorted.js`. Do NOT modify function prototypes.

| Function | Marks |
|---|---|
| `isAnagram(a, b)` — same letters, ignoring case and spaces | 2 |
| `countByInitial(names)` — count names by first letter | 2 |
| `topScorer(players)` — the player with the highest total points | 3 |
| `rotate(arr, k)` — rotate an array to the right | 3 |

Run: `cd q21 && npm test`

## 22. Type Safety & Linting (10 marks)
Based on the JSDoc comments and your understanding of each function, modify `q22/playlist.ts` so that it is **type-safe and lint free**.
- You must type all function parameters and return types (no `any`).
- You must fix wrong parameter/return types to match the JSDoc (note optional properties, values that may be missing, and a fixed set of allowed strings).
- You may create interfaces or type aliases (in `interface.ts` or the main file).
- You must NOT modify variable names, function prototypes, parameters or logic (apart from changes the linter requires).
- Remove anything that makes the linter fail.

Validate with `npm test`, `npm run tsc` and `npm run lint` inside `q22`.

## 23. Noughts and Crosses (10 marks)
A game of noughts and crosses (tic-tac-toe) is played on a 3×3 `Board` of `'X'`, `'O'` or `null` cells (see `q23/util.ts`, which also lists the eight winning lines). Complete the three functions in `q23/game.ts`. Do NOT modify function prototypes. Validate with `npm test` inside `q23`.

- a) `winner(board)` — `'X'` or `'O'` if that player has a full line, `'draw'` if nobody has won and the board is full, otherwise `null`. **(3 marks)**
- b) `applyMove(board, row, col, player)` — return a NEW board with the mark placed (do not change the original). Throw an `Error` with the EXACT message `Game is over`, `Cell out of range` or `Cell already taken`, checked in that order. **(3 marks)**
- c) `playGame(moves)` — play a list of `[row, col]` moves from an empty board, X first, then alternating. Return `{ board, result, played }`. If a move is not allowed, stop there and also include an `error` property with the message (when every move is fine there is no `error` property). *(Hint: reuse `applyMove` and `winner`.)* **(4 marks)**

## 24. Text Statistics (10 marks)
Complete the functions in `q24/text.ts`. Validate with `npm test` inside `q24`.

- a) `tokenize(text)` — lowercase words made of letters, where apostrophes are allowed **between** letters (`"it's"`) but not at the start or end of a word. **(3 marks)**
- b) `topWords(text, k)` — the `k` most common words with their counts, ordered by count (highest first) and then A–Z. **(4 marks)**
- c) `readingStats(text)` — number of words, number of sentences (non-blank pieces when split on `.`, `!` and `?`), average word length rounded to 1 decimal place, and the longest word (first on a tie). **(3 marks)**

## 25. Bank Accounts API (14 marks)
You are building the back end of a simple bank. Amounts are whole numbers of **cents**.

**a) Backend (6 marks)** — In `q25/bank.ts`, implement `createAccount`, `deposit`, `transfer` and `transactions`. `clear` and the helpers are done. Error conditions are checked in the order listed in each function's comment. A failed transfer must change **nothing**.
**b) Server (8 marks)** — In `q25/server.ts`, implement **all four** routes below (`/clear` is done). Status codes: `200` success; `404` for `ACCOUNT_NOT_FOUND`; `409` for `INSUFFICIENT_FUNDS`; `400` for every other error. A query parameter that isn't supplied must reach the backend as `undefined`.

Tests: `npm test` (backend) and `npm run test-server` (server must be running).

**POST `/account/create`** — body `{ owner }` → `200 { accountId }`. Error: `INVALID_OWNER`.

**POST `/account/{accountId}/deposit`** — body `{ amount }` → `200 { balance }`. Errors: `INVALID_AMOUNT`, `ACCOUNT_NOT_FOUND`.

**POST `/transfer`** — body `{ fromId, toId, amount }` → `200 { fromBalance, toBalance }`. Errors: `INVALID_AMOUNT`, `SAME_ACCOUNT`, `ACCOUNT_NOT_FOUND`, `INSUFFICIENT_FUNDS`.

**GET `/account/{accountId}/transactions`** — optional query `limit` (1–50, default 10) and `offset` (0 or more, default 0) → `200 { transactions: [{ type, amount, balanceAfter }], total }`, most recent first. Errors: `ACCOUNT_NOT_FOUND`, `INVALID_PAGINATION`.

**DELETE `/clear`** → `200 {}`.

All errors have the shape `{ "error": "ERROR_CODE", "message": "Descriptive message" }`.

## 26. Temperature Converter — Testing (10 marks)
`convert` in `q26/temp.ts` converts a temperature between Celsius (`C`), Fahrenheit (`F`) and Kelvin (`K`), rounded to 2 decimal places. It throws an `Error` for bad input. It has no tests.

**a) Basic Coverage (6 marks)** — In `q26/temp.test.ts` write tests for `convert` to achieve **100% statement, branch, function and line coverage** of `temp.ts`.
- You may only make **1 function call per test**.
- Assume the implementation is correct. Test clarity is not assessed — only coverage.
- Run: `npm run test-temp`. View the report at `q26/coverage/index.html`.

**b) HTTP Coverage (4 marks)** — In `q26/server.test.ts` write HTTP tests for `POST /temperature/convert` (body `{ value, from, to }`; returns `200 { result }`, or `400 { error }` when `convert` throws) to achieve 100% statement coverage of `temp.ts` **and** `server.ts`.
- Start the server with coverage: `npm run start-coverage`, run `npm run test-server`, then stop with Ctrl+C to print the report.
- Hint: consider how you might reuse part (a).

## 27. API Design (10 marks)
A blogging site already has posts and logins. It now wants **comments and likes**. Requirements:
- A logged-in user can add a comment to a post (1–500 characters).
- Anyone logged in can list a post's comments using **cursor-based pagination**: a `limit` (1–50, default 10) and an optional `after` (the id of the last comment already seen). The response must tell the client what cursor to use for the next page, or that there are no more.
- A logged-in user can **like** a post and later **unlike** it. Liking a post you already like (or unliking one you don't) must not cause an error or change the count a second time. The response shows the post's current like count.
- A comment can be deleted by its author **or** by the author of the post, nobody else.
- Users identify themselves with a `SESSION` header.

In `q27/design.md` design **five** HTTP routes covering: add comment, list comments, like a post, unlike a post, delete a comment. For each route give:
- method + path, headers / query / path / body parameters (with example JSON)
- every success response (status + JSON body)
- every error response: status code, error code and when it occurs
- sensible use of HTTP methods and status codes (200 / 400 / 401 / 403 / 404)

Also answer in one or two sentences each: (i) why might cursor-based pagination be better than `page`/`pageSize` for a comment list that people are adding to? (ii) why did you choose the HTTP methods you did for like and unlike?

Use `q27/sample.md` as a guide to format. Hand-marked: clarity and completeness matter more than exact syntax. **Do not write in `sample.md`.**
