# COMP1531 Practice Exam 4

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

**1.** Which Agile framework uses time-boxed sprints and has defined roles such as Scrum Master and Product Owner?
- A) Kanban
- B) Extreme Programming (XP)
- C) Scrum
- D) Waterfall

**2.** Which of the following is NOT one of the three standard stand-up questions?
- A) What did I do?
- B) What problems am I facing?
- C) What am I going to do?
- D) Who wrote the most code?

**3.** A developer has finished work on a feature branch. According to the course, what should happen next?
- A) Force-push the branch over `main`
- B) Open a merge request so the change can be reviewed and checked by the pipeline
- C) Delete the branch and re-write the code on `main`
- D) Check out `main` locally and merge the branch via the command line

**4.** A resource at `/users/5` has the fields `name`, `email` and `age`. A client sends `PUT /users/5` with the body `{ "name": "Sam" }`. In a strict implementation, what happens?
- A) The resource is replaced by `{ name: "Sam" }`, so `email` and `age` are lost
- B) Only `name` is updated; `email` and `age` are kept
- C) The server creates a second user
- D) The server must always return 404

**5.** What is the cyclomatic complexity of this function?
```js
function sumPositives(nums) {
  let total = 0;
  for (const n of nums) {
    if (n > 100) {
      total += 100;
    } else if (n > 0) {
      total += n;
    }
  }
  return total;
}
```
- A) 3
- B) 4
- C) 5
- D) 6

**6.** Which statement about black-box testing is TRUE?
- A) It requires reading the implementation so each line can be tested
- B) It can only be used for user interfaces
- C) It treats a function as an abstraction and tests its behaviour against the specification
- D) It can only be used with compiled languages

**7.** Which pair describes the design goal for software modules?
- A) High coupling, high cohesion
- B) High coupling, low cohesion
- C) Low coupling, low cohesion
- D) Loose coupling, high cohesion

**8.** A requirement says prices are in AUD only, but a developer adds support for 12 currencies "just in case". Which principle is violated?
- A) YAGNI
- B) DRY
- C) SRP
- D) KISS

**9.** Which of the following is characteristic of the EAFP style of error handling?
- A) Check every precondition before performing an operation
- B) Avoid exceptions entirely
- C) Assume the operation will work and use `try…catch` to recover if it doesn't
- D) Return error codes from every function

**10.** Which statement about hashing and encryption is correct?
- A) A hash can be reversed with the right key
- B) Encryption is a one-way transformation
- C) Hashing and encryption are the same thing with different names
- D) A salted hash cannot be reversed to the original password, whereas encrypted data can be decrypted with the key

**11.** In the course project's simple in-file persistence approach, when should the state be loaded and saved?
- A) Load on every request, never save
- B) Load when the server starts; save at the end of route calls (or on a timer)
- C) Save when the server starts; load when it stops
- D) Only save when Ctrl+C is pressed

**12.** In Continuous Deployment, what is the only thing that stops a change from automatically reaching production?
- A) A failed automated check in the pipeline
- B) A manual sign-off from a release manager
- C) A weekly release window
- D) A meeting with the product owner

## Multi-Select
In `mcq.md`, write all options that are correct. It may be the case that no options are correct, or all options are correct. For example: `# 13. A B C`

**13.** Multi-Select — Which statements about Scrum, Kanban and XP are true?
- A) Scrum uses time-boxed sprints
- B) Kanban visualises work on a board and limits work in progress
- C) XP emphasises technical practices such as test-driven development
- D) Scrum lets the team freely change the sprint scope mid-sprint
- E) Kanban has fixed 2–4 week iterations

**14.** Multi-Select — Which of the following are sources of **accidental** complexity?
- A) Writing your own date-parsing class from scratch
- B) Implementing the 30 features the client asked for
- C) Hand-rolling a JSON serialiser
- D) Converting data between two incompatible formats
- E) The business rule that refunds depend on the purchase date

**15.** Multi-Select — Which statements about TypeScript are true?
- A) It performs static type checking
- B) The browser runs TypeScript directly with no conversion step
- C) It is built on JavaScript and outputs JavaScript
- D) It infers types where it can
- E) `tsc --noEmit` type-checks without producing output files

---

## 16. Requirements Engineering (4 marks)
In `q16.md`:
- a) Explain the difference between requirements **verification** and **validation**. Which of the two is a user acceptance test, and why? **(2 marks)**
- b) A requirement states: *"Students shall be able to withdraw a submitted assignment at any time before the due date."* Write **two** scenario-based acceptance criteria for it. **(2 marks)**

## 17. Accidental and Essential Complexity (4 marks)
You are building an HTTP route that takes a postcode and returns the distance to the nearest hospital. You plan to write your own HTTP client over raw TCP sockets, write your own JSON serialiser, and implement the distance formula and the nearest-hospital search yourself.

In `q17.md`:
- a) Classify the parts of this plan as accidental or essential complexity. Justify your answer. **(2 marks)**
- b) Describe two engineering decisions that would reduce the accidental complexity. **(2 marks)**

## 18. Teamwork & Git (4 marks)
A team of four all push directly to `main` with no review. One commit breaks the build the night before a demo. A teammate has not replied to any message for five days.

In `q18.md`:
- a) Explain **two** ways merge requests and a CI pipeline would have prevented the broken build. **(2 marks)**
- b) What steps should the team take about the unresponsive teammate? **(2 marks)**

## 19. Exceptions (4 marks)
```js
function readPort(config) {
  if (config !== undefined && config.server !== undefined && typeof config.server.port === 'number') {
    return config.server.port;
  }
  return 8080;
}
```
In `q19.md`:
- a) Which error-handling convention (EAFP or LBYL) does this use? Rewrite the function in the **other** style. **(2 marks)**
- b) Give one advantage and one disadvantage of each style, and say which you would pick here. **(2 marks)**

## 20. Cyclomatic Complexity (5 marks)
```js
function applyDiscount(cart, isMember, code) {
  let total = 0;

  for (const item of cart) {
    if (item.onSale) {
      total += item.price * 0.8;
    } else {
      total += item.price;
    }
  }

  if (isMember) {
    if (code === "VIP") {
      total *= 0.7;
    } else if (code === "SAVE10") {
      total *= 0.9;
    }
  }

  while (total > 1000) {
    total -= 100;
  }

  return total;
}
```
In `q20.md`:
- a) What is the cyclomatic complexity of this function? Show your working. **(2 marks)**
- b) Can the function be simplified to reduce its cyclomatic complexity while preserving its behaviour? Justify with a code example. **(3 marks)**

---

## 21. Assorted JavaScript (10 marks)
Complete the functions in `q21/assorted.js`. Do NOT modify function prototypes.

| Function | Marks |
|---|---|
| `partition(arr, predicate)` — split into `[passing, failing]` | 2 |
| `deepFlatten(arr)` — flatten any depth of nesting | 3 |
| `memoize(fn)` — cache a single-argument function's results | 3 |
| `rotate(arr, k)` — rotate right by `k` places (any integer `k`) | 2 |

Run: `cd q21 && npm test`

## 22. Type Safety & Linting (10 marks)
Based on the JSDoc comments and your understanding of each function, modify `q22/tasks.ts` so that it is **type-safe and lint free**.
- You must type all function parameters and return types.
- You must fix wrong parameter/return types to match the JSDoc (statuses are a fixed set of values).
- You may create interfaces or type aliases (in `interface.ts` or the main file).
- You must NOT modify variable names, function prototypes, parameters or logic.
- Remove anything that makes the linter fail.

Validate with `npm test`, `npm run tsc` and `npm run lint` inside `q22`.

## 23. Hackathon Registration (10 marks)
Complete `q23/validate.ts` and `q23/process.ts`. Do NOT modify function prototypes or parameters. Validate with `npm test`.

### a) `validate.ts > validateTeam()` (5 marks)
Returns `"Team accepted."` on success, otherwise throws an `Error` with the EXACT message:

| Condition | Error message |
|---|---|
| Any required field is missing (`undefined`) | `Incomplete team profile. Missing fields; 'x', 'y'.` — alphabetical order |
| `teamName` is shorter than 3 or longer than 20 characters | `Team name '<name>' must be 3-20 characters.` |
| `contactEmail` doesn't match `emailRegex` | `Invalid contact email '<email>'.` |
| `members` has fewer than 2 or more than 4 entries | `Team has '<n>' members; must be 2-4.` |
| `track` is `'AI'` and `hasMentor` is false | `AI track teams must include a mentor.` |

If several errors apply, throw them in the order listed. *Careful: `false` and `[]` are not "missing".*

### b) `process.ts > processTeams()` (5 marks)
Takes an array of profiles and returns a `Report` with:
- `accepted`: the team names that passed validation, in input order
- `rejected`: for every team that failed, `{ teamName, reason }` (reason = the error message), in input order. `teamName` may be `undefined` for incomplete profiles.

Extra rule: if a team passes validation but its `teamName` was **already accepted earlier in the same batch**, reject it with the reason `Team name '<name>' already registered.` A team that failed validation does *not* reserve its name.

## 24. Gym Bookings (10 marks)
Complete the functions in `q24/gym.ts`. Validate with `npm test`.

```ts
type BookingStatus = 'confirmed' | 'cancelled' | 'waitlisted';
type Plan = 'Basic' | 'Plus' | 'Premium';
type Studio = 'Surry Hills' | 'Newtown' | 'Bondi';
type ClassType = 'Yoga' | 'Spin' | 'HIIT';
type Protein = 'None' | 'Shake' | 'Bar';
// see gym.ts for ClassBooking
```
**Only bookings with status `'confirmed'` are counted in any report.**

**Pricing:** Yoga $20, Spin $25, HIIT $30. Peak-time sessions add a $5 surcharge to the class fee. The *class fee (including any surcharge)* is then discounted by plan: Basic 0%, Plus 10%, Premium 20%. Add-ons are never discounted: towel hire $3, guest pass $15 each, protein Shake $8 / Bar $5 / None $0.

- a) `bookingsByClassType()` — number of confirmed bookings for each class type. (5 marks)
- b) `totalRevenueByPlan()` — total revenue grouped by the member's plan. (5 marks)

## 25. Bike Share API (14 marks)
You are building a REST API for a city bike-share scheme.

**a) Backend (6 marks)** — In `q25/stations.ts`, implement `stationSearch`, `stationChangeBikes` and `stationRemove`. `stationAdd`, `stationList` and `clear` are done.
**b) Server (8 marks)** — In `q25/server.ts`, implement **all** routes below (`/clear` is done). Use `200` on success, `403` for `INVALID_ROLE`, `400` for every other error.

Tests: `npm test` (backend) and `npm run test-server` (server must be running).

**POST `/station/add`** — body `{ name, suburb, capacity, bikesAvailable }` → `200 { stationId }`. Ids start at 1, increment and are never reused. Errors (in this order): `INVALID_NAME` (empty or > 30 chars), `INVALID_SUBURB` (empty), `INVALID_CAPACITY` (not an integer 5–50), `INVALID_BIKES` (not an integer 0–capacity), `INVALID_STATION` (name already exists).

**GET `/station/list`** → `200 { stations: [...] }` in creation order. A station is `{ stationId, name, suburb, capacity, bikesAvailable }`.

**GET `/station/search`** — optional query params, all provided filters must match:
- `suburb` — case-insensitive **exact** match
- `minBikes` — stations with `bikesAvailable >= minBikes`
- `hasSpace` — `true`: stations with at least one free dock (`bikesAvailable < capacity`); `false`: full stations

→ `200 { stations: [...] }`. Errors (in order): `INVALID_MIN_BIKES` (not a number, or negative), `INVALID_HAS_SPACE` (present but not `true` or `false`).

**PUT `/station/{stationId}/bikes`** — body `{ change }`. A negative `change` means bikes were rented, positive means bikes were returned. → `200 { bikesAvailable }` (the new count). Errors (in order): `INVALID_STATION_ID`, `INVALID_CHANGE` (not a non-zero integer), `INSUFFICIENT_BIKES` (count would go below 0), `STATION_FULL` (count would exceed capacity). A failed request changes nothing.

**DELETE `/station/{stationId}`** — header `role` must be `admin`. → `200 {}`. Errors (in order): `INVALID_ROLE` (403), `INVALID_STATION_ID` (400).

**DELETE `/clear`** → `200 {}`.

All errors have the shape `{ "error": "ERROR_CODE", "message": "Descriptive message" }`.

## 26. Fraud Check — Testing (10 marks)
A bank's `assessTransaction` function in `q26/transaction.ts` decides whether to `approve`, `review` or `decline` a card payment. It has no tests.

**a) Basic Coverage (6 marks)** — In `q26/transaction.test.ts` write tests for `assessTransaction` to achieve **100% statement, branch, function and line coverage** of `transaction.ts`.
- You may only make **1 function call per test**.
- Assume the implementation is correct. Test clarity is not assessed — only coverage.
- Run: `npm run test-transaction`. View the report at `q26/coverage/index.html`.

**b) HTTP Coverage (4 marks)** — In `q26/server.test.ts` write HTTP tests for `POST /transaction/assess` (body `{ account, tx }`, returns `{ decision }`) to achieve 100% statement coverage of `transaction.ts` **and** `server.ts`.
- Start the server with coverage: `npm run start-coverage`, run `npm run test-server`, then stop with Ctrl+C to print the report.
- Hint: consider how you might reuse part (a).

## 27. API Design (10 marks)
The CSE help desk wants a **tutor consultation queue**. Requirements:
- Students join the queue for a course with a short description of their question (1–200 characters). A student can only be in one queue at a time.
- A student can see their position in the queue, and can leave it at any time.
- Tutors can see the full queue for a course, in order.
- A tutor can "call next", which removes the first student from a course's queue and returns them.
- Students identify themselves with a `SESSION` header; tutors' sessions are distinguishable from students' sessions.

In `q27/design.md` design **four** HTTP routes covering: join queue, view own position, view full queue (tutor), call next (tutor). For each route give:
- method + path, headers / query / path / body parameters (with example JSON)
- every success response (status + JSON body)
- every error response: status code, error code and when it occurs
- sensible use of HTTP methods and status codes (200 / 400 / 401 / 403)

Use `q27/sample.md` as a guide to format. Hand-marked: clarity and completeness matter more than exact syntax. **Do not write in `sample.md`.**
