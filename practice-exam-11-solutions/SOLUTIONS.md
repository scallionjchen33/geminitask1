# Practice Exam 11 — Solutions & Marking Guide

Code solutions are in `q21` … `q26` (complete files, all passing the provided tests; q22 also passes `tsc` and `eslint`; q26 reaches 100% statement/branch/function/line coverage).

## MCQ
| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
|---|---|---|---|---|---|---|---|---|----|----|----|----|----|----|
| C | B | A | D | B | C | A | B | C | A | D | C | A B C | A B D | B C E |

Reasons: **1** split → `['a','b','c']`, reverse → `['c','b','a']`, join with `+`. **2** `x.a.b` is `null`, so `?.` short-circuits to `undefined`, and `??` supplies `'none'`. **3** `Authorization: Bearer <token>`. **4** `PATCH` = partial update (`PUT` replaces). **5** independent tests, known starting state. **6** the retrospective. **7** decisions: `if` and `for` = 2, so 3. **8** CI catches problems before merging. **9** clone copies a remote repo. **10** DRY. **11** `true` is neither a string nor a number. **12** prevents *user enumeration*. **13** functional is the *opposite* category; "temporal" doesn't exist. **14** C and E are the opposite of good unit-test properties. **15** A is false (functions are dropped), D is false (a `Map` becomes `{}`), B/C/E are true.

## Q16 (4) — INVEST
**a) (3)** Story 1: **Small** (and not Estimable) — "the whole application" is far too large for one sprint. Story 2: **Testable** (also not Estimable) — "fast" has no measure; it should say e.g. "pages load within 2 seconds". Story 3: **Independent** — it can't be delivered without Story 7 first. 1 mark each (criterion + reason).
**b) (1)** e.g. "As a user I want a new colour scheme and typography on the home page so that it looks modern" and "As a user I want the navigation menu redesigned so that I can find pages more easily".

## Q17 (4) — State machine in code
```ts
type State = 'idle' | 'hasMoney' | 'dispensing';                              // (a) 1 mark with the next line
type VendingEvent = 'insertCoin' | 'selectItem' | 'refund' | 'collect';
type Transitions = Record<State, Partial<Record<VendingEvent, State>>>;

const transitions: Transitions = {                                            // (b) 1 mark
  idle: { insertCoin: 'hasMoney' },
  hasMoney: { insertCoin: 'hasMoney', refund: 'idle', selectItem: 'dispensing' },
  dispensing: { collect: 'idle' },
};

function next(state: State, event: VendingEvent): State {                    // (c) 2 marks
  const newState = transitions[state][event];
  if (newState === undefined) {
    throw new Error(`Cannot '${event}' when '${state}'`);
  }
  return newState;
}
```
(c): 1 for looking the transition up in the table, 1 for throwing when it's missing.

## Q18 (4) — Reading swagger
**a) (1)** e.g. header `SESSION: abc123` with body `{ "room": "R1", "hours": 2 }` (a `POST /booking`).
**b) (3)** (i) `400 INVALID_HOURS` (the session is fine, the room exists, 0 is not in 1–4). (ii) `401 UNAUTHORISED` (authentication is checked first, even though the booking would also be taken). (iii) `409 ROOM_TAKEN`.

## Q19 (4) — Persistence bugs
**a) (3)** (1) `load()` throws if `data.json` doesn't exist (first run) — check `fs.existsSync` first / keep the default data. (2) A `Map` doesn't survive `JSON.stringify` (it becomes `{}`) and `JSON.parse` can't rebuild one — store users in a plain object or array instead. (3) The `DELETE` route changes data but never calls `save()` — call it before responding. (Also acceptable: `load()` replaces `data` with parsed JSON that no longer has Map methods; `nextId` handling.)
**b) (1)** Every change: nothing is lost if the server crashes. Timer: far fewer disk writes, so better performance under load. (Both halves needed.)

## Q20 (5) — Complexity
**a) (3)** (i) **Essential** — it's a business rule of the problem. (ii) **Accidental** — a by-product of how the system was built (inconsistent formats). (iii) **Accidental** — nesting is an implementation choice, not part of the rule.
**b) (1)**
```js
function canVote(age, citizen, registered) {
  return age >= 18 && citizen && registered;
}
```
(or `if (age < 18 || !citizen || !registered) { return false; } return true;`; must return a boolean in the same cases).
**c) (1)** three decisions (`if age`, `if citizen`, `if registered`) + 1 = **4**.

## Q21–Q26 — common mistakes
- **q21** `reverseWords`: `split(' ')` leaves empty strings; `invertGroups`: forgetting to create the array for a new group, or iterating values instead of keys; `findDuplicates`: returning a value each time it repeats (so 3 copies gives it twice) or in the wrong order; `mergeSorted`: forgetting to append the leftovers, `<` instead of `<=` (breaks "a first on ties"), or using `.sort()` on a concatenation (works but not what is asked, and `.sort()` defaults to string order).
- **q22** `var` → `const`; unused `PI_ROUNDING`; `==` → `===`; `any` removed; `shape` typed as the union (`Circle | Rect` with `kind: 'circle'` / `'rect'` literals) so `shape.radius` is allowed after the `kind` check; `perimeter` returns `number`, `describe` returns `string`; `scale` returns `Shape`; `largest` returns `Shape | undefined`; missing semicolon; `let` → `const`; interface members/semicolons.
- **q23** `validate`: checking dependencies before duplicates; reporting the *last* duplicate; `canStart`: forgetting to exclude tasks already done; `executionOrder`: sorting instead of picking the earliest ready task each step, forgetting to call `validate`, infinite loop instead of throwing when stuck (a self-dependency is a cycle).
- **q24** leap years (`% 100` and `% 400` rules); month lengths (30-day months 4, 6, 9, 11); `dayOfYear` must validate the day against that month's length *for that year*; the regex needs anchors `^…$`; `daysBetween` must handle negative results and years of different length; don't use `Date`.
- **q25** leaking `answer` in `getQuiz` (the single most important check); `404`/`409`/`400` mapping; `ATTEMPT_EXISTS` is per quiz and case-sensitive; checking answers length against the number of questions; leaderboard ties go to the *earlier attempt*; `Number(undefined)` is `NaN` so only convert `limit` when it was given; copying the question arrays so later changes to the caller's data don't affect the quiz.
- **q26** `encode` needs a test for the run loop continuing (`'aab'`) and a run reaching the end (`'aaa'`); both `typeof` checks, both regex failures, the `Count cannot be zero` branch (`'a0'` passes the regex), multi-digit counts and the empty string (zero loop iterations). For HTTP: success and a failure for each of the two routes, plus the zero-count error to cover the throw inside the loop.

## Q27 (10) — model answer outline
| Route | Details |
|---|---|
| `POST /lists` | Header `SESSION`. Body `{ "name": "Groceries" }`. **200** `{ "listId": 3 }`. **400** `INVALID_NAME` (empty or > 50 chars). **401** `UNAUTHORISED`. |
| `PUT /lists/{listId}/members/{userId}` | Header `SESSION` (owner). Body `{ "role": "editor" }` (`editor` or `viewer`). **200** `{}` (also when changing a role). **400** `INVALID_ROLE`, `INVALID_USER` (e.g. sharing with yourself, or the user doesn't exist). **401** `UNAUTHORISED`. **403** `FORBIDDEN` (caller is a member but not the owner). **404** `LIST_NOT_FOUND`. |
| `POST /lists/{listId}/items` | Header `SESSION`. Body `{ "text": "Milk" }`. **200** `{ "itemId": 12 }`. **400** `INVALID_TEXT` (empty or > 200 chars). **401** `UNAUTHORISED`. **403** `FORBIDDEN` (a viewer). **404** `LIST_NOT_FOUND`. |
| `PUT /lists/{listId}/items/{itemId}/done` (or `PATCH` on the item) | Header `SESSION`. Body `{ "done": true }`. **200** `{}`. **400** `INVALID_DONE` (not a boolean). **401** `UNAUTHORISED`. **403** `FORBIDDEN` (a viewer). **404** `LIST_NOT_FOUND`, `ITEM_NOT_FOUND`. |
| `GET /lists/{listId}` | Header `SESSION`. **200** `{ "listId": 3, "name": "Groceries", "role": "viewer", "items": [{ "itemId": 12, "text": "Milk", "done": false }] }`. **401** `UNAUTHORISED`. **404** `LIST_NOT_FOUND` (also for non-members). |

(i) **404** is the better answer: a `403` would confirm to a stranger that the list exists (an information leak), so non-members get the same `404` as for a list that doesn't exist. `403` is still right for members whose role is too low (a viewer adding an item). A well-argued `403` is also accepted. (ii) `PUT`/`PATCH`: it sets a value on an existing item, and repeating the same request gives the same result (idempotent); `POST` would suggest creating something new.

Marking: sensible methods/paths 2; parameters + example JSON 2; success responses 1; errors with status + code + condition, 401/403/404/400 distinguished 3; the two short answers 2 (1 each).
