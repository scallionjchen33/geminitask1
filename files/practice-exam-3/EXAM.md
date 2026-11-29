# COMP1531 Practice Exam 3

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

**1.** A startup is building a consumer app in an emerging market. Requirements are expected to change as customers react, and the team wants to ship small working increments every fortnight. Which approach fits best?
- A) Waterfall
- B) Agile
- C) One big release after all testing is complete
- D) Complete the full design upfront, then freeze requirements

**2.** Which statement correctly distinguishes software *safety* from software *security*?
- A) Safety is prevention of deliberate misuse; security is prevention of accidental misuse
- B) Safety is prevention of accidental misuse; security is prevention of deliberate misuse
- C) They mean the same thing in software
- D) Safety only applies to hardware, security only applies to software

**3.** Which statement about NPM project files is TRUE?
- A) `node_modules/` should be committed so everyone has identical dependencies
- B) `package-lock.json` records the exact installed versions and should be committed
- C) `package.json` stores the compiled source code of dependencies
- D) `package-lock.json` is only generated on production servers and should be git-ignored

**4.** A client must send a user's password to a server. Which option is the most appropriate?
- A) A GET request with the password in the query string over HTTP
- B) A POST request with the password in the body over HTTPS
- C) A GET request with the password in the URL path
- D) A GET request with the password in the query string over HTTPS

**5.** What is the cyclomatic complexity of this function?
```js
function contains(a, list) {
  if (a < 0) {
    return false;
  }
  for (const x of list) {
    if (x === a) {
      return true;
    }
  }
  return false;
}
```
- A) 2
- B) 3
- C) 4
- D) 5

**6.** An Express server keeps all of its data in a global array and never writes it anywhere else. The server is restarted after a deployment. What is the most direct consequence?
- A) Nothing, data in a global variable survives restarts
- B) All data is lost because in-memory state is not persistent
- C) The data is restored from `package.json`
- D) The data is automatically written to the database layer

**7.** What is the main benefit of requiring merge requests into `main` instead of pushing directly?
- A) Merge conflicts can never occur
- B) Changes get reviewed and can be checked by automated pipelines before they go live
- C) The git history becomes shorter
- D) Branches are no longer needed

**8.** The value `0.1` (GST) is hard-coded inside five different functions. Which principle is violated, and what is the best fix?
- A) YAGNI — delete the GST code
- B) DRY — define one named constant and reuse it
- C) KISS — rewrite all five functions as one
- D) SRP — move each function to its own file

**9.** Which of the following is an example of **static** verification?
- A) Running a unit test with Vitest
- B) The TypeScript compiler reports that a `string` was passed where a `number` is expected
- C) A user acceptance test with a real customer
- D) A load test of the server

**10.** A developer encrypts all user passwords with AES and stores the key in the same database. What is the best improvement?
- A) Base64-encode the ciphertext as well
- B) Replace encryption with a salted one-way hash and store no key
- C) Use a longer encryption key
- D) Store the key in a browser cookie

**11.** Which of the following is a higher-order function?
- A) `function add(a, b) { return a + b; }`
- B) `const double = x => x * 2;`
- C) `function makeAdder(n) { return x => x + n; }`
- D) `const nums = [1, 2, 3];`

**12.** In the testing pyramid, which type of test should you have the **fewest** of?
- A) Unit tests
- B) Integration tests
- C) End-to-end (E2E) tests
- D) They should all be equal in number

## Multi-Select
In `mcq.md`, write all options that are correct. It may be the case that no options are correct, or all options are correct. For example: `# 13. A B C`

**13.** Multi-Select — Which of the following are benefits of Continuous Integration?
- A) Integration problems are found earlier
- B) It removes the need for code review
- C) Tests and builds run automatically on every push
- D) It guarantees the software has no bugs
- E) Merges into the main branch become more frequent and stable

**14.** Multi-Select — Which of the following are **non-functional** requirements?
- A) The system shall allow a user to reset their password via email
- B) The system shall respond to search queries within 1 second
- C) The system shall be available 99.9% of the time
- D) The system shall generate a daily list of expected appointments
- E) Users shall authenticate using their university ID

**15.** Multi-Select — Which statements about `map`, `filter` and `reduce` are true?
- A) `map` returns a new array of the same length
- B) `filter` returns a new array that may be shorter and whose elements are unmodified
- C) `reduce` can turn an array into a single value
- D) `map` modifies the original array in place
- E) `filter` changes each element that passes the test

---

## 16. Requirements (4 marks)
A shop system includes the requirement:

> *The system shall display an order confirmation to the customer within 2 seconds of the payment being accepted.*

In `q16.md`:
- a) Is this requirement functional or non-functional? Justify. **(2 marks)**
- b) Write **two** scenario-based acceptance criteria for this requirement. **(2 marks)**

## 17. Design Principles (4 marks)
Consider this `shop.js`:
```js
// Inside the shop.js file
let cart = [];

export function addToCart(item) {
  cart.push(item);
}

export function getCart() {
  return cart;
}

export function priceWithGst(price) {
  return price + price * 0.1;
}

export function shippingWithGst(shipping) {
  return shipping + shipping * 0.1;
}

export function cartTotal() {
  let total = 0;
  for (const item of cart) {
    total += item.price + item.price * 0.1;
  }
  return total;
}

export function formatDate(d) {
  return `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
}
```
In `q17.md`:
- a) Identify **two** design principles being violated and justify each. **(2 marks)**
- b) Refactor the code so it no longer violates them. **(2 marks)**

## 18. Authentication & Authorisation (4 marks)
A developer stores users in `data.json` as `{ "email": "a@b.com", "password": "hunter2" }` (plaintext). On login the server returns the session token `base64(userId)`; later requests are trusted if the token decodes to a valid user id.

In `q18.md`:
- a) Describe **two** security problems with this design. **(2 marks)**
- b) Explain how you would fix each problem. **(2 marks)**

## 19. Deployment (4 marks)
Every Friday a team lead runs the tests on their laptop, zips the code and uploads it to the production server. Releases often contain untested changes, and rolling back takes hours.

In `q19.md`:
- a) Explain how a CI/CD pipeline with dev / staging / prod environments would address **two** of these problems. **(2 marks)**
- b) Distinguish Continuous Delivery from Continuous Deployment, and state which is more appropriate for a hospital records system and why. **(2 marks)**

## 20. Cyclomatic Complexity (5 marks)
```js
function shippingCost(weight, isExpress, country) {
  let cost = 0;

  if (country === "AU") {
    if (weight <= 1) {
      cost = 5;
    } else if (weight <= 5) {
      cost = 10;
    } else {
      cost = 20;
    }
  } else {
    if (weight <= 1) {
      cost = 15;
    } else if (weight <= 5) {
      cost = 30;
    } else {
      cost = 50;
    }
  }

  if (isExpress) {
    cost = cost * 2;
  }

  return cost;
}
```
In `q20.md`:
- a) What is the cyclomatic complexity of this function? Show your working. **(2 marks)**
- b) Can the function be simplified to reduce its cyclomatic complexity while preserving behaviour? Justify with a code example. **(3 marks)**

---

## 21. Assorted JavaScript (10 marks)
Complete the functions in `q21/assorted.js`. Do NOT modify function prototypes.

| Function | Marks |
|---|---|
| `zip(a, b)` — pair up elements by index, stopping at the shorter array | 2 |
| `groupBy(arr, keyFn)` — group elements into an object of arrays by key | 3 |
| `pick(obj, keys)` — copy only the listed keys (missing keys are ignored) | 2 |
| `compose(...fns)` — right-to-left function composition | 3 |

Run: `cd q21 && npm test`

## 22. Type Safety & Linting (10 marks)
Based on the JSDoc comments and your understanding of each function, modify `q22/library.ts` so that it is **type-safe and lint free**.
- You must type all function parameters and return types.
- You must fix wrong parameter/return types to match the JSDoc.
- You may create interfaces or type aliases (in `interface.ts` or the main file).
- You must NOT modify variable names, function prototypes, parameters or logic.
- Remove anything that makes the linter fail (e.g. unused code).

Validate with `npm test`, `npm run tsc` and `npm run lint` inside `q22`.

## 23. Marathon Registration (10 marks)
The Sydney Harbour Fun Run is opening registrations. Each runner submits a profile which must be validated before they get a bib number. Complete `q23/validate.ts` and `q23/process.ts`. Do NOT modify function prototypes or parameters. Validate with the provided tests (`npm test`).

### a) `validate.ts > validateRunner()` (5 marks)
Validates a single `RunnerProfile`. Returns `"Registration accepted."` on success, otherwise throws an `Error` with the EXACT message:

| Condition | Error message |
|---|---|
| Any required field is missing (`undefined`) | `Incomplete registration. Missing fields; 'x', 'y'.` — fields sorted alphabetically |
| `runnerId` is not 2 uppercase letters followed by 6 digits (see `runnerIdRegex`) | `Provided runnerId '<id>' invalid format.` |
| `age` is less than 16 | `Runner age '<age>' below minimum for event.` |
| `distance` is `'Marathon'` and `medicalClearance` is false | `Marathon entrants must have medical clearance.` |

If multiple errors apply, throw them in the order listed. The missing-fields error takes priority. *Careful: `false` and `0` are not "missing".*

### b) `process.ts > processRegistrations()` (5 marks)
Takes an array of profiles and returns an array of `Approval` records **in the same order**. For each runner call `validateRunner()`:
- success → `accepted: true`, `reason: "Registration accepted."`
- failure → `accepted: false`, `reason:` the error message thrown

`runnerId` and `name` are copied from the profile (they may be `undefined` for incomplete profiles).

## 24. Festival Orders (10 marks)
*Harbour Beats* is a two-city music festival. Orders are only counted in reports once `paymentConfirmed` is `true`. Complete the functions in `q24/festival.ts`. Validate with `npm test`.

```ts
type City = 'Sydney' | 'Melbourne';
type TicketType = 'GA' | 'VIP' | 'Backstage';
type Merch = 'Tshirt' | 'Poster' | 'Hat' | 'None';

interface TicketOrder {
  orderId: number;
  paymentConfirmed: boolean;
  buyer: { fullName: string; age: number; ticketType: TicketType };
  event: { city: City; camping: boolean; parking: boolean };
  additionalTickets: { adults: number; students: number };
  purchases: { merchandise: Merch; donationAmount: number };
}
```

**Pricing:** GA $100, VIP $220, Backstage $400 · camping $60 · parking $25 · additional adult ticket $90 each, student ticket $60 each · Tshirt $40, Poster $15, Hat $30, None $0 · any `donationAmount` is included in revenue.

- a) `totalAttendees()` — number of people attending in each city. **The buyer counts as an attendee**, plus all additional tickets. (5 marks)
- b) `totalRevenueByTicketType()` — total revenue (everything on the order) grouped by the buyer's ticket type. (5 marks)

## 25. Cinema Sessions API (14 marks)
You are building a REST API for *Event Cinemas* to manage movie sessions.

**a) Backend (6 marks)** — In `q25/cinema.ts`, implement `sessionSearch`, `sessionBook` and `sessionRemove`. `sessionAdd`, `sessionList` and `clear` are already done.
**b) Server (8 marks)** — In `q25/server.ts`, implement **all** routes below (`/clear` is done). Use status `200` on success, `403` for `INVALID_ROLE`, and `400` for every other error.

Tests: `npm test` (backend, `cinema.test.ts`) and `npm run test-server` (needs the server running).

### Swagger summary
**POST `/session/add`** — body `{ movie, screen, time, seatsAvailable, price }` → `200 { sessionId }`. Ids start at 1, increment, and are never reused. Errors (check in this order):
- `INVALID_MOVIE` movie is empty or longer than 50 characters
- `INVALID_SCREEN` screen is not `A`, `B` or `C`
- `INVALID_TIME` time is not a valid 24-hour `HH:MM`
- `INVALID_SEATS` seatsAvailable is not an integer between 1 and 200
- `INVALID_PRICE` price is less than 5 or greater than 50
- `INVALID_SESSION` a session with the same movie, screen and time already exists

**GET `/session/list`** → `200 { sessions: [ ... ] }` in creation order (empty array if none).

**GET `/session/search`** — optional query params, all provided filters must match:
- `movie` (string) — case-insensitive *substring* match on the movie title
- `screen` (`A|B|C`) — exact match
- `maxPrice` (number) — sessions with `price <= maxPrice`

→ `200 { sessions: [ ... ] }`. Errors: `INVALID_SCREEN` (screen not A–C), `INVALID_PRICE` (maxPrice not a number, or negative).

**POST `/session/{sessionId}/book`** — body `{ tickets }` → `200 { total }` where `total = tickets * price`; seats are reduced. Errors (in order): `INVALID_SESSION_ID`, `INVALID_TICKETS` (not an integer ≥ 1), `NOT_ENOUGH_SEATS`.

**DELETE `/session/{sessionId}`** — header `role` must be `manager` → `200 {}`. Errors (in order): `INVALID_ROLE` (403), `INVALID_SESSION_ID` (400).

**DELETE `/clear`** → `200 {}`.

All errors have the shape `{ "error": "ERROR_CODE", "message": "Descriptive message" }`.

## 26. Parcel Quotes — Testing (10 marks)
A courier's quoting function `quoteParcel` in `q26/parcel.ts` has no tests.

**a) Basic Coverage (6 marks)** — In `q26/parcel.test.ts` write tests for `quoteParcel` to achieve **100% statement, branch, function and line coverage** of `parcel.ts`.
- You may only make **1 function call per test**.
- You may assume the implementation is correct. Test clarity is not assessed — only coverage.
- Run: `npm run test-parcel`. View the report at `q26/coverage/index.html`.

**b) HTTP Coverage (4 marks)** — In `q26/server.test.ts` write HTTP tests for `POST /parcel/quote` to achieve 100% statement coverage of `parcel.ts` **and** `server.ts`.
- Start the server with coverage: `npm run start-coverage`, run `npm run test-server`, then stop with Ctrl+C to print the report.
- Hint: consider how you might reuse part (a).

## 27. API Design (10 marks)
UNSW is adding **study room booking** to the library app. Requirements:
- Staff can add rooms (name, capacity, building). Room names are unique within a building.
- Students can see which rooms are free at a given date/time for a minimum capacity.
- Students can book a free room for a start time and duration (30–180 minutes in 30-minute steps). Bookings cannot overlap.
- A student can cancel their own booking; staff can cancel any booking.
- A student can change the duration of their own booking if the room is still free.
- Students identify themselves with a `SESSION` header; staff sessions are distinguished by role.

In `q27/design.md` design **four** HTTP routes covering: add room, find free rooms, book a room, cancel a booking. For each route give:
- method + path, headers / query / path / body parameters (with example JSON)
- every success response (status + JSON body)
- every error response: status code, error code and when it occurs
- sensible use of HTTP methods and status codes (200 / 400 / 401 / 403)

Use `q27/sample.md` as a guide to format. Hand-marked: clarity and completeness matter more than exact syntax. **Do not write in `sample.md`.**
