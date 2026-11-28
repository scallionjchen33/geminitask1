# Practice Exam 6 — Solutions & Marking Guide

Code solutions are in `q21` … `q26` (complete files, all passing the provided tests; q26 reaches 100% statement/branch/function/line coverage).

## MCQ
| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
|---|---|---|---|---|---|---|---|---|----|----|----|----|----|----|
| D | C | A | C | B | D | C | A | B | C | A | D | A B C E | A B D E | A B C E |

Reasons: **2** Create–POST, Read–GET, Update–PUT, Delete–DELETE. **4** it compiles and runs, but the algorithm is wrong → logic error (the hardest to detect). **7** `image:` environment, `stages:` order, `job-name:` name, `script:` commands. **10** 5xx = system broken (e.g. 500, 503). **13** unit tests verify, they don't elicit. **14** C is false: functions are first-class, so declarations can be passed too. **15** D is false: hashing is one-way.

## Q16 (4)
**a) (2, 1 each)** Waterfall: stable, well-understood requirements with heavy documentation/compliance needs (e.g. medical-device firmware). Agile: requirements will change and early customer feedback matters (e.g. a startup app in an emerging market).
**b) (2)** *As a tutor, I want to mark which students attended my class so that attendance records are accurate.* (1) Acceptance criteria (any two, scenario-shaped, testable): *Given* I am the tutor of a class, *when* I mark a student present, *then* they show as present and the attendance count updates. *Given* I am not the tutor of that class, *when* I try to mark attendance, *then* the system refuses (1 for two good criteria).

## Q17 (4)
**a) (2)** **YAGNI** — `history`, `plugins` and `exportHistoryToXml` were never required; they are speculative features that add code to maintain. **KISS** — a stateful class with plugin support for a one-line calculation is far more complex than needed. (Also acceptable: over-design.)
**b) (2)**
```js
function average(nums) {
  return nums.reduce((sum, n) => sum + n, 0) / nums.length;
}
```
(An empty array gives `NaN` — fine since the requirement doesn't define it, but good answers may note it is undefined behaviour.)

## Q18 (4)
**a) (2)** Static verification checks properties of the code *without running it* ("compile-time"), e.g. TypeScript type checking or ESLint (1). Dynamic verification executes the system with test data and observes behaviour ("run-time"), e.g. Vitest unit tests (1).
**b) (2)** (i) `return "pi r squared"` — **return type error**: a string returned where a `number` is declared; fix: `return Math.PI * radius * radius;`. (ii) `area("5")` — **argument error**: a string passed to a `number` parameter; fix: `area(5)`. (iii) `const result: string = area(…)` — **type error**: assigning a `number` to a `string`; fix: `const result: number`. Full marks for finding and categorising any two with fixes.

## Q19 (4)
**a) (2)** **Dev**: released often, lets developers see their changes running. **Test/staging**: as close to production as possible (ideally identical), used for final checks before release. **Production**: the live system customers use — released as quickly as possible but the most stable. (Two of three correct for 1; all three for 2.)
**b) (2)** `4xx` = the user/client did something wrong (e.g. 404 not found, 400 bad request); `5xx` = the system is broken (e.g. 500 server crash, 503 service unavailable) (1). Usually not watched actively — monitored with **alerts and triggers** on thresholds (1).

## Q20 (5)
**a) (2)** Decisions: `while`, `if >= 85`, `else if >= 50`, `if passed === 0`, ternary `passed > 10` = 5 → **V(G) = 6**.
**b) (3)**
```js
function pointsFor(score) {          // complexity 3
  if (score >= 85) { return 2; }
  if (score >= 50) { return 1; }
  return 0;
}

function labelFor(passed) {          // complexity 3
  if (passed === 0) { return "none"; }
  return passed > 10 ? "many" : "some";
}

function classify(scores) {          // complexity 1
  const passed = scores.reduce((sum, s) => sum + pointsFor(s), 0);
  return labelFor(passed);
}
```
Drawback: the total complexity hasn't gone away, it's spread across functions; and keeping the score low encourages splitting functions even when it doesn't make the code easier to understand (also: non-branching statements are treated as having no complexity).

## Q21–Q26 — common mistakes
- **q21** `removeVowels`: forgetting capital vowels; `wordLengths`: counting empty strings from extra spaces (`''.length` is 0 and sneaks in); `countGrades`: only creating keys as grades appear (the object must *always* have 5 keys); `cheapestByCategory`: using `<=` (loses "first on a tie"), or starting the "best" price at `0`.
- **q22** `var` → `let`; unused `MAX_OPTIONS`; double quotes; missing semicolon; swapped param types (`question: string[]`, `options: string`); wrong return types (`number`, `string[]`); `votes` should be `Record<string, number>`.
- **q23** treating the discount order wrongly (surcharge must not be discounted); `age < 25` vs `<= 25`; `days` not being an integer; wrong check order.
- **q24** forgetting scholarships don't halve the late fee; using fixed keys for `totalFeesByCourse` (keys are course codes); counting withdrawn/waitlisted.
- **q25** `ALREADY_PARKED` must look across *all* lots; a failed exit (`INVALID_HOURS`) must not consume the ticket; `minFree`/`maxRate` arrive as strings (convert with `Number`, and keep `undefined` as `undefined`); `LOT_IN_USE` check comes after the id check.
- **q26** each short-circuit operand needs its own test: `username !== '' && includes(...)` (empty username, username absent, username present), `length >= 14 && hasSymbol` (long+symbol, long+no symbol, short), `length >= 12 || hasSymbol` (short+symbol, long-no-symbol, neither), and every `issues.push`.

## Q27 (10) — model answer outline
| Route | Details |
|---|---|
| `GET /doctors/{doctorId}/slots` | Header `SESSION`. Query `date=2027-03-04`. **200** `{ "slots": [{ "slotId": 42, "start": "2027-03-04T09:15" }] }` (free slots only; empty array if none). **400** `INVALID_DOCTOR_ID`, `INVALID_DATE` (not a valid YYYY-MM-DD). **401** `UNAUTHORISED`. |
| `POST /appointments` | Header `SESSION`. Body `{ "doctorId": 3, "slotId": 42 }`. **200** `{ "appointmentId": 7 }`. **400** `INVALID_DOCTOR_ID`, `INVALID_SLOT_ID`, `SLOT_TAKEN`, `SLOT_IN_PAST`. **401** `UNAUTHORISED`. |
| `PUT /appointments/{appointmentId}` | Header `SESSION`. Body `{ "slotId": 43 }`. **200** `{}`. **400** `INVALID_APPOINTMENT_ID`, `INVALID_SLOT_ID`, `SLOT_TAKEN`, `SLOT_IN_PAST`. **401** `UNAUTHORISED`. **403** `FORBIDDEN` (someone else's appointment and not a receptionist). |
| `DELETE /appointments/{appointmentId}` | Header `SESSION`. **200** `{}`. **400** `INVALID_APPOINTMENT_ID`. **401** `UNAUTHORISED`. **403** `FORBIDDEN`. |

Marking: methods sensible (GET with query for reads, POST create, PUT update, DELETE remove) 2; parameters + example JSON 3; success responses 2; errors with status + code + condition, 401 vs 403 vs 400 distinguished 3.
