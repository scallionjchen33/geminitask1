# Practice Exam 5 — Solutions & Marking Guide

Code solutions are in `q21` … `q26` (complete files, all passing the provided tests; q26 reaches 100% statement/branch/function/line coverage).

## MCQ
| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
|---|---|---|---|---|---|---|---|---|----|----|----|----|----|----|
| B | C | D | A | C | C | A | B | A | D | D | C | A B C | A B C E | A C E |

Reasons: **5** `while` + `if` = 2 decisions, +1 = 3. **6** 403 means the server knows who you are (authenticated) but you lack permission (authorisation). **11** the spec doesn't define behaviour outside the contract, so it's undefined behaviour. **13** D is backwards (5xx = server error) and E is false (e.g. `Authorization: Bearer …`). **14** code review does not replace tests. **15** B and D are non-functional (performance / availability).

## Q16 (4)
**a) (2)** Elicitation → Analysis → Specification → Validation (1). Any elicitation technique: stakeholder interviews, focus groups, market research, asking "what if / what is" questions, workshops (1).
**b) (2)** (i) Functional — it's a specific capability the system provides. (ii) Non-functional — it constrains *how well* the system performs (a performance/scalability constraint). 1 mark each with justification.

## Q17 (4)
**a) (3)** All four states (1), all six transitions (1), each labelled with its event (1):
```
[Available] --borrow--> [OnLoan]
[OnLoan]    --return--> [Available]
[OnLoan]    --due date passes--> [Overdue]
[Overdue]   --return--> [Available]
[Overdue]   --60 days pass--> [Lost]
[Lost]      --found--> [Available]
```
(A start marker pointing at Available is a nice extra, not required.)
```mermaid
stateDiagram-v2
  [*] --> Available
  Available --> OnLoan: borrow
  OnLoan --> Available: return
  OnLoan --> Overdue: due date passes
  Overdue --> Available: return
  Overdue --> Lost: 60 days pass
  Lost --> Available: found
```
**b) (1)** Behavioural (it shows how the system changes over time via events and transitions). Other behavioural models: use case diagrams / user flows.

## Q18 (4)
**a) (2)**
```js
const DISCOUNT_MULTIPLIERS = { student: 0.85, staff: 0.7 };

function priceAfterDiscount(unitPrice, quantity, customerType) {
  const subtotal = unitPrice * quantity;
  return subtotal * (DISCOUNT_MULTIPLIERS[customerType] ?? 1);
}
```
Refactorings: improve variable/function names (a, b, c → unitPrice, quantity, customerType); replace magic numbers with a named constant/lookup; remove duplicated `a * b`; simplify conditional logic. 1 mark for a behaviour-preserving result, 1 mark for naming the refactorings.
**b) (2)** Refactoring must not change external behaviour; tests are how you *know* that (1). Without a strong suite, blind refactoring may introduce more bugs than the cost of harder-to-maintain code, and regressions go unnoticed (1).

## Q19 (4)
**a) (2)** On server start, read the JSON file and parse it into the global data variable (1). Save by `JSON.stringify`-ing the global variable and writing it to the file, either at the end of every route call or on a timer (1).
**b) (2)** Save-every-call: pro — little or no data lost on a crash, simple; con — slower (disk write on every request) and wasteful for read-only calls. Timer: pro — fewer writes, better performance; con — anything changed since the last save is lost if the server crashes. Any two valid trade-offs.

## Q20 (5)
**a) (2)** Decisions: `sales > 100000`, `sales > 50000`, `years >= 5`, `isManager` = 4 → **V(G) = 5**.
**b) (3)** e.g. (1) `bonus(120000, 6, true)` — first `if` true, `years` true, `isManager` true. (2) `bonus(60000, 1, false)` — first false, `else if` true, `years` false, `isManager` false. (3) `bonus(10000, 1, false)` — first false, `else if` false. Every decision has both outcomes. At least **3** are needed because the `if / else if` chain has three distinct outcomes (first true / first false & second true / both false) and one call can only follow one of them.

## Q21–Q26 — common mistakes
- **q21** `acronym`: `split(' ')` produces empty strings for repeated or blank spaces — filter them out (and `str[0]` on `''` is `undefined`, so prefer `charAt(0)`); `countByLength`: forgetting `?? 0`; `minMax`: starting from `0` (breaks all-negative arrays) instead of `nums[0]`; `totalByCategory`: forgetting to create the key first (use `?? 0`).
- **q22** `var` → `let`; unused `OVERDRAFT_LIMIT`; double quotes; missing semicolon; `type: number` → a union `'savings' | 'cheque'`; return types; `accountId`/`amount` should be `number`.
- **q23** counting words by `split(' ').length` (extra spaces!); letting a failed validation use up time; rejecting a talk "forever" once the schedule gets tight instead of trying the next one; wrong check order.
- **q24** forgetting the rain multiplier doesn't apply to tip/car bonus; including cancelled/pending; using fixed keys for `earningsByDriver` (keys are driver names — use the grouping/counting pattern).
- **q25** `GET /playlist/list` must be defined **before** `GET /playlist/:playlistId`; the `userid` header is lower-case in Express; the query param is called `public`; mapping three different statuses (401/403/400); private-playlist check for anonymous users.
- **q26** each short-circuit operand needs its own test: `!Number.isInteger(x) || x < 0` (1.5 and -1), `daysLate === 0 || hasWaiver` (0 and waiver), three item types, premium vs standard, cap for laptop and non-laptop.

## Q27 (10) — model answer outline
| Route | Details |
|---|---|
| `POST /posts` | Header `SESSION`. Body `{ "title", "body", "isPrivate": false, "anonymous": true }`. **200** `{ "postId": 12 }`. **400** `INVALID_TITLE` (empty or > 100 chars), `INVALID_BODY`. **401** `UNAUTHORISED`. |
| `GET /posts` | Header `SESSION`. Query `unresolved=true` (optional). **200** `{ "posts": [{ "postId", "title", "author", "isPrivate", "resolved" }] }` — `author` is `null`/hidden for anonymous posts when the requester is a student; always real for staff. **400** `INVALID_UNRESOLVED`. **401** `UNAUTHORISED`. |
| `PUT /posts/{postId}/resolve` | Header `SESSION`. **200** `{}`. **400** `INVALID_POST_ID`, `ALREADY_RESOLVED` (optional). **401** `UNAUTHORISED`. **403** `FORBIDDEN` (not staff). |
| `DELETE /posts/{postId}` | Header `SESSION`. **200** `{}`. **400** `INVALID_POST_ID`. **401** `UNAUTHORISED`. **403** `FORBIDDEN` (neither the author nor staff). |

Marking: methods sensible (POST create, GET list with query filter, PUT update, DELETE remove) 2; parameters + example JSON 3; success responses 2 (incl. the anonymous/staff visibility rule); errors with status + code + condition, 401 vs 403 vs 400 distinguished 3.
