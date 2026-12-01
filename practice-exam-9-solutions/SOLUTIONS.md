# Practice Exam 9 — Solutions & Marking Guide

Code solutions are in `q21` … `q26` (complete files, all passing the provided tests; q22 also passes `tsc` and `eslint`; q26 reaches 100% statement/branch/function/line coverage).

## MCQ
| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
|---|---|---|---|---|---|---|---|---|----|----|----|----|----|----|
| D | B | A | C | C | B | D | A | C | B | A | D | A B D | A C | A C E |

Reasons: **1** `map` passes the index second, so `'a' + 0` … → `a0-b1-c2`. **2** the rest pattern collects everything except `a`. **3** `typeof` narrows the union inside the branch (static analysis, nothing runs). **4** authenticated but not permitted = `403` (`401` is for missing/invalid credentials). **5** reviewed (and CI-checked) changes before merging. **6** the Product Owner orders the backlog. **7** fixed, regulated specifications suit plan-driven Waterfall. **8** several parts working together through real routes = integration test. **9** the language already sorts; the others are essential (business) complexity. **10** saving after each change means a crash loses at most the unfinished request. **11** build only what's needed now. **12** only running tests is dynamic; the rest are static. **13** C and E are the *right-hand* side of the manifesto pairs. **14** B is false (the salt is stored next to the hash, it isn't secret), D is false (hashes can't be reversed), E is false. **15** B and D are non-functional (performance, availability).

## Q16 (4) — Agile requirements
**a) (1)** "As a student, I want to request an extension on an assignment so that I can submit it late without a penalty." (needs the three parts: role, want, benefit).
**b) (2, 1 per two criteria rounding up to 2; each criterion must be testable and in Given/When/Then)** e.g.
1. *Given* I am enrolled in the course and the deadline hasn't passed, *When* I submit an extension request with a reason and a new date, *Then* the request is saved with the status "pending".
2. *Given* I have already submitted a request for this assignment, *When* I submit another, *Then* I'm told that a request already exists.
3. *Given* the deadline has passed, *When* I try to request an extension, *Then* the request is rejected with a message explaining why.
**c) (1)** e.g. "A student's request shall be confirmed on screen within 2 seconds" (product / performance), or "Requests shall be retained for 7 years" (external / legal). Must be measurable and categorised.

## Q17 (4) — State diagram
**a) (3)** states `Active`, `Overdue` (+ start and end), transitions: `borrow` → Active; Active `renew` (first time only, guard `renewals = 0`) → Active; Active `due date passes` → Overdue; Active `return` → Returned; Overdue `return` → Returned; Returned → end. 1 mark for the states and start/end, 1 for the transitions and event labels, 1 for the "renew only once" guard or equivalent.
```mermaid
stateDiagram-v2
  [*] --> Active : borrow
  Active --> Active : renew [first renewal only]
  Active --> Overdue : due date passes
  Active --> Returned : return
  Overdue --> Returned : return (late)
  Returned --> [*]
```
**b) (1)** Behavioural. It shows how an object's state changes over time in response to events (a class diagram only shows static structure).

## Q18 (4) — git
**a) (2)** `git checkout -b feature/search` (or `git switch -c feature/search`) → `git add search.ts` → `git commit -m "Add search"` → `git push -u origin feature/search`. ½ each.
**b) (2)** A conflict means both branches changed the same part of the file and git can't decide which to keep (1). Open the file, find the `<<<<<<<` / `=======` / `>>>>>>>` markers, edit it to the version you want, `git add` the file and `git commit` to finish the merge (1).

## Q19 (4) — Tokens
**a) (1)** Anyone can compute `SHA256(userId)`, so they could forge a token for any user; only the server knows the secret needed to produce a valid HMAC.
**b) (1)** The recomputed HMAC of `1` won't match the old signature (and the attacker can't compute the new one without the secret), so the token is rejected — the tampering is detected.
**c) (2)** (i) **Authentication** failure (the server can't trust who you are) → `401`. (ii) **Authorisation** failure (known user, not allowed) → `403`. 1 mark each (classification + code).

## Q20 (5) — Exceptions
**a) (2)** `A C D -1 A B D 2` (one per line). `finally` always runs, and runs before the `return` value reaches the caller's `console.log`. 1 mark for each call's lines.
**b) (1)**
```js
function getAge(person) {
  if (person && person.profile && typeof person.profile.age === 'number') {
    return person.profile.age;
  }
  return -1;
}
```
(any reasonable check-first version; `person?.profile?.age ?? -1` is also acceptable).
**c) (2)** Exception: something the caller can't sensibly continue from, or a programming mistake / truly exceptional case (e.g. an invalid argument to a utility function, as in `formatDuration`). Error object: an *expected* failure the caller will routinely handle (e.g. "email already taken" in an API backend that maps to an HTTP status). 1 mark each.

## Q21–Q26 — common mistakes
- **q21** `capitalizeWords`: `split(' ')` leaves empty strings that crash `word[0].toUpperCase()`; forgetting to lowercase the rest; `groupByLength`: forgetting to create the array first; `mostCommon`: `>=` instead of `>` breaks the "first wins a tie" rule, and `if (!best)` breaks falsy values; `chunk`: `splice` mutates the input, and loop increment must be `size`.
- **q22** `var` → `const`; unused `WAREHOUSE_NAME`; double quotes; missing semicolon; `==` → `===`; `findBySku` returns `Item | undefined`; `amount` is a `number`; `totalValue` returns `number`; `threshold` is optional (`threshold?: number`); `let limit` → `const`; `skuQuantities` needs `Item[]` and `Record<string, number>` (and the `{}` needs a type); interface members separated by `;`.
- **q23** the regex groups are strings — convert `status`/`ms` with `Number`; `regex.exec` returns `null` on failure (check it); `summarise` must use `try/catch` so invalid lines don't stop it, and divide by *valid* entries not all lines; `slowest`: sorting `lines` in place, or an unstable comparison (`b.ms - a.ms` on its own is stable in modern JS, don't add extra tie-breakers); `.slice(0, n)` handles `n` larger than the list.
- **q24** forgetting the hurdle cap only applies when the rounded total is ≥ 50; comparing `mark < 50` instead of `mark / outOf < 0.5`; rounding each assessment instead of the total; checking validity after dividing; for ranks, using the index + 1 (gives 1, 2, 3 for a tie) instead of `1 + (number of strictly higher marks)`.
- **q25** status mapping with three groups (400/404/409) — `ALREADY_RETURNED` is 409, `LOAN_NOT_FOUND` is 404; `Number(req.params.id)`; `req.query.overdue` is the *string* `'true'`; the error-check order (`ALREADY_BORROWED` → `LOAN_LIMIT` → `NO_COPIES`); counting only **active** loans; not requiring `today` when `overdue` is false; due date strictly *before* today.
- **q26** each failing path needs its own test (non-string, bad pattern for both lengths, bad checksum for both lengths, wrong length); the `X` branch (`'080442957X'`) and the non-`X` branch both need a call; the `i % 2 === 0 ? 1 : 3` ternary is covered by any valid ISBN-13. For HTTP: one `valid: true` ISBN-10 (including an `X`), one ISBN-13, one failure for each early return, and one non-string for the `catch`.

## Q27 (10) — model answer outline
| Route | Details |
|---|---|
| `POST /orders` | Header `SESSION`. Body `{ "items": [{ "itemId": 4, "quantity": 2 }], "pickupTime": "2027-03-01T12:30:00Z" }`. **200** `{ "orderId": 21, "status": "placed" }`. **400** `INVALID_ITEMS` (empty list, unknown item, quantity < 1), `INVALID_PICKUP_TIME`. **401** `UNAUTHORISED`. |
| `GET /orders/{orderId}` | Header `SESSION`. **200** `{ "orderId": 21, "items": [...], "pickupTime": "...", "status": "placed" }`. **401** `UNAUTHORISED`. **403** `FORBIDDEN` (customer viewing someone else's order). **404** `ORDER_NOT_FOUND`. |
| `PUT /orders/{orderId}/status` (or `PATCH`) | Header `SESSION` (staff). Body `{ "status": "preparing" }`. **200** `{}`. **400** `INVALID_STATUS`. **401** `UNAUTHORISED`. **403** `FORBIDDEN` (not staff). **404** `ORDER_NOT_FOUND`. **409** `INVALID_TRANSITION` (not the next step). |
| `DELETE /orders/{orderId}` (or `POST /orders/{orderId}/cancel`) | Header `SESSION`. **200** `{}`. **401** `UNAUTHORISED`. **403** `FORBIDDEN` (not your order). **404** `ORDER_NOT_FOUND`. **409** `ORDER_NOT_CANCELLABLE` (status is no longer `placed`). |
| `GET /orders` | Header `SESSION` (staff). Query `status=ready&page=1&pageSize=20`. **200** `{ "orders": [...], "page": 1, "pageSize": 20, "totalOrders": 55, "totalPages": 3 }`. **400** `INVALID_STATUS`, `INVALID_PAGE`, `INVALID_PAGE_SIZE`. **401** `UNAUTHORISED`. **403** `FORBIDDEN`. |

Transitions table: `placed → preparing`, `preparing → ready`, `ready → collected` (plus `placed → cancelled` for customers); everything else is refused.
Status code sentence: **409 Conflict** — the request is well-formed and permitted but conflicts with the current state of the order (400 is also accepted if the answer explains it). 

Marking: sensible methods/paths (nouns, `GET` for reads, status change as `PUT`/`PATCH`) 2; parameters + example JSON incl. pagination metadata 2; success responses 1; errors with status + code + condition, 401/403/404/409 distinguished 3; transitions table + the 409 (or justified alternative) sentence 2.
