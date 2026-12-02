# COMP1531 Practice Exam 12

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
let a = 1;
let b = 2;
[a, b] = [b, a];
console.log(a, b);
```
- A) `1 2`
- B) `1 1`
- C) `2 1`
- D) `2 2`

**2.** What is printed?
```js
console.log(typeof null, typeof [], typeof undefined);
```
- A) `null object undefined`
- B) `object object undefined`
- C) `object array undefined`
- D) `null array undefined`

**3.** What is printed?
```js
const r = [1, 2, 3].map(n => n * 2).filter(n => n > 2).reduce((a, b) => a + b);
console.log(r);
```
- A) `6`
- B) `8`
- C) `10`
- D) `12`

**4.** In a TypeScript interface, what does a `?` after a property name (e.g. `note?: string`) mean?
- A) The property is read-only
- B) The property is required
- C) The property is private
- D) The property is optional

**5.** A client sends a request body that is missing a required field. Which status code is the best fit?
- A) `200`
- B) `404`
- C) `400`
- D) `500`

**6.** What does `git checkout -b feature/x` do?
- A) Deletes the branch `feature/x`
- B) Creates a new branch `feature/x` and switches to it
- C) Merges `feature/x` into the current branch
- D) Pushes `feature/x` to the remote

**7.** In a `.gitlab-ci.yml`, what does the `image:` keyword specify?
- A) The Docker image the jobs run in
- B) A screenshot of the pipeline
- C) The branch the pipeline runs on
- D) The name of the stage

**8.** What are **acceptance criteria**?
- A) The team's coding style rules
- B) How long a story will take
- C) The number of story points
- D) Conditions that must be met for the story to be accepted as done

**9.** Which combination is the goal when designing modules?
- A) Low cohesion, high coupling
- B) High cohesion, high coupling
- C) High cohesion, low coupling
- D) Low cohesion, low coupling

**10.** When should a server that uses file-based persistence load its data file?
- A) On every request
- B) Only when a client asks for it
- C) Just before it shuts down
- D) Once, when the server starts

**11.** A control-flow graph has 6 nodes and 7 edges. What is its cyclomatic complexity?
- A) 2
- B) 3
- C) 4
- D) 5

**12.** What is a **regression test** for?
- A) Checking that previously working behaviour still works after a change
- B) Measuring how fast the server responds
- C) Testing only brand-new features
- D) Checking the colours of the UI

## Multi-Select
In `mcq.md`, write all options that are correct. It may be the case that no options are correct, or all options are correct. For example: `# 13. A B C` — or leave it blank if none are correct.

**13.** Multi-Select — Which are roles in Scrum?
- A) Product Owner
- B) Scrum Master
- C) Development Team
- D) Project Manager (who assigns every task)
- E) Client Sponsor (who attends every stand-up)

**14.** Multi-Select — Which problems can be found by **static** verification (without running the program)?
- A) Passing a `string` where a `number` is required
- B) An unused variable
- C) A function returning the wrong total for a valid input
- D) A line that breaks the project's quote-style lint rule
- E) A server that is slow under heavy load

**15.** Multi-Select — Which are true about query parameters in Express?
- A) They are available in `req.query`
- B) Their values arrive as strings (or arrays of strings)
- C) They are sent in the request body
- D) They appear after the `?` in the URL
- E) They are automatically converted to numbers

---

## 16. Sprint Planning (4 marks)
A team's velocity is **20 story points** per sprint. The product backlog, in priority order, is:

| Story | A | B | C | D | E |
|---|---|---|---|---|---|
| Points | 8 | 5 | 8 | 3 | 2 |

In `q16.md`:
- a) Which stories go into the sprint if the team takes stories strictly in priority order and stops when the next story would not fit? What is the total? **(1 mark)**
- b) Explain the difference between the **product backlog** and the **sprint backlog**. **(2 marks)**
- c) What is a **definition of done**? Give one example item. **(1 mark)**

## 17. Writing Tests From a Specification (4 marks)
> `splitBill(totalCents: number, people: number): number[]` splits a bill (in whole cents) between `people`. Everyone pays `totalCents / people` rounded down, and the leftover cents are given one at a time to the first people in the list.
> Throws `Error('Invalid total')` if `totalCents` is not a whole number of 0 or more, then `Error('Invalid people')` if `people` is not a whole number of 1 or more.

In `q17.md`, write a vitest test file for `splitBill` containing **at least four tests** (use `test.each` for at least one of them) that together check: an exact division, a division with leftover cents, one person, and **both** errors. Give the correct expected values. **(1 mark each group: exact + single person, leftover cents, `Invalid total`, `Invalid people`)**

## 18. Reading an HTTP Request (4 marks)
```
PUT /orders/42/status?notify=true HTTP/1.1
Host: shop.example.com
Content-Type: application/json
SESSION: abc123

{ "status": "shipped" }
```
In `q18.md`:
- a) Identify the HTTP method, the path parameter, the query parameter, the header the server would use to identify the user, and the body. **(2 marks)**
- b) The Express route is `app.put('/orders/:orderId/status', (req, res) => { … })`. Write the four lines that read `orderId` (as a **number**), `notify` (as a **boolean**), the session header and `status` from `req`. **(2 marks)**

## 19. Black-Box vs White-Box Testing (4 marks)
In `q19.md`:
- a) Explain the difference between black-box and white-box testing. **(2 marks)**
- b) A function `isEligible(age, income, hasGuarantor)` returns true if the applicant is at least 18 **and** earns at least 30,000, **or** if they have a guarantor. Give one black-box test idea and one white-box test idea for it. **(2 marks)**

## 20. Choosing a Methodology (5 marks)
A hospital wants software to control medication dispensing. The requirements are fixed by a regulator and the software must be certified before it can be used. A different team is building a social app for students whose requirements change weekly.

In `q20.md`:
- a) Which methodology (Waterfall or Agile/Scrum) would you recommend for **each** of the two projects? Give a reason for each. **(2 marks)**
- b) Pick one of your choices and describe one risk of it and how you would reduce that risk. **(1 mark)**
- c) A Kanban board has the columns To Do / In Progress / Review / Done. What happens when the team adds a **WIP limit** of 3 to In Progress, and why is that useful? **(2 marks)**

---

## 21. Small Functions (10 marks)
Complete the functions in `q21/assorted.js`. Do NOT modify function prototypes.

| Function | Marks |
|---|---|
| `isPalindrome(str)` — palindrome ignoring case and punctuation | 2 |
| `uniqueSorted(nums)` — distinct numbers, ascending | 2 |
| `salesByRegion(sales)` — total sales per region | 3 |
| `longestStreak(arr)` — longest run of equal neighbours | 3 |

Run: `cd q21 && npm test`

## 22. Type Safety & Linting (10 marks)
Based on the JSDoc comments and your understanding of each function, modify `q22/orders.ts` so that it is **type-safe and lint free**.
- You must type all function parameters and return types (no `any`).
- You must fix wrong parameter/return types to match the JSDoc (note optional properties, values that may be missing, and a fixed set of allowed strings).
- You may create interfaces or type aliases (in `interface.ts` or the main file).
- You must NOT modify variable names, function prototypes, parameters or logic (apart from changes the linter requires).
- Remove anything that makes the linter fail.

Validate with `npm test`, `npm run tsc` and `npm run lint` inside `q22`.

## 23. Parsing Toolkit (10 marks)
Complete the three functions in `q23/parse.ts`. Do NOT modify function prototypes. Validate with `npm test` inside `q23`.

- a) `isBalanced(text)` — are `()`, `[]` and `{}` correctly opened and closed? Ignore every other character. **(3 marks)**
- b) `simplifyPath(path)` — simplify a Unix path (`.`, `..`, repeated and trailing slashes). **(3 marks)**
- c) `calc(expression)` — evaluate `+ - * /` on whole numbers with the usual precedence, throwing `Invalid expression` or `Division by zero`. **(4 marks)**

## 24. League Table (10 marks)
Results are written like `'Lions 3-1 Tigers'`. Complete the functions in `q24/league.ts`. Validate with `npm test` inside `q24`.

- a) `parseResult(line)` — turn a line into a `Match` (team names can contain spaces). Throw `Invalid result: '<line>'` if the format is wrong. **(3 marks)**
- b) `table(lines)` — the league table: 3 points for a win, 1 for a draw, ordered by points, then goal difference, then goals scored, then team name A–Z. **(5 marks)**
- c) `biggestWin(lines)` — the result line with the biggest winning margin (first on a tie, draws ignored, `undefined` if none). **(2 marks)**

## 25. URL Shortener API (14 marks)
You are building the back end of a URL shortener. Owners identify themselves with an **`owner` header** (any non-empty string).

**a) Backend (6 marks)** — In `q25/links.ts`, implement `createLink`, `getLink`, `deleteLink` and `listLinks`. `clear` and the helpers are done. Error conditions are checked in the order listed in each function's comment.
**b) Server (8 marks)** — In `q25/server.ts`, implement **all four** routes below (`/clear` is done). Status codes: `200` success; `404` for `LINK_NOT_FOUND`; `403` for `FORBIDDEN`; `409` for `ALIAS_TAKEN`; `400` for every other error. A missing `owner` header or `sort` query must reach the backend as `undefined`.

Tests: `npm test` (backend) and `npm run test-server` (server must be running).

**POST `/link/create`** — header `owner`; body `{ url, alias? }` → `200 { code }`. Errors: `INVALID_OWNER`, `INVALID_URL`, `INVALID_ALIAS`, `ALIAS_TAKEN`.

**GET `/link/{code}`** — (no header) → `200 { url, clicks }`; each call counts one click. Error: `LINK_NOT_FOUND`.

**DELETE `/link/{code}`** — header `owner` → `200 {}`. Errors: `INVALID_OWNER`, `LINK_NOT_FOUND`, `FORBIDDEN`.

**GET `/links`** — header `owner`; optional query `sort` (`code` or `clicks`) → `200 { links: [{ code, url, clicks }] }`. Errors: `INVALID_OWNER`, `INVALID_SORT`.

**DELETE `/clear`** → `200 {}`.

All errors have the shape `{ "error": "ERROR_CODE", "message": "Descriptive message" }`.

## 26. Triangle Classifier — Testing (10 marks)
`classifyTriangle` in `q26/triangle.ts` classifies a triangle from its three side lengths (equilateral, isosceles, right scalene or scalene) and throws an `Error` for bad input. It has no tests.

**a) Basic Coverage (6 marks)** — In `q26/triangle.test.ts` write tests for `classifyTriangle` to achieve **100% statement, branch, function and line coverage** of `triangle.ts`.
- You may only make **1 function call per test**.
- Assume the implementation is correct. Test clarity is not assessed — only coverage.
- Run: `npm run test-triangle`. View the report at `q26/coverage/index.html`.

**b) HTTP Coverage (4 marks)** — In `q26/server.test.ts` write HTTP tests for `POST /triangle/classify` (body `{ a, b, c }`; returns `200 { type }`, or `400 { error }` when `classifyTriangle` throws) to achieve 100% statement coverage of `triangle.ts` **and** `server.ts`.
- Start the server with coverage: `npm run start-coverage`, run `npm run test-server`, then stop with Ctrl+C to print the report.
- Hint: consider how you might reuse part (a).

## 27. API Design (10 marks)
A small hotel wants **online reservations**. Requirements:
- Anyone logged in can **search availability** for a stay: `checkIn`, `checkOut` (dates, `YYYY-MM-DD`) and number of `guests`. The result lists the rooms that are free for all of those nights and can hold that many guests, with their price per night.
- A guest can **book** a room for a stay. It fails if the room is not free for those nights or is too small.
- A guest can **view** their own reservation (staff can view any).
- A guest can **change the dates** of their own reservation, as long as the room is free for the new dates (the reservation's own current dates don't count as a clash) and the stay has not started.
- A guest can **cancel** their own reservation, as long as the stay has not started.
- Users identify themselves with a `SESSION` header; the session knows whether the user is a `guest` or `staff`.

In `q27/design.md` design **five** HTTP routes covering: search availability, book a room, get a reservation, change a reservation's dates, cancel a reservation. For each route give:
- method + path, headers / query / path / body parameters (with example JSON)
- every success response (status + JSON body)
- every error response: status code, error code and when it occurs
- sensible use of HTTP methods and status codes (200 / 400 / 401 / 403 / 404 / 409)

Also answer: (i) which status code do you use when the room is not free for the requested dates, and why? (ii) Is `checkOut` the last night stayed or the morning the guest leaves? Say which you chose and why that makes back-to-back bookings easy to check.

Use `q27/sample.md` as a guide to format. Hand-marked: clarity and completeness matter more than exact syntax. **Do not write in `sample.md`.**
