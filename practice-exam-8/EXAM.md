# COMP1531 Practice Exam 8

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
const a = [1, 2, 3];
const b = a;
const c = [...a];
b.push(4);
console.log(a.length, c.length);
```
- A) `3 3`
- B) `4 4`
- C) `4 3`
- D) `3 4`

**2.** What happens when this TypeScript is compiled with `tsc`?
```ts
type Role = 'agent' | 'customer';
const r: Role = 'admin';
```
- A) A compile-time type error is reported
- B) It compiles, then throws when the program runs
- C) It compiles and `r` holds `'admin'`
- D) It compiles and `r` becomes `undefined`

**3.** A server loads `data.json` when it starts and saves the data to `data.json` at the end of every route that changes it. The server process crashes between two requests. What is lost?
- A) All data, because it was held in memory
- B) Everything since the server was last started
- C) Nothing that was already acknowledged to a client
- D) Only the data from the most recent GET request

**4.** Which design best fits "cancel booking 7"?
- A) `GET /cancelBooking?id=7`
- B) `DELETE /booking/7`
- C) `POST /booking/cancel/7`
- D) `GET /booking/7/delete`

**5.** Why is a random salt added to a password before hashing it?
- A) It makes the hash reversible so users can recover passwords
- B) It makes the stored hash shorter
- C) It means the server never needs to compare hashes
- D) It stops two users with the same password from having the same stored hash

**6.** What is the main purpose of a **work-in-progress (WIP) limit** on a Kanban board?
- A) To make sure every developer works on three things at once
- B) To limit how much is in progress at once so that bottlenecks show up
- C) To limit how many tasks can ever be added to the backlog
- D) To stop the team from deploying more than once a week

**7.** One function validates a form, writes to the database and then sends an email. Which design principle does this most directly violate?
- A) Single Responsibility Principle
- B) YAGNI
- C) KISS
- D) Open/Closed Principle

**8.** What is the cyclomatic complexity of this function?
```js
function f(a) {
  if (a > 0) {
    while (a > 10) {
      a -= 10;
    }
  } else if (a < -5) {
    a = 0;
  }
  return a;
}
```
- A) 3
- B) 4
- C) 5
- D) 6

**9.** Which set of calls achieves 100% **branch** coverage of `grade`?
```js
function grade(x) {
  if (x >= 50) {
    return 'P';
  }
  return 'F';
}
```
- A) `grade(50)` only
- B) `grade(49)` only
- C) `grade(50)` and `grade(10)`
- D) `grade(60)` and `grade(100)`

**10.** "The system shall return search results within 2 seconds" is which kind of requirement?
- A) Functional
- B) Non-functional (organisational)
- C) Non-functional (external)
- D) Non-functional (product)

**11.** In the testing pyramid, which kind of test should there be the most of?
- A) Unit tests
- B) Integration tests
- C) End-to-end (UI) tests
- D) Manual acceptance tests

**12.** Which snippet follows the **EAFP** ("easier to ask forgiveness than permission") style?
- A) `if (key in obj) { use(obj[key]); }`
- B) `if (typeof x === 'number') { use(x); }`
- C) `try { use(obj[key]); } catch (e) { handle(e); }`
- D) `if (list.length > 0) { use(list[0]); }`

## Multi-Select
In `mcq.md`, write all options that are correct. It may be the case that no options are correct, or all options are correct. For example: `# 13. A B C` — or leave it blank if none are correct.

**13.** Multi-Select — Which statements about GitLab CI/CD are true?
- A) A runner is a machine that executes the jobs
- B) Stages run in the order they are listed
- C) Jobs in the same stage may run in parallel
- D) By default, later stages still run after a job in an earlier stage has failed
- E) The pipeline is described in a `.gitlab-ci.yml` file in the repository

**14.** Multi-Select — Which are good reasons to send an authentication token in a **header** rather than in the URL?
- A) URLs often end up in server logs and browser history
- B) Headers are always encrypted, even over plain HTTP
- C) A URL containing a token is easy to share by accident
- D) A GET request cannot have a body
- E) A header works for every HTTP method, including ones with no body

**15.** Multi-Select — Which are benefits of refactoring?
- A) The code becomes easier to read
- B) New features become easier to add
- C) Duplicated code is reduced
- D) The code becomes easier to test
- E) The cost of future changes goes down

---

## 16. Writing a Use Case (4 marks)
A support-desk system lets customers raise tickets and agents work on them. A customer can close a ticket **they own**. Closing is not allowed if the ticket is already closed.

In `q16.md`, write a use case for **"Customer closes their own support ticket"** with:
- the actor(s) and the preconditions **(1 mark)**
- a main success scenario of at least four numbered steps (user action / system response) **(2 marks)**
- one alternative (extension) flow, saying which step it branches from **(1 mark)**

## 17. Black-Box Test Design (4 marks)
You are given only this specification, not the code:

> `shippingCost(weightKg: number, express: boolean): number`
> The weight must be greater than 0 and at most 30, otherwise an `Error` is thrown.
> Weights up to and including 1 kg cost 5. Weights above 1 kg, up to and including 5 kg, cost 9. Weights above 5 kg cost 15.
> If `express` is true, 10 is added to the cost.

In `q17.md`:
- a) List the equivalence classes (valid and invalid) for `weightKg`. **(2 marks)**
- b) Give **at least six** test cases (inputs and expected result or error). Together they must cover every class and the boundaries between them, and each one should say why it is there. **(2 marks)**

## 18. Persistence (4 marks)
A small server keeps all of its state in one object. It must survive restarts. In `q18.md`:
- a) Write the bodies of `load()` and `save()`. `load()` reads `data.json` into `data` if the file exists (otherwise it keeps the empty starting data) and `save()` writes `data` to `data.json`. **(3 marks)**
- b) Say where the server should call each of them, and why. **(1 mark)**

## 19. Design Principles & Refactoring (4 marks)
```js
function checkout(cart, user) {
  let total = 0;
  for (const item of cart) {
    total += item.price * item.qty;
  }
  if (user.type === 'student') {
    total = total - total * 0.15;
  }
  if (user.type === 'staff') {
    total = total - total * 0.15;
  }
  total = total + total * 0.1;
  console.log('Charging ' + total);
  db.save({ user: user.id, total: total });
  email.send(user.email, 'Receipt: ' + total);
  return total;
}
```
In `q19.md`:
- a) Name **two** design principles this code violates and point to the lines that show it. **(2 marks)**
- b) Show how you would refactor it (function signatures and short bodies are enough). **(2 marks)**

## 20. Cyclomatic Complexity (5 marks)
In `q20.md`:
- a) A control-flow graph has 8 nodes and 9 edges. What is its cyclomatic complexity? **(1 mark)**
- b) What is the cyclomatic complexity of `classify()`? Show your working. **(2 marks)**
- c) A function has cyclomatic complexity 6. What does that tell you about testing it, and about maintaining it? **(2 marks)**

---

## 21. Small Functions (10 marks)
Complete the functions in `q21/assorted.js`. Do NOT modify function prototypes.

| Function | Marks |
|---|---|
| `wordsStartingWith(str, letter)` — words starting with a letter, ignoring case | 2 |
| `zipObject(keys, values)` — build an object from two arrays | 2 |
| `runningMax(nums)` — the largest value seen so far, at each position | 3 |
| `topN(nums, n)` — the n largest numbers, without changing the input | 3 |

Run: `cd q21 && npm test`

## 22. Type Safety & Linting (10 marks)
Based on the JSDoc comments and your understanding of each function, modify `q22/recipe.ts` so that it is **type-safe and lint free**.
- You must type all function parameters and return types.
- You must fix wrong parameter/return types to match the JSDoc (note optional parameters and optional properties).
- You may create interfaces or type aliases (in `interface.ts` or the main file).
- You must NOT modify variable names, function prototypes, parameters or logic.
- Remove anything that makes the linter fail.

Validate with `npm test`, `npm run tsc` and `npm run lint` inside `q22`.

## 23. Room Bookings (10 marks)
Times are whole numbers of **minutes since midnight** and an `Interval` is the half-open range `[start, end)`: it includes `start` but not `end` (see `q23/util.ts`). Complete the three functions in `q23/interval.ts`. Do NOT modify function prototypes. Validate with `npm test` inside `q23`.

- a) `overlaps(a, b)` — do two intervals share any time? Intervals that only touch (e.g. 60–120 and 120–180) do **not** overlap. Throw `Error('Invalid interval')` if either interval does not have `start < end`. **(3 marks)**
- b) `findConflicts(bookings)` — every pair of bookings in the **same room** that overlap, as `[idOfEarlier, idOfLater]` (positions in the list). Pairs are ordered by the first booking's position, then the second's. *(Hint: reuse `overlaps`.)* **(3 marks)**
- c) `freeSlots(bookings, room, dayStart, dayEnd)` — the free time in one room between `dayStart` and `dayEnd`, as intervals in time order. Bookings in other rooms are ignored; bookings in the room may overlap each other, arrive in any order and stick out of the day. Never return a zero-length interval. **(4 marks)**

## 24. Survey Results (10 marks)
Complete the functions in `q24/survey.ts`. Each `Answer` is one person's rating (1 to 5) for one question. Validate with `npm test` inside `q24`.

- a) `averageByQuestion(answers)` — the average rating for each question, **rounded to 1 decimal place**. Questions with no answers don't appear. **(4 marks)**
- b) `rankQuestions(answers)` — questions from highest average to lowest, **using the rounded averages**. Questions with the same rounded average are ordered A–Z. **(3 marks)**
- c) `distribution(answers, question)` — an array of 5 numbers: how many 1s, 2s, 3s, 4s and 5s that question received. Ratings outside 1–5, or that aren't whole numbers, are ignored. An unknown question gives five zeros. **(3 marks)**

## 25. Helpdesk Tickets API (14 marks)
You are building the back end of a helpdesk. Users identify themselves with two **headers**: `userid` (a positive whole number) and `role` (`agent` or `customer`).

**a) Backend (6 marks)** — In `q25/tickets.ts`, implement `createTicket`, `listTickets`, `assignTicket` and `closeTicket`. `clear` and the helpers are done. Error conditions are checked in the order listed in each function's comment.
**b) Server (8 marks)** — In `q25/server.ts`, implement **all four** routes below (`/clear` is done). Status codes: `200` success, `401` for `INVALID_USER`, `403` for `INVALID_ROLE` and `NOT_OWNER`, and `400` for every other error. A missing `userid` header must give `INVALID_USER` (not a crash).

Tests: `npm test` (backend) and `npm run test-server` (server must be running).

**POST `/ticket/create`** — header `userid`; body `{ title, description }` → `200 { ticketId }`. Errors: `INVALID_USER`, `INVALID_TITLE` (empty, or more than 50 characters).

**GET `/ticket/list`** — headers `userid`, `role`; optional query `status` (`open`, `assigned` or `closed`) → `200 { tickets: [{ ticketId, title, status }] }`. Customers only see their own tickets; agents see every ticket. Errors: `INVALID_USER`, `INVALID_ROLE`, `INVALID_STATUS`.

**PUT `/ticket/{ticketId}/assign`** — headers `userid`, `role` (must be `agent`); body `{ agentId }` → `200 {}`. Status becomes `assigned`. Errors: `INVALID_USER`, `INVALID_ROLE`, `INVALID_TICKET`, `INVALID_AGENT`, `INVALID_STATE` (ticket already closed).

**POST `/ticket/{ticketId}/close`** — headers `userid`, `role` → `200 {}`. Agents can close any ticket; customers only their own. Errors: `INVALID_USER`, `INVALID_ROLE`, `INVALID_TICKET`, `NOT_OWNER`, `INVALID_STATE` (already closed).

**DELETE `/clear`** → `200 {}`.

All errors have the shape `{ "error": "ERROR_CODE", "message": "Descriptive message" }`.

## 26. Duration Formatter — Testing (10 marks)
`formatDuration` in `q26/format.ts` turns a number of seconds into text, e.g. `3725` → `'1h 2m 5s'` (or `'1 hour 2 minutes 5 seconds'` when `long` is true). It throws an `Error` for bad input. It has no tests.

**a) Basic Coverage (6 marks)** — In `q26/format.test.ts` write tests for `formatDuration` to achieve **100% statement, branch, function and line coverage** of `format.ts`.
- You may only make **1 function call per test**.
- Assume the implementation is correct. Test clarity is not assessed — only coverage.
- Run: `npm run test-format`. View the report at `q26/coverage/index.html`.

**b) HTTP Coverage (4 marks)** — In `q26/server.test.ts` write HTTP tests for `POST /duration/format` (body `{ seconds, long }`; returns `200 { text }`, or `400 { error }` when `formatDuration` throws) to achieve 100% statement coverage of `format.ts` **and** `server.ts`.
- Start the server with coverage: `npm run start-coverage`, run `npm run test-server`, then stop with Ctrl+C to print the report.
- Hint: consider how you might reuse part (a).

## 27. API Design — Critique and Redesign (10 marks)
A gym's first attempt at a class-booking API has these routes. Members identify themselves with a `SESSION` header **or** by putting their `userId` and `password` in the URL.

```
1. GET  /getClasses?userId=5&password=hunter2        -> 200 [ { "id": 3, "name": "Yoga", "spots": 0 }, ... ]   (every class ever)
2. GET  /book?classId=3&userId=5                      -> 200 { "ok": true }                                    (creates a booking)
3. POST /classes/delete/3                             -> 200 { "ok": true }                                    (cancels a booking)
4. GET  /bookings/all                                 -> 200 [ ...every member's bookings... ]
   Any failure (bad id, class full, not logged in)   -> 200 { "ok": false, "msg": "something went wrong" }
```

In `q27/design.md`:
- **a) Critique (5 marks)** Identify **five** different problems with this design. For each, name the problem, say which route(s) it affects and explain why it is a problem.
- **b) Redesign (5 marks)** Design **four** HTTP routes that replace routes 1–4: list classes (**paginated**, optionally only classes that still have spots), book a class (a full class puts the member on a waitlist), cancel a booking, and list the logged-in member's own bookings. For each route give the method + path, the header/query/path/body parameters (with example JSON), every success response and every error response (status code, error code and when it occurs).

Use `q27/sample.md` as a guide to format. Hand-marked: clarity and completeness matter more than exact syntax. **Do not write in `sample.md`.**
