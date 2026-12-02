# COMP1531 Practice Exam 13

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

**1.** In Scrum, who is responsible for ordering (prioritising) the product backlog?
- A) The Scrum Master
- B) The development team
- C) The Product Owner
- D) The client's project manager

**2.** Which of these is a **non-functional** requirement?
- A) A user can reset their password by email
- B) 95% of search requests must complete within 2 seconds
- C) An admin can delete another user's account
- D) A user can upload a profile photo

**3.** What is printed?
```js
console.log([1, 2, 3].includes(2), [...'abc'].length, '5' + 1 - 1);
```
- A) `true 3 4`
- B) `true 3 51`
- C) `true 3 50`
- D) `false 3 50`

**4.** What is printed?
```js
const a = [1, 2, 3];
const b = a;
b.push(4);
console.log(a.length);
```
- A) `3`
- B) `undefined`
- C) `1`
- D) `4`

**5.** A logged-in user sends a request to a route that only admins may use. Which status code is the best fit?
- A) `403`
- B) `401`
- C) `404`
- D) `400`

**6.** In git, when does a **merge conflict** occur?
- A) When a branch is more than a week old
- B) When two branches have changed the same lines of the same file differently
- C) When a branch name already exists on the remote
- D) When a commit message is too long

**7.** What is the main purpose of continuous integration (CI)?
- A) To deploy the code by hand each month
- B) To write the documentation
- C) To remove the need for code review
- D) To automatically build and test the code every time changes are pushed

**8.** What is the cyclomatic complexity of this function?
```js
function f(xs) {
  let n = 0;
  for (const x of xs) {
    if (x > 0) {
      n++;
    } else if (x < -5) {
      n--;
    }
  }
  return n;
}
```
- A) 3
- B) 4
- C) 5
- D) 6

**9.** Why is a unique **salt** added to each password before hashing?
- A) It makes the password shorter to store
- B) It lets the server recover the original password
- C) Two users with the same password get different hashes, and precomputed (rainbow) tables stop working
- D) It makes the hash reversible

**10.** Which of these is an example of **accidental** complexity?
- A) Boilerplate that exists only because of the tools or framework chosen
- B) The many different rules in tax law that the software must follow
- C) A requirement that two bookings may not overlap
- D) The need to support several currencies

**11.** According to the testing pyramid, which kind of test should there be the **most** of?
- A) End-to-end (system) tests
- B) Manual exploratory tests
- C) Integration tests
- D) Unit tests

**12.** Which HTTP method is idempotent and is normally used to **replace** a resource?
- A) `PUT`
- B) `POST`
- C) `GET`
- D) `HEAD`

## Multi-Select
In `mcq.md`, write all options that are correct. It may be the case that no options are correct, or all options are correct. For example: `# 13. A B C` — or leave it blank if none are correct.

**13.** Multi-Select — Which of these are part of the **INVEST** checklist for a good user story?
- A) Independent
- B) Negotiable
- C) Testable
- D) Unlimited
- E) Final

**14.** Multi-Select — Which statements about `GET` requests are true?
- A) They should not change the state of the server
- B) Their parameters are normally sent in the path or query string
- C) They must always include a JSON body
- D) Calling the same `GET` twice has the same effect as calling it once
- E) They always return status `200`

**15.** Multi-Select — Which are real benefits of code review through merge requests?
- A) Defects are found earlier
- B) Knowledge is shared around the team
- C) It guarantees the code has no bugs
- D) Coding standards are applied consistently
- E) It removes the need to write tests

---

## 16. Methodologies (4 marks)
In `q16.md`:
- a) Describe **two** differences between the Waterfall and Agile approaches to software development. **(2 marks)**
- b) Name and describe **two** events (ceremonies) in Scrum. **(2 marks)**

## 17. Requirements (4 marks)
In `q17.md`:
- a) Explain the difference between a **functional** and a **non-functional** requirement and give one example of each. **(2 marks)**
- b) Write one user story, in the "As a … I want … so that …" format, for a library system where members can borrow books, and give **two acceptance criteria** for it. **(2 marks)**

## 18. Verification and Testing (4 marks)
In `q18.md`:
- a) What is the difference between **static** and **dynamic** verification? Give one example of each. **(2 marks)**
- b) A test suite achieves 100% branch coverage of a function. What does that tell you, and what does it **not** guarantee? **(1 mark)**
- c) What is the testing pyramid, and why should there be more unit tests than end-to-end tests? **(1 mark)**

## 19. Design and Complexity (4 marks)
In `q19.md`:
- a) Explain the design principles **DRY** and **Single Responsibility** (SRP). Give a short example of code that violates **one** of them. **(2 marks)**
- b) What is the difference between **accidental** and **essential** complexity? Give one example of each. **(1 mark)**
- c) What is **refactoring**? Why should you have tests in place before you do it? **(1 mark)**

## 20. Authentication, Security and HTTP (5 marks)
In `q20.md`:
- a) What is the difference between **authentication** and **authorisation**? Give an example of each. **(1 mark)**
- b) Why should a server store a **salted hash** of a password rather than the password itself? What does the salt protect against? **(2 marks)**
- c) Explain when a server should return each of the status codes `401`, `403`, `404` and `409`. **(2 marks)**

---

## 21. Small Functions (10 marks)
Complete the functions in `q21/assorted.js`. Do NOT modify function prototypes.

| Function | Marks |
|---|---|
| `titleCase(str)` — capitalise each word | 2 |
| `wordFrequency(text)` — how often each word appears | 3 |
| `topPlayer(players)` — name of the highest scorer | 2 |
| `rotate(arr, k)` — rotate an array to the right | 3 |

Run: `cd q21 && npm test`

## 22. Type Safety & Linting (10 marks)
Based on the JSDoc comments and your understanding of each function, modify `q22/students.ts` so that it is **type-safe and lint free**.
- You must type all function parameters and return types (no `any`).
- You must fix wrong parameter/return types to match the JSDoc (note optional properties, values that may be missing, and a fixed set of allowed strings).
- You may create interfaces or type aliases (in `interface.ts` or the main file).
- You must NOT modify variable names, function prototypes, parameters or logic (apart from changes the linter requires).
- Remove anything that makes the linter fail.

Validate with `npm test`, `npm run tsc` and `npm run lint` inside `q22`.

## 23. Validation (10 marks)
Complete the three functions in `q23/validate.ts`. Do NOT modify function prototypes. Validate with `npm test` inside `q23`.

- a) `validatePassword(password)` — list every rule the password breaks, in a fixed order. **(3 marks)**
- b) `validateEmail(email)` — does the text follow the email format described? **(3 marks)**
- c) `validateRegistration(form)` — throw an `Error` for the first invalid field (username, email, password, age). Reuse your answers to (a) and (b). **(4 marks)**

## 24. Grids (10 marks)
Complete the functions in `q24/grid.ts`, which work on 2D arrays (arrays of arrays). Validate with `npm test` inside `q24`.

- a) `transpose(grid)` — swap rows and columns. **(2 marks)**
- b) `neighbours(grid, row, col)` — the values above / right / below / left of a cell that exist. **(3 marks)**
- c) `boardResult(board)` — the state of a 3x3 noughts and crosses board. **(5 marks)**

## 25. Polls API (14 marks)
You are building the back end of a polls website. Users log in and receive a **token**, which they send in a **`token` header** on every poll route. `clear`, `register` and `login` (and their routes) are done for you.

**a) Backend (6 marks)** — In `q25/polls.ts`, implement `createPoll`, `vote`, `getPoll` and `listPolls`. Error conditions are checked in the order listed in each function's comment.
**b) Server (8 marks)** — In `q25/server.ts`, implement **all four** routes below. Status codes: `200` success; `401` for `INVALID_TOKEN`; `404` for `POLL_NOT_FOUND`; `409` for `ALREADY_VOTED`; `400` for every other error. A missing `token` header must reach the backend as `undefined`.

Tests: `npm test` (backend) and `npm run test-server` (server must be running).

**POST `/poll/create`** — header `token`; body `{ question, options }` → `200 { pollId }`. Errors: `INVALID_TOKEN`, `INVALID_QUESTION`, `INVALID_OPTIONS`.

**POST `/poll/{pollId}/vote`** — header `token`; body `{ option }` → `200 {}`. Errors: `INVALID_TOKEN`, `POLL_NOT_FOUND`, `INVALID_OPTION`, `ALREADY_VOTED`.

**GET `/poll/{pollId}`** — header `token` → `200 { question, options: [{ option, votes }], yourVote }` (`yourVote` is `null` if you haven't voted). Errors: `INVALID_TOKEN`, `POLL_NOT_FOUND`.

**GET `/polls`** — header `token`; optional query `mine` (`true` lists only polls you created) → `200 { polls: [{ pollId, question, totalVotes }] }`. Error: `INVALID_TOKEN`.

**DELETE `/clear`**, **POST `/auth/register`**, **POST `/auth/login`** — done for you.

All errors have the shape `{ "error": "ERROR_CODE", "message": "Descriptive message" }`.

## 26. Shipping Cost — Testing (10 marks)
`shippingCost` in `q26/shipping.ts` works out the cost of posting a parcel (the rules are in its comment) and throws an `Error` for bad input. It has no tests.

**a) Basic Coverage (6 marks)** — In `q26/shipping.test.ts` write tests for `shippingCost` to achieve **100% statement, branch, function and line coverage** of `shipping.ts`.
- You may only make **1 function call per test**.
- Assume the implementation is correct. Test clarity is not assessed — only coverage.
- Run: `npm run test-shipping`. View the report at `q26/coverage/index.html`.

**b) HTTP Coverage (4 marks)** — In `q26/server.test.ts` write HTTP tests for `POST /shipping/quote` (body `{ weightKg, zone, express }`; returns `200 { cost }`, or `400 { error }` when `shippingCost` throws) to achieve 100% statement coverage of `shipping.ts` **and** `server.ts`.
- Start the server with coverage: `npm run start-coverage`, run `npm run test-server`, then stop with Ctrl+C to print the report.
- Hint: consider how you might reuse part (a).

## 27. API Design (10 marks)
A gym wants **online class bookings**. Requirements:
- Anyone logged in can **list classes** on a given `date` (`YYYY-MM-DD`), optionally filtered by `type` (e.g. `yoga`). Each class shows its id, name, type, start time, `capacity` and how many `spotsLeft`.
- **Staff** can **create** a class (name, type, date, start time, capacity). Members cannot.
- A member can **book** a class. It fails if the class is full, if they already booked it, or if the class has already started.
- A member can **cancel** their own booking, at least 2 hours before the class starts.
- A member can **view their bookings** (upcoming first); staff can view any member's bookings.
- Users identify themselves with a `SESSION` header; the session knows whether the user is a `member` or `staff`.

In `q27/design.md` design **five** HTTP routes covering: list classes, create a class, book a class, cancel a booking, view bookings. For each route give:
- method + path, headers / query / path / body parameters (with example JSON)
- every success response (status + JSON body)
- every error response: status code, error code and when it occurs
- sensible use of HTTP methods and status codes (200 / 400 / 401 / 403 / 404 / 409)

Also answer: (i) which status code do you use when a member tries to book a full class, and why not `400`? (ii) Which route needs a role check, and which status code do you return when a member tries to use it?

Use `q27/sample.md` as a guide to format. Hand-marked: clarity and completeness matter more than exact syntax. **Do not write in `sample.md`.**
