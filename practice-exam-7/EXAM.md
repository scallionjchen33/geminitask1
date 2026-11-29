# COMP1531 Practice Exam 7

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
const nums = [5, 12, 8, 3];
const result = nums
  .filter(n => n > 4)
  .map(n => n * 2)
  .reduce((a, b) => a + b, 0);
console.log(result);
```
- A) `50`
- B) `25`
- C) `16`
- D) `40`

**2.** Part of an API's swagger definition says:
```
POST /order/add
Request body:  { "item": string, "qty": integer }
200:           { "orderId": number }
400:           INVALID_ITEM  item is empty
               INVALID_QTY   qty is less than 1
```
Which request body results in a `400` response?
- A) `{ "item": "tea", "qty": 2 }`
- B) `{ "item": "tea", "qty": 1 }`
- C) `{ "item": "tea", "qty": 0 }`
- D) `{ "item": "cake", "qty": 5 }`

**3.** What does `git checkout feature` do?
- A) Creates a new commit on `main`
- B) Switches your working directory to the `feature` branch
- C) Merges `feature` into `main`
- D) Deletes the `feature` branch

**4.** For this function, which single call achieves 100% **statement** coverage but NOT 100% **branch** coverage?
```js
function report(x) {
  if (x > 0) {
    console.log('positive');
  }
}
```
- A) `report(-1)`
- B) `report(0)`
- C) `report(-5)`
- D) `report(1)`

**5.** A session token is `payload + HMAC(secret, payload)`. Which problem does the HMAC signature help the server detect?
- A) The payload has been tampered with
- B) The user has forgotten their password
- C) The connection is not encrypted
- D) Two users chose the same password

**6.** Which protocol is the best fit for a live chat that needs full-duplex, real-time communication?
- A) SMTP
- B) FTP
- C) WebSocket
- D) HTTP with one request per page load

**7.** Which of the following is an example of **essential** complexity?
- A) Converting data between two incompatible file formats
- B) Writing your own date-parsing class
- C) Hand-writing a JSON serialiser
- D) A business rule: refunds are only allowed within 30 days of purchase

**8.** In TypeScript, what does `end?: number` mean in a type?
- A) `end` may be omitted; if present it must be a number
- B) `end` must be a number or `null`
- C) `end` is always `undefined`
- D) `end` can be any type

**9.** Which statement best defines persistence in this course?
- A) Keeping data in a global variable while the program runs
- B) Storing program state to disk so that it outlives the process that created it
- C) Encrypting data before it is sent over the network
- D) Making a copy of the repository on GitLab

**10.** Which is an example of an **asynchronous** stand-up?
- A) Everyone standing in a circle in the lab
- B) A video call at 9:00 each day
- C) A quick chat at someone's desk
- D) Each member posting their update in the team chat when convenient

**11.** In a NoOps approach, who is responsible for releasing and operating the software?
- A) A separate operations team
- B) A release manager
- C) The developers, supported by automation such as serverless computing
- D) The customers

**12.** Which of the following is NOT a refactoring?
- A) Adding a new feature that users asked for
- B) Renaming a variable to make its purpose clearer
- C) Extracting repeated code into a function
- D) Replacing magic numbers with named constants

## Multi-Select
In `mcq.md`, write all options that are correct. It may be the case that no options are correct, or all options are correct. For example: `# 13. A B C` — or leave it blank if none are correct.

**13.** Multi-Select — A swagger (OpenAPI) file can describe which of the following?
- A) The endpoints that are available
- B) The parameters each endpoint expects and the status codes it can return
- C) The structure of a successful response body
- D) The server code that implements each endpoint, generated automatically
- E) Encryption of the data sent over the network

**14.** Multi-Select — Which statements about static verification are true?
- A) It checks properties of the code without running it
- B) It can catch type mismatches before the program runs
- C) TypeScript's type checking is an example
- D) It can prove that every possible behaviour of any program is correct
- E) It is usually seen as a more robust form of checking, but not everything can be verified statically

**15.** Multi-Select — Which statements about HTTP status codes are true?
- A) `2xx` codes indicate that the client made an error
- B) `4xx` codes indicate that the server crashed
- C) `500` means "page not found"
- D) `200` means the request failed
- E) `400` means the server has crashed

---

## 16. Requirements (4 marks)
In `q16.md`, classify each requirement as **functional** or **non-functional**. For each non-functional requirement also name its category (**product**, **organisational** or **external**). **(1 mark each)**

(i) *Users shall authenticate using their university ID.*
(ii) *The system shall allow a student to submit an assignment.*
(iii) *The system shall comply with the Privacy Act.*
(iv) *Downtime during business hours shall not exceed 5 minutes per day.*

## 17. Conceptual Modelling (4 marks)
A library lends books. A member can have many loans. Each loan is for exactly one book copy, and a book copy can appear in many loans over time. A loan has a due date and a "returned" flag. Members have a name and an email.

In `q17.md`:
- a) Draw a structural model (a UML class diagram or an ER diagram — text/ASCII or Mermaid is fine) showing the entities, their key attributes, and the relationships with multiplicities (e.g. one-to-many). **(3 marks)**
- b) Is this a structural or a behavioural model? Name one situation where you would use this kind of model. **(1 mark)**

## 18. Continuous Integration (4 marks)
```yaml
image: node:24

stages:
  - (1)
  - test

build-job:
  stage: (2)
  script:
    - (3)

test-job:
  stage: test
  script:
    - (4)
```
In `q18.md`:
- a) Fill in the four blanks (1)–(4) so that this pipeline installs the project's dependencies and then runs its tests. **(2 marks)**
- b) A developer opens a merge request and `test-job` fails. What happens in GitLab, what should the developer do, and what is the "runner"? **(2 marks)**

## 19. Reading HTTP Traffic (4 marks)
An engineer is reading the server logs:
```
1.  GET    /users/99                    -> 404 Not Found
2.  POST   /orders                      -> 500 {"error":"Cannot read properties of undefined (reading 'price')"}
3.  DELETE /admin/users/5   (role: student) -> 403 Forbidden
4.  GET    /profile         (no Authorization header) -> 401 Unauthorized
```
In `q19.md`:
- a) For each line, say whether the problem is on the client side or the server side. **(1 mark)**
- b) For lines 2 and 3, explain the most likely cause. **(2 marks)**
- c) Which line(s) should trigger an alert for the DevOps / site reliability team, and why? **(1 mark)**

## 20. Cyclomatic Complexity (5 marks)
In `q20.md`:
- a) A control-flow graph has 12 nodes and 14 edges. What is its cyclomatic complexity? **(1 mark)**
- b) What is the cyclomatic complexity of this function? Show your working. **(2 marks)**
```js
function dedupe(list) {
  if (list.length === 0) {
    return [];
  }
  const seen = [];
  for (const x of list) {
    if (seen.includes(x)) {
      continue;
    }
    seen.push(x);
  }
  return seen;
}
```
- c) Write a function that contains a loop and has a cyclomatic complexity of **exactly 3**. State where the decision points are. **(2 marks)**

---

## 21. Small Functions (10 marks)
Complete the functions in `q21/assorted.js`. Do NOT modify function prototypes.

| Function | Marks |
|---|---|
| `padNumber(n, width)` — pad with leading zeros | 2 |
| `swapKeysAndValues(obj)` — swap an object's keys and values | 2 |
| `applyN(fn, n, x)` — apply a function `n` times | 3 |
| `longestStreak(arr)` — longest run of equal neighbouring values | 3 |

Run: `cd q21 && npm test`

## 22. Type Safety & Linting (10 marks)
Based on the JSDoc comments and your understanding of each function, modify `q22/schedule.ts` so that it is **type-safe and lint free**.
- You must type all function parameters and return types.
- You must fix wrong parameter/return types to match the JSDoc (note optional parameters/properties, and the fixed set of visibility values).
- You may create interfaces or type aliases (in `interface.ts` or the main file).
- You must NOT modify variable names, function prototypes, parameters or logic.
- Remove anything that makes the linter fail.

Validate with `npm test`, `npm run tsc` and `npm run lint` inside `q22`.

## 23. Order State Machine (10 marks)
An online order moves through states as events happen. The states, events and the allowed transitions are in `q23/util.ts` (`transitions[state][event]` gives the new state, or `undefined` if the event isn't allowed in that state). Complete `q23/transition.ts` and `q23/replay.ts`. Do NOT modify function prototypes or parameters. Validate with `npm test`.

```
created  --pay-->     paid          created --cancel--> cancelled
paid     --ship-->    shipped       paid    --cancel--> refunded
shipped  --deliver--> delivered     delivered --refund--> refunded
```

### a) `transition.ts > nextState(state, event)` (5 marks)
Returns the new state. `state` and `event` are plain strings (they might not be valid). Throw an `Error` with the EXACT message:

| Condition | Error message |
|---|---|
| `state` is not one of `states` | `Unknown state '<state>'.` |
| `event` is not one of `events` | `Unknown event '<event>'.` |
| the event is not allowed in that state | `Cannot '<event>' an order that is '<state>'.` |

Errors are checked in the order listed. Names are case-sensitive.

### b) `replay.ts > replay(eventList, start)` (5 marks)
Applies the events **in order** to an order that begins in `start` (default `'created'`) using `nextState`, and returns `{ finalState, applied, skipped }`:
- `applied`: the events that were applied successfully, in order
- `skipped`: `{ event, reason }` for each event that could not be applied (`reason` = the error message), in order. A skipped event does **not** stop the replay and does **not** change the state.
- `finalState`: the state after all events have been processed

## 24. League Table (10 marks)
Complete the functions in `q24/league.ts`. Validate with `npm test`. **Only matches with `played: true` count.**

- a) `buildTable()` — build the league table. A win is worth 3 points and a draw 1 point each. A team only appears if it has played at least one match. Sort the rows by **points** (highest first), then **goal difference** (`goalsFor − goalsAgainst`, highest first), then **team name A–Z**. (6 marks)
- b) `topAttack()` — the team that scored the most goals across played matches; on a tie, the alphabetically first team; `undefined` if nothing has been played. *(Hint: you may reuse `buildTable`.)* (4 marks)

## 25. Accounts & Sessions API (14 marks)
You are building the login system of a web app. Passwords are stored as **salted hashes** and users log in to get a **session token**.

**a) Backend (6 marks)** — In `q25/auth.ts`, implement `login`, `logout`, `getMe` and `changePassword`. `register`, `clear` and the helpers (hashing, finding users) are done.
**b) Server (8 marks)** — In `q25/server.ts`, implement **all** routes below (`/clear` is done). The session token is sent in a **`token` header**. Status codes: `200` success, `401` for `INVALID_TOKEN`, `403` for `WRONG_PASSWORD`, `400` for every other error.

Tests: `npm test` (backend) and `npm run test-server` (server must be running).

**POST `/auth/register`** — body `{ email, password }` → `200 { userId }`. Errors (in order): `INVALID_EMAIL`, `INVALID_PASSWORD` (needs 8+ characters, a letter and a digit), `EMAIL_TAKEN` (case-insensitive).

**POST `/auth/login`** — body `{ email, password }` → `200 { token }`. Every login creates a **new** token; a user can have several active tokens. Error: `INVALID_CREDENTIALS` — used for **both** an unknown email and a wrong password.

**POST `/auth/logout`** — header `token` → `200 {}`. Only that token is invalidated. Error: `INVALID_TOKEN` (missing or not active).

**GET `/me`** — header `token` → `200 { userId, email }`. Error: `INVALID_TOKEN`.

**PUT `/me/password`** — header `token`; body `{ oldPassword, newPassword }` → `200 {}`. Errors (in order): `INVALID_TOKEN`, `WRONG_PASSWORD` (old password incorrect), `INVALID_PASSWORD` (new password rules as above), `SAME_PASSWORD` (new equals old). On success, **all of that user's OTHER tokens are invalidated**; the token used for the request stays valid.

**DELETE `/clear`** → `200 {}`.

All errors have the shape `{ "error": "ERROR_CODE", "message": "Descriptive message" }`.

## 26. RPN Calculator — Testing (10 marks)
`evaluateRpn` in `q26/rpn.ts` evaluates Reverse Polish Notation expressions such as `"3 4 +"` (= 7). It throws an `Error` for bad input. It has no tests.

**a) Basic Coverage (6 marks)** — In `q26/rpn.test.ts` write tests for `evaluateRpn` to achieve **100% statement, branch, function and line coverage** of `rpn.ts`.
- You may only make **1 function call per test**.
- Assume the implementation is correct. Test clarity is not assessed — only coverage.
- Run: `npm run test-rpn`. View the report at `q26/coverage/index.html`.

**b) HTTP Coverage (4 marks)** — In `q26/server.test.ts` write HTTP tests for `POST /rpn/evaluate` (body `{ expression }`; returns `200 { result }`, or `400 { error }` when the calculator throws) to achieve 100% statement coverage of `rpn.ts` **and** `server.ts`.
- Start the server with coverage: `npm run start-coverage`, run `npm run test-server`, then stop with Ctrl+C to print the report.
- Hint: consider how you might reuse part (a).

## 27. API Design (10 marks)
A university society wants an **event RSVP** system. Requirements:
- An organiser can create an event with a title (1–80 characters), a date and a capacity (at least 1).
- Anyone logged in can list events. The list is **paginated** using `page` and `pageSize` query parameters, and can optionally be filtered to upcoming events only. The response must let a client work out how many pages there are.
- A logged-in user can RSVP to an event. If the event is full they are put on the **waitlist** instead. A user can't RSVP twice to the same event.
- The organiser of an event can update its title, date and capacity.
- Users identify themselves with a `SESSION` header.

In `q27/design.md` design **four** HTTP routes covering: create event, list events (paginated), RSVP, update event. For each route give:
- method + path, headers / query / path / body parameters (with example JSON)
- every success response (status + JSON body)
- every error response: status code, error code and when it occurs
- sensible use of HTTP methods and status codes (200 / 400 / 401 / 403)

For the update route, you must choose between **PUT** and **PATCH** and justify your choice in one sentence.

Use `q27/sample.md` as a guide to format. Hand-marked: clarity and completeness matter more than exact syntax. **Do not write in `sample.md`.**
