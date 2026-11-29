# Practice Exam 7 — Solutions & Marking Guide

Code solutions are in `q21` … `q26` (complete files, all passing the provided tests; q26 reaches 100% statement/branch/function/line coverage).

## MCQ
| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
|---|---|---|---|---|---|---|---|---|----|----|----|----|----|----|
| A | C | B | D | A | C | D | A | B | D | C | A | A B C | A B C E | *(none)* |

Reasons: **1** filter → `[5, 12, 8]`, map → `[10, 24, 16]`, reduce → `50`. **2** `qty` less than 1 is `INVALID_QTY`; `qty: 0` is the only invalid body. **4** `report(1)` runs every statement but never takes the "condition false" branch. **5** a signature lets the server detect that the payload was changed (tamper-evident). **7** a business rule is inherent to the problem; the others are implementation choices (accidental). **12** adding a feature changes behaviour — refactoring must not. **13** swagger *describes* an API; it doesn't generate the server or encrypt anything. **14** D is false: static verification can't verify everything. **15** every statement is false: 2xx = success, 4xx = client error, 5xx = server error, 404 = not found, 400 = bad request, 200 = success — so the correct answer is that **no** option is right.

## Q16 (4, 1 each)
(i) Non-functional — **organisational**. (ii) **Functional**. (iii) Non-functional — **external** (legal/regulatory). (iv) Non-functional — **product** (availability/performance). Half a mark per half if only the category or only the classification is right.

## Q17 (4)
**a) (3)** Entities with attributes (1), relationships (1), multiplicities (1):
```mermaid
erDiagram
  MEMBER ||--o{ LOAN : "has"
  BOOK_COPY ||--o{ LOAN : "appears in"
  MEMBER { string name string email }
  BOOK_COPY { int copyId string title }
  LOAN { date dueDate boolean returned }
```
i.e. Member 1—* Loan, BookCopy 1—* Loan (each loan has exactly one member and one copy).
**b) (1)** Structural (it shows the static structure: objects/entities, data and relationships — not behaviour over time). Used when designing system architecture or defining data structures/database tables.

## Q18 (4)
**a) (2)** (1) `build` (2) `build` (3) `npm install` (or `npm ci`) (4) `npm test`. (Blanks 1–2 must be consistent and stage `build` must come before `test`.)
**b) (2)** The pipeline fails (red cross); the MR shows the failed check and shouldn't be merged — it protects the main branch (1). The developer reads the job log, fixes the code/tests, and pushes again so the pipeline re-runs. A **runner** is another computer whose job is to take the commit and run the `.gitlab-ci.yml` instructions (1).

## Q19 (4)
**a) (1)** 1 client (asked for a user that doesn't exist); 2 **server** (unhandled exception); 3 client (not permitted); 4 client (didn't authenticate).
**b) (2)** Line 2: a bug in the server code — it read `.price` of something `undefined`, e.g. the request body lacked an `item` and the code didn't validate/handle it (1). Line 3: the user is authenticated as a `student` but is not authorised (needs an admin role) to delete users (1).
**c) (1)** Line 2 (5xx) — the system itself is broken. 4xx errors are mostly user mistakes; monitoring is done with alerts/triggers on 5xx rates rather than watching manually.

## Q20 (5)
**a) (1)** V(G) = e − n + 2 = 14 − 12 + 2 = **4**.
**b) (2)** Decisions: `if (list.length === 0)`, `for`, `if (seen.includes(x))` = 3 → **V(G) = 4** (`continue` and `return` add no decisions).
**c) (2)** e.g.
```js
function countNegatives(nums) {
  let count = 0;
  for (const n of nums) {     // decision 1
    if (n < 0) {              // decision 2
      count++;
    }
  }
  return count;               // V(G) = 2 + 1 = 3
}
```

## Q21–Q26 — common mistakes
- **q21** `padNumber`: forgetting numbers already wider than `width` (just don't add zeros); `swapKeysAndValues`: mutating the input; `applyN`: applying `n + 1` times, or forgetting `n = 0` returns the start value; `longestStreak`: not resetting the current streak, or reading `arr[-1]` on the first item (guard with `i > 0`).
- **q22** `var` → `const`; unused `MAX_EVENTS`; double quotes; missing semicolon; `end` is **optional** (`end?: number`); visibility is a literal union `'private' | 'public'`; `titlesFrom`'s `events` is `CalendarEvent[]` not `string[]`; the return types are `number` / `string`.
- **q23** checking in the wrong order (unknown state → unknown event → invalid transition); `transitions[state][event]` returning `undefined` vs throwing; letting a skipped event stop the replay or change `state`.
- **q24** forgetting unplayed matches mustn't create rows; sorting with a single key; subtracting in the wrong direction for "highest first"; `localeCompare` for names; counting goals for the away team.
- **q25** returning different errors for unknown email vs wrong password (must be identical); reusing one token per user; logging out the *current* session on password change (it must stay valid) or forgetting to log out the others; checking `SAME_PASSWORD` before `INVALID_PASSWORD`; mapping three different status codes (401/403/400); using the same salt after a password change is fine, but never store the plain password.
- **q26** one test per `switch` case plus the divide-by-zero guard; a throw-path needs `expect(() => …).toThrow(…)`; `Not enough operands` vs `Unknown token` ordering (an unknown token is reported before operand checks); extra spaces to exercise the `filter` callback. For HTTP: the `catch` block's statements are covered by any error case.

## Q27 (10) — model answer outline
| Route | Details |
|---|---|
| `POST /events` | Header `SESSION`. Body `{ "title": "Hack Night", "date": "2027-05-20", "capacity": 40 }`. **200** `{ "eventId": 8 }`. **400** `INVALID_TITLE` (empty or > 80 chars), `INVALID_DATE`, `INVALID_CAPACITY` (< 1 or not an integer). **401** `UNAUTHORISED`. |
| `GET /events` | Header `SESSION`. Query `page=1&pageSize=10&upcoming=true`. **200** `{ "events": [...], "page": 1, "pageSize": 10, "totalEvents": 42, "totalPages": 5 }`. **400** `INVALID_PAGE`, `INVALID_PAGE_SIZE` (e.g. < 1 or > 100), `INVALID_UPCOMING`. **401** `UNAUTHORISED`. |
| `POST /events/{eventId}/rsvp` | Header `SESSION`. **200** `{ "status": "confirmed" }` or `{ "status": "waitlisted" }`. **400** `INVALID_EVENT_ID`, `ALREADY_RSVPED`. **401** `UNAUTHORISED`. |
| `PATCH /events/{eventId}` (or `PUT`) | Header `SESSION`. Body with any of `{ "title", "date", "capacity" }`. **200** `{}`. **400** `INVALID_EVENT_ID`, `INVALID_TITLE`, `INVALID_DATE`, `INVALID_CAPACITY` (also: below current confirmed attendees). **401** `UNAUTHORISED`. **403** `FORBIDDEN` (not the organiser). |

Justification: **PATCH** fits because the organiser may send only the fields that change (a strict **PUT** replaces the whole resource, so omitted fields would be wiped). Choosing PUT is also acceptable if the design requires sending all three fields and says so.

Marking: methods sensible (POST create/RSVP, GET with query params for the paginated list, PATCH/PUT update) 2; parameters + example JSON incl. pagination metadata 3; success responses 2 (incl. confirmed vs waitlisted); errors with status + code + condition, 401 vs 403 vs 400 distinguished 3 (the PUT/PATCH justification is worth 1 of the method marks).
