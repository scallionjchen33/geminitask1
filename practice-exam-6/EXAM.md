# COMP1531 Practice Exam 6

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

**1.** Which of the following is a value stated in the Agile Manifesto?
- A) Processes and tools over individuals and interactions
- B) Comprehensive documentation over working software
- C) Contract negotiation over customer collaboration
- D) Responding to change over following a plan

**2.** Which pairing of CRUD operation and HTTP method is the conventional one?
- A) Create — GET
- B) Read — POST
- C) Update — PUT
- D) Read — DELETE

**3.** Which statement about `export default` in JavaScript is TRUE?
- A) A file can have at most one default export, and it can be given any name when imported
- B) A file can have any number of default exports
- C) A default export must be imported using curly braces
- D) A default export can never be renamed on import

**4.** A function runs without crashing but returns the wrong total because the formula is incorrect. What kind of error is this?
- A) A compile-time error
- B) A runtime error that can be caught with `try…catch`
- C) A logic error
- D) A syntax error

**5.** Why is a session token of the form `base64(userId)` not tamper-proof?
- A) Base64 is a strong encryption scheme that needs a secret key
- B) Anyone can decode it, change the id and re-encode it, and the server has no integrity check to detect this
- C) Base64 strings are too long to send in a header
- D) Base64 cannot represent numbers

**6.** Two modules only communicate through a small, well-defined interface, and changing one rarely breaks the other. This is an example of:
- A) Tight coupling
- B) Low cohesion
- C) Over-engineering
- D) Loose coupling

**7.** In a `.gitlab-ci.yml` file, what does the `script:` key specify?
- A) The environment (image) to run in
- B) The order of the pipeline stages
- C) The commands to execute for a job
- D) The name of the job

**8.** Which type of testing determines whether the software meets the business requirements, typically with the customer or user?
- A) Acceptance testing
- B) Unit testing
- C) Performance testing
- D) Integration testing

**9.** What does `[1, 2, 3].map(x => x * 2)` return?
- A) `6`
- B) `[2, 4, 6]`
- C) `[1, 2, 3]`
- D) `undefined`

**10.** A site reliability engineer sees a sudden spike in `503` responses. What does this most likely indicate?
- A) Users are typing wrong URLs
- B) Clients are sending bad requests
- C) A server-side problem — the service is unavailable
- D) Pages have been moved

**11.** Which of the following is NOT expected on a task-board card according to the course expectations?
- A) The number of lines of code written
- B) An assignee
- C) A due date
- D) A link to the relevant merge request

**12.** Which TypeScript type allows a variable to hold only the string `'private'` or the string `'public'`?
- A) `string`
- B) `any`
- C) An optional property
- D) A literal union: `'private' | 'public'`

## Multi-Select
In `mcq.md`, write all options that are correct. It may be the case that no options are correct, or all options are correct. For example: `# 13. A B C`

**13.** Multi-Select — Which of the following are requirements **elicitation** techniques?
- A) Market research
- B) Interviews with stakeholders
- C) Focus groups
- D) Running the unit-test suite
- E) Asking "What if…?" and "What is…?" questions

**14.** Multi-Select — Which statements about JavaScript functions are true?
- A) Functions can be stored in variables, passed as arguments and returned from other functions
- B) An arrow function whose body is a single returned expression can omit the braces and `return`
- C) A function declaration can never be passed as an argument
- D) An anonymous function is a function without a name
- E) A higher-order function can return another function

**15.** Multi-Select — Which statements about password hashing are true?
- A) A hash is a one-way transformation
- B) Without a salt, the same input always produces the same hash
- C) Adding a salt makes the stored hashes different even for identical passwords
- D) A hash can be reversed with the right key
- E) A hash has a fixed length regardless of the input length

---

## 16. Agile & Requirements (4 marks)
In `q16.md`:
- a) Give one project situation where Waterfall is more suitable than Agile, and one where Agile is more suitable than Waterfall. Justify each briefly. **(2 marks)**
- b) Write a user story (in the "As a … I want … so that …" form) for a tutor who wants to mark which students attended a class, and give **two** acceptance criteria. **(2 marks)**

## 17. Design Principles (4 marks)
The requirement is: *"Return the average of an array of numbers."*
```js
class AverageCalculator {
  constructor() {
    this.history = [];
    this.plugins = [];
  }

  addPlugin(plugin) {
    this.plugins.push(plugin);
  }

  calculate(nums) {
    let total = 0;
    for (let i = 0; i < nums.length; i++) {
      total = total + nums[i];
    }
    const result = total / nums.length;
    this.history.push(result);
    return result;
  }

  exportHistoryToXml() {
    return `<history>${this.history.join(',')}</history>`;
  }
}
```
In `q17.md`:
- a) Identify **two** design principles being violated and justify each. **(2 marks)**
- b) Rewrite the code so it no longer violates them. **(2 marks)**

## 18. Static & Dynamic Verification (4 marks)
```ts
function area(radius: number): number {
  return "pi r squared";
}

const result: string = area("5");
```
In `q18.md`:
- a) Explain the difference between static and dynamic verification, with one example of each. **(2 marks)**
- b) Identify the TypeScript errors in the snippet above, name the category of each, and fix them. **(2 marks)**

## 19. Deployment & Monitoring (4 marks)
In `q19.md`:
- a) Describe the purpose of a **dev**, a **test/staging** and a **production** environment. **(2 marks)**
- b) What do `4xx` and `5xx` responses each indicate to a site reliability engineer? Give one example status code of each. How are they usually monitored? **(2 marks)**

## 20. Cyclomatic Complexity (5 marks)
```js
function classify(scores) {
  let passed = 0;
  let i = 0;

  while (i < scores.length) {
    if (scores[i] >= 85) {
      passed += 2;
    } else if (scores[i] >= 50) {
      passed += 1;
    }
    i++;
  }

  if (passed === 0) {
    return "none";
  }
  return passed > 10 ? "many" : "some";
}
```
In `q20.md`:
- a) What is the cyclomatic complexity of this function? Show your working. **(2 marks)**
- b) Refactor the function to reduce the complexity of `classify` itself, and state the complexity of each resulting function. Give one drawback of chasing a low complexity score. **(3 marks)**

---

## 21. Small Functions (10 marks)
Complete the functions in `q21/assorted.js`. Do NOT modify function prototypes.

| Function | Marks |
|---|---|
| `removeVowels(str)` — remove a, e, i, o, u in either case | 2 |
| `wordLengths(str)` — length of every word, in order | 2 |
| `countGrades(marks)` — how many marks in each grade band (always 5 keys) | 3 |
| `cheapestByCategory(items)` — name of the cheapest item per category | 3 |

Run: `cd q21 && npm test`

## 22. Type Safety & Linting (10 marks)
Based on the JSDoc comments and your understanding of each function, modify `q22/poll.ts` so that it is **type-safe and lint free**.
- You must type all function parameters and return types.
- You must fix wrong parameter/return types to match the JSDoc.
- You may create interfaces or type aliases (in `interface.ts` or the main file).
- You must NOT modify variable names, function prototypes, parameters or logic.
- Remove anything that makes the linter fail.

Validate with `npm test`, `npm run tsc` and `npm run lint` inside `q22`.

## 23. Car Rental (10 marks)
Complete `q23/validate.ts` and `q23/process.ts`. Do NOT modify function prototypes or parameters. Validate with `npm test`.

### a) `validate.ts > validateBooking()` (5 marks)
Returns `"Booking valid."` on success, otherwise throws an `Error` with the EXACT message:

| Condition | Error message |
|---|---|
| Any required field is missing (`undefined`) | `Incomplete booking. Missing fields; 'x', 'y'.` — alphabetical order |
| `licenceNumber` doesn't match `licenceRegex` (exactly 8 digits) | `Invalid licence number '<licence>'.` |
| `age` is less than 21 | `Renter age '<age>' below minimum of 21.` |
| `carClass` is `'Luxury'` and `age` is less than 25 | `Luxury class requires renter age of at least 25.` |
| `days` is not an integer between 1 and 30 (inclusive) | `Rental of '<days>' days not allowed; must be 1-30.` |

If several errors apply, throw them in the order listed.

### b) `process.ts > quoteBookings()` (5 marks)
Returns a `Quote` for every booking, **in the same order**:
- Invalid booking → `{ renterName, approved: false, reason }` where `reason` is the error message.
- Valid booking → `{ renterName, approved: true, total }`.

**Price:** `dailyRate[carClass] × days`. If `days >= 7`, the rental amount gets **10% off**. Renters **under 25** then pay an extra `YOUNG_DRIVER_SURCHARGE` ($15) **per day**, which is *not* discounted. `renterName` may be `undefined` for incomplete bookings.

## 24. Course Enrolments (10 marks)
Complete the functions in `q24/enrolment.ts`. Validate with `npm test`. **Only enrolments with status `'enrolled'` are counted in any report.**

- a) `enrolledPerTerm()` — number of enrolled students in each term. (4 marks)
- b) `totalFeesByCourse()` — an object mapping each course code to the total fees for it. (6 marks)

**Fee for one enrolment:** `units × perUnit`, where `perUnit` is $120 for domestic and $300 for international students. A student with a **scholarship** pays **half** of that. A **late enrolment** adds a flat $50 *after* the scholarship (the $50 is never halved).

A course only appears in the result if it has at least one enrolled student.

## 25. Parking Lots API (14 marks)
You are building a REST API for a parking-lot operator.

**a) Backend (6 marks)** — In `q25/lots.ts`, implement `lotSearch`, `lotEnter`, `ticketExit` and `lotRemove`. `lotAdd` and `clear` (and some helpers) are done.
**b) Server (8 marks)** — In `q25/server.ts`, implement **all** routes below (`/clear` is done). Use `200` on success, `403` for `INVALID_ROLE`, `400` for every other error.

Tests: `npm test` (backend) and `npm run test-server` (server must be running).

**POST `/lot/add`** — body `{ name, spaces, hourlyRate }` → `200 { lotId }`. Ids start at 1 and increment. Errors (in order): `INVALID_NAME` (empty or > 30 chars), `INVALID_SPACES` (not an integer 1–500), `INVALID_RATE` (not a number > 0 and ≤ 50), `INVALID_LOT` (a lot with that name already exists, case-insensitive).

**GET `/lot/search`** — optional query params; all provided filters must match:
- `name` — case-insensitive **substring** match
- `minFree` — lots with at least this many free spaces
- `maxRate` — lots with `hourlyRate <= maxRate`

→ `200 { lots: [{ lotId, name, spaces, hourlyRate, occupied, free }] }` in creation order. Errors (in order): `INVALID_MIN_FREE` (not a number, or negative), `INVALID_MAX_RATE` (not a number, or ≤ 0).

**POST `/lot/{lotId}/enter`** — body `{ plate }` → `200 { ticketId }`. Ticket ids start at 1, are shared across all lots and are never reused. Errors (in order): `INVALID_LOT_ID`, `INVALID_PLATE` (not 1–8 uppercase letters/digits), `ALREADY_PARKED` (that plate already has an active ticket in *any* lot), `LOT_FULL`.

**POST `/ticket/{ticketId}/exit`** — body `{ hours }` → `200 { fee }` where `fee = hours × the lot's hourlyRate`. The ticket is then used up and the space is freed. Errors (in order): `INVALID_TICKET_ID` (does not exist, or was already used), `INVALID_HOURS` (not an integer 1–72). A failed request must not use up the ticket.

**DELETE `/lot/{lotId}`** — header `role` must be `admin` → `200 {}`. Errors (in order): `INVALID_ROLE` (403), `INVALID_LOT_ID`, `LOT_IN_USE` (cars are still parked there).

**DELETE `/clear`** → `200 {}`.

All errors have the shape `{ "error": "ERROR_CODE", "message": "Descriptive message" }`.

## 26. Password Checker — Testing (10 marks)
The function `checkPassword` in `q26/password.ts` has no tests.

**a) Basic Coverage (6 marks)** — In `q26/password.test.ts` write tests for `checkPassword` to achieve **100% statement, branch, function and line coverage** of `password.ts`.
- You may only make **1 function call per test**.
- Assume the implementation is correct. Test clarity is not assessed — only coverage.
- Run: `npm run test-password`. View the report at `q26/coverage/index.html`.

**b) HTTP Coverage (4 marks)** — In `q26/server.test.ts` write HTTP tests for `POST /password/check` (body `{ password, username }`, returns the result) to achieve 100% statement coverage of `password.ts` **and** `server.ts`.
- Start the server with coverage: `npm run start-coverage`, run `npm run test-server`, then stop with Ctrl+C to print the report.
- Hint: consider how you might reuse part (a).

## 27. API Design (10 marks)
A medical clinic wants an **appointment booking** system. Requirements:
- Each doctor has 15-minute appointment slots (identified by a `slotId` with a start time).
- A patient can see the free slots for a doctor on a given date.
- A patient can book a free slot. A slot can't be double-booked and can't be in the past.
- A patient can move (reschedule) their own appointment to another free slot. Receptionists can reschedule anyone's appointment.
- A patient can cancel their own appointment. Receptionists can cancel anyone's appointment.
- Users identify themselves with a `SESSION` header; patient and receptionist sessions are distinguishable.

In `q27/design.md` design **four** HTTP routes covering: list free slots, book an appointment, reschedule an appointment, cancel an appointment. For each route give:
- method + path, headers / query / path / body parameters (with example JSON)
- every success response (status + JSON body)
- every error response: status code, error code and when it occurs
- sensible use of HTTP methods and status codes (200 / 400 / 401 / 403)

Use `q27/sample.md` as a guide to format. Hand-marked: clarity and completeness matter more than exact syntax. **Do not write in `sample.md`.**
