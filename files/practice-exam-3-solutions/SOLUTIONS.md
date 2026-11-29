# Practice Exam 3 — Solutions & Marking Guide

Code solutions are in `q21` … `q26` (complete, passing files — copy over the starters to check). All were run against the provided tests; q26 reaches 100% statement/branch/function/line coverage.

## MCQ
| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
|---|---|---|---|---|---|---|---|---|----|----|----|----|----|----|
| B | B | B | B | C | B | B | B | B | B | C | C | A C E | B C E | A B C |

Quick reasons: **5** decisions = `if`, `for`, inner `if` → 3 + 1 = 4. **14** A and D are functional (what the system does); B, C are product/performance constraints; E is an organisational requirement. **13** CI doesn't replace review (B) or guarantee bug-free code (D). **15** `map`/`filter` return new arrays and never mutate the original.

## Q16 Requirements (4)
**a) (2)** Non-functional (1) — it states a *performance constraint* (within 2 seconds) on how well a capability is delivered, not the capability itself (displaying a confirmation would be the functional part) (1).
**b) (2, 1 each)** Any two scenarios with context / action / outcome, e.g.:
- *Given* a customer has submitted valid payment and the payment service accepts it, *when* the payment is accepted, *then* the confirmation page is shown within 2 seconds.
- *Given* the system is under peak load (e.g. 500 concurrent checkouts), *when* a payment is accepted, *then* confirmation still appears within 2 seconds for 95% of orders.
Must be measurable/testable; "should be fast" gets no marks.

## Q17 Design principles (4)
**a) (2)** **DRY** — the GST calculation `x + x * 0.1` and the `0.1` magic number are repeated three times; a rate change must be made in every place. **SRP / low cohesion** — the file mixes cart state, tax calculation and date formatting, which are unrelated and change for different reasons. (Also acceptable: encapsulation — `getCart()` leaks the mutable array.)
**b) (2)**
```js
// tax.js
export const GST_RATE = 0.1;
export function withGst(price) { return price * (1 + GST_RATE); }

// cart.js
import { withGst } from './tax.js';
let cart = [];
export function addToCart(item) { cart.push(item); }
export function getCart() { return [...cart]; }   // copy, not the internal array
export function cartTotal() { return cart.reduce((sum, i) => sum + withGst(i.price), 0); }

// dates.js
export function formatDate(d) { return `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`; }
```
`priceWithGst` / `shippingWithGst` both become `withGst`. 1 mark for single source of truth for tax, 1 mark for separating unrelated modules.

## Q18 Auth (4)
**a) (2)** (1) Plaintext passwords — a leak of `data.json` exposes every account immediately. (1) Token is only obfuscated (`base64(userId)`), not tamper-proof — anyone can decode, change the id and impersonate another user / escalate privilege.
**b) (2)** (1) Store a *salted one-way hash* of the password; on login re-hash the input and compare. (1) Use a random unguessable session id looked up server-side, **or** sign the payload `HMAC(secret, payload)` so the server can detect tampering (optionally include role + expiry).

## Q19 Deployment (4)
**a) (2, 1 each for two)** Untested code → the pipeline runs build + tests automatically on every push/merge request and blocks failures. Manual error-prone upload → the pipeline deploys automatically, identically every time. Slow rollback → automated "button push" deploys make redeploying the previous version quick. Dev/staging/prod → changes are exercised in a prod-like staging environment before customers see them.
**b) (2)** *Continuous Delivery*: every accepted change is automatically built/tested and **ready** to release, but a human signs off the production deploy. *Continuous Deployment*: no human step — every change that passes all tests goes to production. (1) A hospital records system should use Continuous **Delivery** (1) — the sign-off gate limits the risk of a bad change automatically reaching safety-critical production data.

## Q20 Cyclomatic complexity (5)
**a) (2)** Decision points: `country === "AU"`, weight ≤ 1 (AU), weight ≤ 5 (AU), weight ≤ 1 (other), weight ≤ 5 (other), `isExpress` = 6. **V(G) = 6 + 1 = 7** (equivalently E − N + 2 from the control-flow graph). 1 mark working, 1 mark answer.
**b) (3)** Yes. Replace the duplicated nested branches with a table lookup:
```js
const RATES = { AU: [5, 10, 20], OTHER: [15, 30, 50] };

function shippingCost(weight, isExpress, country) {
  const tier = weight <= 1 ? 0 : weight <= 5 ? 1 : 2;     // 2 decisions
  const cost = RATES[country === "AU" ? "AU" : "OTHER"][tier]; // 1 decision
  return isExpress ? cost * 2 : cost;                      // 1 decision
}
```
Complexity drops from 7 to **5**; behaviour is identical. Bonus point for noting the trade-off (data-driven tables are easier to extend, but cyclomatic complexity ignores that data now carries the logic).

## Q21–Q26
See the code. Common mistakes to look for:
- **q21** `pick` setting missing keys to `undefined`; `groupBy` mutating input; `compose()` not returning identity.
- **q22** fixing the JSDoc/param mismatches (`loanId`/`daysLate` are `number`), return type `string` → union with `ErrorObject`, `let loans: Loan[]`, `let loanId` → `const`, double quotes, missing semicolon, delete unused `MAX_LOANS`.
- **q23** treating `false`/`0` as missing (use `=== undefined`); forgetting to sort missing fields; wrong error order.
- **q24** forgetting the buyer counts as an attendee; counting unconfirmed orders; forgetting donation / merchandise `None`.
- **q25** ids reused after deletion (`length + 1`); checking id before role in DELETE; `maxPrice` arriving as a string; mapping only `INVALID_ROLE` → 403.
- **q26** the `||` and `&&` short-circuit operands each need their own test (weight 0 *and* volume 0; express *and* international vs express domestic).

## Q27 API design (10) — model answer outline
| Route | Details |
|---|---|
| `POST /rooms` | Header `SESSION`. Body `{ "name", "capacity", "building" }`. **200** `{ roomId }`. **400** `INVALID_NAME` (empty), `INVALID_CAPACITY` (< 1), `INVALID_BUILDING`, `DUPLICATE_ROOM` (same name in building). **401** `UNAUTHORISED` (no/invalid session). **403** `FORBIDDEN` (not staff). |
| `GET /rooms/available` | Header `SESSION`. Query `start` (ISO date-time), `durationMinutes`, `minCapacity`. **200** `{ rooms: [{ roomId, name, capacity, building }] }`. **400** `INVALID_START`, `INVALID_DURATION`, `INVALID_CAPACITY`. **401** `UNAUTHORISED`. |
| `POST /bookings` | Header `SESSION`. Body `{ roomId, start, durationMinutes }`. **200** `{ bookingId }`. **400** `INVALID_ROOM_ID`, `INVALID_START` (in the past/format), `INVALID_DURATION` (not 30–180 in 30-min steps), `ROOM_UNAVAILABLE` (overlap). **401** `UNAUTHORISED`. |
| `DELETE /bookings/{bookingId}` | Header `SESSION`. **200** `{}`. **400** `INVALID_BOOKING_ID`. **401** `UNAUTHORISED`. **403** `FORBIDDEN` (student cancelling someone else's booking). |

Marking: appropriate HTTP methods (GET for reads with query params, POST creates, DELETE removes; sensitive/large data in body) 2; correct parameters & example JSON 3; success responses 2; errors with sensible status + code + condition (401 vs 403 vs 400 distinguished) 3. (Optional extension: `PUT /bookings/{bookingId}` with body `{ durationMinutes }`.)
