# Practice Exam 12 — Solutions & Marking Guide

Code solutions are in `q21` … `q26` (complete files, all passing the provided tests; q22 also passes `tsc` and `eslint`; q26 reaches 100% statement/branch/function/line coverage).

## MCQ
| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
|---|---|---|---|---|---|---|---|---|----|----|----|----|----|----|
| C | B | C | D | C | B | A | D | C | D | B | A | A B C | A B D | A B D |

Reasons: **1** destructuring swap. **2** `typeof null` is `'object'` (a long-standing quirk), arrays are `'object'`. **3** `[2,4,6]` → `[4,6]` → 10. **4** optional. **5** a malformed/incomplete request is `400`. **6** creates and switches. **7** the Docker image jobs run in. **8** conditions for acceptance. **9** high cohesion, low coupling. **10** once at startup. **11** E − N + 2 = 7 − 6 + 2 = 3. **12** checks old behaviour still works. **13** Scrum has exactly three roles. **14** C and E need execution (dynamic). **15** C is false (body), E is false (strings, convert with `Number`).

## Q16 (4) — Sprint planning
**a) (1)** A (8) + B (5) = 13; adding C (8) would make 21 > 20, so the sprint is **A and B, 13 points**. (Taking D and E as well "to fill the space" breaks the stated rule; mention is fine for no mark.)
**b) (2)** The **product backlog** is the whole ordered list of everything wanted for the product, owned by the Product Owner and always changing (1). The **sprint backlog** is the subset the team commits to finish in this sprint, plus its plan for doing so (1).
**c) (1)** A checklist of what must be true before a story counts as finished, e.g. "code reviewed, tests pass in CI, merged to `main`, acceptance criteria met".

## Q17 (4) — Tests from a spec
```ts
import { describe, test, expect } from 'vitest';
import { splitBill } from './splitBill';

describe('splitBill', () => {
  test.each([
    [900, 3, [300, 300, 300]],      // exact division
    [500, 1, [500]],                // one person
    [0, 3, [0, 0, 0]],              // nothing to pay
  ])('exact: %d between %d', (total, people, expected) => {
    expect(splitBill(total, people)).toStrictEqual(expected);
  });

  test('leftover cents go to the first people', () => {
    expect(splitBill(1000, 3)).toStrictEqual([334, 333, 333]);
    expect(splitBill(1001, 3)).toStrictEqual([334, 334, 333]);
  });

  test.each([[-1], [1.5], [NaN]])('invalid total %s', total => {
    expect(() => splitBill(total, 2)).toThrow('Invalid total');
  });

  test.each([[0], [-2], [2.5]])('invalid people %s', people => {
    expect(() => splitBill(100, people)).toThrow('Invalid people');
  });

  test('total is checked before people', () => {
    expect(() => splitBill(-1, 0)).toThrow('Invalid total');
  });
});
```
Marks: exact division + single person with correct values (1); remainder with the correct distribution — 1000/3 = `[334, 333, 333]` (1); `Invalid total` tested with `toThrow` (1); `Invalid people` tested (1). Deduct for wrong expected values or for calling the function outside the `expect(() => …)` wrapper in the error tests.

## Q18 (4) — HTTP request
**a) (2)** Method `PUT`; path parameter `orderId` = `42`; query parameter `notify` = `'true'`; header `SESSION` (identifies the user); body `{ "status": "shipped" }`. (½ each, round up.)
**b) (2)**
```ts
const orderId = Number(req.params.orderId);
const notify = req.query.notify === 'true';
const session = req.headers.session;          // header names are lower case in Express
const status = req.body.status;
```
Common mistakes: forgetting `Number(...)` (path params are strings), `Boolean('false')` is `true`, `req.headers.SESSION`.

## Q19 (4) — Black box vs white box
**a) (2)** Black-box: tests are designed from the specification (inputs → expected outputs) without looking at the code (1). White-box: tests are designed from the code's structure so that statements/branches/paths are exercised (1).
**b) (2)** Black-box e.g. boundary tests from the spec: `isEligible(18, 30000, false)` → true; `isEligible(17, 50000, false)` → false; `isEligible(10, 0, true)` → true. White-box e.g. choose inputs so that each part of the condition is true and false: age < 18 with a high income and no guarantor (short-circuits the `&&`), plus a case reaching the `income` comparison, so every branch/condition is covered. 1 each.

## Q20 (5) — Methodology
**a) (2)** Hospital dispensing: **Waterfall** (plan-driven) — fixed regulator-defined requirements and a certification process that needs full documentation and a traceable design (1). Student social app: **Agile/Scrum** — requirements change weekly so short iterations and frequent feedback are needed (1).
**b) (1)** e.g. Waterfall: a late-discovered misunderstanding is expensive → mitigate with early reviews, prototypes of the risky parts and a requirements sign-off. Agile: scope creep / no overall design → mitigate with a prioritised backlog, a Definition of Done and regular architecture reviews.
**c) (2)** No more than 3 items can be In Progress at once; to start something new the team must first finish (move on) something (1). This exposes bottlenecks (e.g. work piling up in Review), reduces multitasking and speeds up completed work (1).

## Q21–Q26 — common mistakes
- **q21** `isPalindrome`: forgetting to strip non-alphanumerics, or comparing without lowercasing; `uniqueSorted`: `.sort()` without a comparator (`[10, 9, 100]` sorts as strings), mutating the input; `salesByRegion`: starting a region with `undefined + amount` (NaN) — remember `?? 0`; `longestStreak`: not resetting the streak to 1 and forgetting the empty array (0).
- **q22** `var` → `const`; unused `TAX_RATE`; `==` → `===`; `any` → `Order[]`; `status` typed as the union `'pending' | 'shipped' | 'delivered'`; `orderTotal` returns `number`; `customerNames` returns `string[]` and `let seen = []` needs a type (and `const`); `findOrder` returns `Order | undefined`; missing semicolon; interface commas → semicolons; double quotes.
- **q23** `isBalanced`: popping from an empty stack (compares `undefined` to the expected opener — this works) and forgetting to check the stack is empty at the end; `simplifyPath`: `..` at the root must do nothing (`pop()` on an empty array is fine), `'...'` is a normal name, and the result for no parts is `'/'`; `calc`: precedence (do `*` and `/` first), left-to-right for `-` and `/` (`8/2/2 = 2`, not 8), the validation regex must be checked **before** the division-by-zero test, and numbers like `1.5` or `-5` are invalid.
- **q24** `parseResult`: greedy regex with spaces in team names; goal difference ordering `b - a`; sorting by `localeCompare` for names; counting both teams' `played`; `biggestWin`: `>` (not `>=`) so the first line wins ties, and it must return the original line text.
- **q25** the `owner` header is `req.headers.owner` (a missing header is `undefined`, which the backend turns into `INVALID_OWNER` — don't convert it with `String()`); `403` vs `404` vs `409` vs `400` mapping; `ALIAS_TAKEN` applies across owners; an empty-string alias is `INVALID_ALIAS` (not "no alias"); `getLink` counts a click but `listLinks` doesn't; deleting must free the alias; `FORBIDDEN` is checked after `LINK_NOT_FOUND`.
- **q26** every operand of the `||` chain on the sides needs a call (zero, negative, infinite, NaN/`typeof`); each of `a === b`, `b === c`, `a === c` needs an isosceles case where it's the deciding comparison (`2,2,3`, `3,2,2`, `2,3,2`); the `&&` in the equilateral check needs `a === b` true but `b === c` false (that's any isosceles); the right-scalene branch needs `3,4,5`; a "not a triangle" case. For HTTP: one successful call per classification, plus the two error types.

## Q27 (10) — model answer outline
| Route | Details |
|---|---|
| `GET /rooms/available` | Header `SESSION`. Query `checkIn=2027-03-01&checkOut=2027-03-04&guests=2`. **200** `{ "rooms": [{ "roomId": 12, "capacity": 2, "pricePerNight": 180 }] }`. **400** `INVALID_DATE`, `INVALID_RANGE` (checkOut not after checkIn), `INVALID_GUESTS`. **401** `UNAUTHORISED`. |
| `POST /reservations` | Header `SESSION`. Body `{ "roomId": 12, "checkIn": "2027-03-01", "checkOut": "2027-03-04", "guests": 2 }`. **200** `{ "reservationId": 88 }`. **400** `INVALID_DATE`, `INVALID_RANGE`, `INVALID_GUESTS`, `ROOM_TOO_SMALL`. **401** `UNAUTHORISED`. **404** `ROOM_NOT_FOUND`. **409** `ROOM_UNAVAILABLE`. |
| `GET /reservations/{reservationId}` | Header `SESSION`. **200** `{ "reservationId": 88, "roomId": 12, "checkIn": "...", "checkOut": "...", "guests": 2 }`. **401** `UNAUTHORISED`. **403** `FORBIDDEN` (a guest viewing another guest's reservation). **404** `RESERVATION_NOT_FOUND`. |
| `PUT /reservations/{reservationId}/dates` (or `PATCH`) | Header `SESSION`. Body `{ "checkIn": "2027-03-02", "checkOut": "2027-03-05" }`. **200** `{}`. **400** `INVALID_DATE`, `INVALID_RANGE`. **401** `UNAUTHORISED`. **403** `FORBIDDEN`. **404** `RESERVATION_NOT_FOUND`. **409** `ROOM_UNAVAILABLE` (clash with *another* reservation), `STAY_STARTED`. |
| `DELETE /reservations/{reservationId}` | Header `SESSION`. **200** `{}`. **401** `UNAUTHORISED`. **403** `FORBIDDEN`. **404** `RESERVATION_NOT_FOUND`. **409** `STAY_STARTED`. |

(i) **409 Conflict**: the request is well formed and permitted, but it conflicts with the current state of the room's bookings (a `400` is accepted only if clearly justified). (ii) `checkOut` is the **morning the guest leaves** (an exclusive end — the range is half-open `[checkIn, checkOut)`), so a stay ending 4 March and one starting 4 March don't overlap, and two stays clash only if `a.checkIn < b.checkOut && b.checkIn < a.checkOut`.

Marking: sensible methods/paths 2; parameters + example JSON (dates, query for search) 2; success responses 1; errors with status + code + condition, 401/403/404/409/400 distinguished 3; the two short answers 2 (1 each).
