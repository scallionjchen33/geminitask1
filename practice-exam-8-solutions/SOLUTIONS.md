# Practice Exam 8 — Solutions & Marking Guide

Code solutions are in `q21` … `q26` (complete files, all passing the provided tests; q22 also passes `tsc` and `eslint`; q26 reaches 100% statement/branch/function/line coverage).

## MCQ
| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
|---|---|---|---|---|---|---|---|---|----|----|----|----|----|----|
| C | A | C | B | D | B | A | B | C | D | A | C | A B C E | A C E | A B C D E |

Reasons: **1** `b` is the same array as `a`, so pushing through `b` changes `a` (length 4); `c` is a copy made before the push (length 3). **2** a union of literals is checked statically; `'admin'` isn't assignable. **3** every change was saved when its route finished, so only unacknowledged work could be lost. **4** DELETE on the resource, noun in the path, no verb. **5** salting makes identical passwords hash differently (and defeats precomputed rainbow tables). **6** WIP limits make queues visible so the team finishes work before starting more. **7** validating, persisting and emailing are three responsibilities. **8** decisions: `if`, `while`, `else if` = 3, so V = 4. **9** you need one call where the condition is true and one where it is false. **10** a performance requirement is a non-functional *product* requirement. **11** the pyramid is wide at the bottom: many fast unit tests. **12** EAFP means try the operation and handle the failure; the others check first (LBYL). **13** D is false: later stages are skipped by default. **14** B is false (HTTP headers aren't encrypted without HTTPS) and D is true but isn't a reason to prefer headers. **15** all are benefits.

## Q16 (4) — Use case
Marking: actor(s) + preconditions (1); main flow of ≥ 4 steps that alternate between actor action and system response (2); alternative flow that names the step it branches from (1).
Model answer:
- **Actor:** Customer (primary). **Preconditions:** the customer is identified (`userid` + `role: customer`); the ticket exists, is owned by them and is not closed.
- **Main flow:** 1. The customer opens their ticket list. 2. The system shows the customer's tickets. 3. The customer selects a ticket and chooses "Close ticket". 4. The system checks the customer owns the ticket and that it isn't already closed. 5. The system sets the status to *closed* and confirms.
- **Alternative (4a):** the ticket is already closed → the system shows an error and the ticket is unchanged. (Also fine: 4b the customer doesn't own it → access denied.)

## Q17 (4) — Black-box tests
**a) (2)** Classes for `weightKg`: invalid ≤ 0 (throws); valid 0 < w ≤ 1 (5); valid 1 < w ≤ 5 (9); valid 5 < w ≤ 30 (15); invalid > 30 (throws). `express` has two classes (true: +10, false). Award 1 for the three valid bands, 1 for both invalid classes.
**b) (2)** Boundary-based cases, e.g.:

| weightKg | express | Expected | Why |
|---|---|---|---|
| 0 | false | throws | boundary of invalid low |
| 0.1 (or any tiny positive) | false | 5 | just above 0 |
| 1 | false | 5 | upper boundary of band 1 |
| 1.01 | false | 9 | just above a boundary |
| 5 | true | 19 | upper boundary of band 2 + express |
| 5.01 | false | 15 | just above |
| 30 | true | 25 | upper limit, valid |
| 30.01 | false | throws | boundary of invalid high |

Full marks for ≥ 6 cases that cover every class, include the boundaries (1, 5, 0, 30) and give a reason; deduct if only "middle of the class" values are used or if `express` is never tested as true.

## Q18 (4) — Persistence
**a) (3)**
```ts
function load() {
  if (fs.existsSync('data.json')) {
    data = JSON.parse(fs.readFileSync('data.json', 'utf8'));
  }
}

function save() {
  fs.writeFileSync('data.json', JSON.stringify(data));
}
```
1 mark for reading + parsing, 1 for the "file may not exist" check, 1 for stringify + write. (`JSON.stringify(data, null, 2)` is fine.)
**b) (1)** `load()` once when the server starts (before listening); `save()` at the end of every route that changes data (create/update/delete), or on a timer — not on GET routes, because nothing changed.

## Q19 (4) — Design principles
**a) (2)** Any two of: **DRY** (student and staff branches duplicate the 15% discount calculation); **magic numbers** (0.15, 0.1 – should be named constants); **Single Responsibility** (calculates price, logs, saves to a database and sends email); **low cohesion / high coupling** (hard-wired `db` and `email`). 1 mark each with a line pointed to.
**b) (2)** e.g.
```js
const DISCOUNT = 0.15;
const TAX_RATE = 0.1;

function subtotal(cart) { return cart.reduce((sum, i) => sum + i.price * i.qty, 0); }
function discounted(total, user) { return user.type === 'student' || user.type === 'staff' ? total * (1 - DISCOUNT) : total; }
function priceOf(cart, user) { return discounted(subtotal(cart), user) * (1 + TAX_RATE); }

function checkout(cart, user) {
  const total = priceOf(cart, user);
  db.save({ user: user.id, total });
  email.send(user.email, 'Receipt: ' + total);
  return total;
}
```
1 mark for separating the price calculation from side effects, 1 for removing duplication / naming constants.

## Q20 (5)
**a) (1)** V = e − n + 2 = 9 − 8 + 2 = **3**.
**b) (2)** Decisions: `for`, `if (n < 0)`, `else if (n === 0)`, `while` = 4, so **V(G) = 5**.
**c) (2)** (1) it has 6 linearly independent paths, so at least 6 tests are needed for full path/branch coverage of the basis paths; (1) it's complicated and hard to read, understand, change and test — a candidate for splitting into smaller functions.

## Q21–Q26 — common mistakes
- **q21** `wordsStartingWith`: splitting on `' '` leaves empty strings for repeated spaces, and `word[0]` on an empty string is `undefined`; forgetting case-insensitivity; `zipObject`: using the longer array; `runningMax`: starting `max` at `0` breaks all-negative input; `topN`: `.sort()` mutates the original (copy first) and the default sort is alphabetical (use `(a, b) => b - a`).
- **q22** `var` → `const`; unused `MAX_SCALE`; `factor` is a `number`; `ingredients` is `Ingredient[]`; `targetServings` is **optional** (`targetServings?: number`); `describeIngredient` returns `string`; `totalByUnit` needs `Ingredient[]` and `Record<string, number>`; interface members separated by `;`; empty template literal and `let` that is never reassigned; missing semicolon; double quotes.
- **q23** treating touching intervals as overlapping (use `<`, not `<=`); forgetting to compare rooms; `freeSlots`: not sorting, not merging overlapping bookings (use `Math.max` for the cursor), emitting zero-length gaps, ignoring bookings past `dayEnd`, and sorting the caller's array in place (use `filter` first, which copies).
- **q24** rounding with `toFixed` returns a string; sorting on the unrounded average when the spec says rounded; forgetting the A–Z tie-break; `distribution` indexing with the rating instead of `rating - 1`; accepting `2.5`.
- **q25** `Number(undefined)` is `NaN` (good: the backend turns it into `INVALID_USER`), but `parseInt` of a missing header throws a type error in TypeScript; forgetting that path params are strings; three-way status mapping (401/403/400) — `NOT_OWNER` is 403 not 400; checking ticket existence before role; letting customers assign; not recording `agentId`; customers seeing other customers' tickets in `/list`.
- **q26** one test per branch of the `long` ternary, plural *and* singular, zero in both modes; the `Number.isInteger` check and the `< 0` check both need a test (negative and fractional); each of the three `if (x > 0)` parts needs a call where it's true and where it's false (e.g. 3600 → only hours, 120 → only minutes, 45 → only seconds). For HTTP: one success, one `long: true`, one failure for the `catch`.

## Q27 (10) — model answer
**a) Critique (5; 1 per distinct problem, with route + explanation)** — pick any five:
1. **Verbs in paths / wrong naming** (`/getClasses`, `/book`, `/classes/delete/3`): paths should be nouns, the HTTP method is the verb. (1, 2, 3)
2. **GET used for an action with side effects** (`/book` creates a booking): GET must be safe — it can be repeated by caches, crawlers and prefetching. (2)
3. **POST used to delete / wrong resource** (`/classes/delete/3` actually cancels a *booking*, but names a class): should be `DELETE /bookings/{bookingId}`. (3)
4. **Credentials in the URL** (`userId` + `password`): URLs are logged and stored in history; use a header token (`SESSION`). Also two ways to authenticate. (1, 2)
5. **Status codes ignored**: every failure is `200 { ok: false }`, so clients can't tell a client error from a success; use 400/401/403/404 with an error code. (all)
6. **Vague error messages** (`something went wrong`): no error code, can't be handled programmatically. (errors)
7. **No pagination**: route 1 returns every class ever, route 4 every booking. (1, 4)
8. **Authorisation failure / data leak**: `/bookings/all` exposes every member's bookings; members should only see their own. (4)
9. **`userId` supplied by the caller** (`&userId=5`) lets anyone act as anyone; derive identity from the session. (2)
10. **Inconsistent response shapes** (arrays vs `{ ok }`): responses should be objects so fields can be added later. (1, 4)

**b) Redesign (5)**
| Route | Details |
|---|---|
| `GET /classes` | Header `SESSION`. Query `page=1&pageSize=10&hasSpots=true`. **200** `{ "classes": [{ "classId": 3, "name": "Yoga", "spotsLeft": 0 }], "page": 1, "pageSize": 10, "totalClasses": 42, "totalPages": 5 }`. **400** `INVALID_PAGE`, `INVALID_PAGE_SIZE`, `INVALID_FILTER`. **401** `UNAUTHORISED`. |
| `POST /classes/{classId}/bookings` | Header `SESSION`. **200** `{ "bookingId": 17, "status": "confirmed" }` or `"waitlisted"` when full. **400** `INVALID_CLASS_ID`, `ALREADY_BOOKED`. **401** `UNAUTHORISED`. |
| `DELETE /bookings/{bookingId}` | Header `SESSION`. **200** `{}`. **400** `INVALID_BOOKING_ID`. **401** `UNAUTHORISED`. **403** `FORBIDDEN` (someone else's booking). |
| `GET /bookings` | Header `SESSION` (the member is identified by it; no `userId`). Optional pagination. **200** `{ "bookings": [{ "bookingId": 17, "classId": 3, "status": "confirmed" }] }`. **401** `UNAUTHORISED`. |

Marking for (b): sensible methods and noun paths (1); parameters and example JSON, session in a header, pagination metadata (1.5); success responses incl. confirmed vs waitlisted (1); errors with status + code + condition and 400/401/403 distinguished (1.5).
