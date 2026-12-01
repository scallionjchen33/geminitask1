# Practice Exam 10 — Solutions & Marking Guide

Code solutions are in `q21` … `q26` (complete files, all passing the provided tests; q22 also passes `tsc` and `eslint`; q26 reaches 100% statement/branch/function/line coverage).

## MCQ
| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
|---|---|---|---|---|---|---|---|---|----|----|----|----|----|----|
| C | A | C | C | D | B | A | D | B | A | C | B | A C D | A B C D | A C |

Reasons: **1** 2×3 + 5×1 = 11. **2** each `counter()` has its own `n`; `a` is called three times (3), `b` once (1). **3** `sort()` with no comparator sorts as strings: `'1' < '10' < '9'`. **4** nothing to delete = not found. **5** the navigator reviews and plans while the driver types. **6** fixed-length sprints are Scrum; Kanban is continuous flow. **7** a dictionary type. **8** tests reduce risk but can never guarantee no bugs. **9** swagger describes the API (routes, parameters, responses). **10** frequent writes cost performance; B, C and D are false. **11** statement coverage says every statement ran at least once, nothing about branches, inputs or correctness. **12** a noun-based, nested route under the user. **13** B (use `DELETE`) and E (never put passwords in a URL) are bad practice. **14** guessing isn't a technique. **15** B is false (that's `push`), D is false (commits stay until garbage-collected, and are reachable by hash/reflog), E is false (`.gitignore` only affects untracked files; use `git rm --cached`).

## Q16 (4) — Elicitation
**a) (3)** (i) **Questionnaires/surveys** — cheap to send to many people across the world. (ii) **Observation (ethnography)** — people can't articulate routine tasks, so watch them. (iii) **Prototyping** — stakeholders react to something concrete. 1 mark each (technique + reason).
**b) (1)** A measurable version, e.g. "A first-time user shall be able to complete checkout in under 3 minutes without help, and at least 90% of test users shall succeed." Needs a number or a pass/fail test.

## Q17 (4) — Many-to-many
**a) (3)** Introduce an associative entity `Enrolment`:
```mermaid
erDiagram
  STUDENT ||--o{ ENROLMENT : "has"
  COURSE ||--o{ ENROLMENT : "has"
  STUDENT { int studentId string name }
  COURSE { string code string title }
  ENROLMENT { int studentId int courseCode string semester string grade }
```
1 for the extra entity, 1 for both one-to-many relationships with correct multiplicities, 1 for attributes (grade and semester on `Enrolment`, keys).
**b) (1)** A grade belongs to the *pair* (student, course) — and a particular semester. A student has many grades (one per course) and a course has many grades (one per student), so a single field on either entity can't hold them.

## Q18 (4) — Continuous delivery
**a) (2)** **Delivery**: every change that passes the pipeline is automatically built and *ready* to release, but a human decides when to push the button (1). **Deployment**: every change that passes is released to production automatically, with no manual step (1).
**b) (2)** Problems: (1) `stage: tests` doesn't exist — the stage is called `test`; (2) `build-job` never installs dependencies (each job starts in a fresh container), so it needs `npm ci`; (3) `deploy-job` runs on every branch — restrict it to `main`. Marks: 1 for the three problems, 1 for a correct file:
```yaml
image: node:24

stages:
  - test
  - build
  - deploy

test-job:
  stage: test
  script:
    - npm ci
    - npm test

build-job:
  stage: build
  script:
    - npm ci
    - npm run build

deploy-job:
  stage: deploy
  script:
    - ./deploy.sh
  rules:
    - if: $CI_COMMIT_BRANCH == "main"
```
(`only: - main` is also accepted.)

## Q19 (4) — Code review
Any four of: **(1)** the password is written to the logs in plain text — remove it; **(2)** passwords are stored in plain text — store a salted hash; **(3)** no validation of `email`/`password` (missing, wrong type, weak password, bad format) — return a `400`; **(4)** no check for a duplicate email; **(5)** an error returned with status `200` — use `400` (or `409`); **(6)** the error shape doesn't follow `{ error, message }` with a code; **(7)** the magic number `10000` should be a named constant (and the check should happen before inserting the user); **(8)** data only lives in memory — no persistence. 1 mark each (problem + sensible fix).

## Q20 (5) — Coverage
**a) (1)** **100%** — `discount(200, true)` runs every statement.
**b) (1)** **75%** (3 of 4): `price > 100` is taken both ways, but `isMember` is never false.
**c) (1)** e.g. `discount(50, false)` (any call with `isMember` false).
**d) (2)** No. Coverage only shows which code *ran*; it says nothing about whether the results were checked or whether untested inputs behave correctly (1). Example: if the requirement was "10% off for orders of **100 or more**", the bug `price > 100` instead of `>=` would never be caught by tests that only use 200 and 50, even with 100% coverage (1).

## Q21–Q26 — common mistakes
- **q21** `isAnagram`: forgetting to remove spaces, or to lowercase, or using `.sort()` on the string instead of its characters; `countByInitial`: `name[0]` on an empty string is `undefined` (crash on `.toUpperCase()`), and not uppercasing the key; `topScorer`: starting `bestTotal` at `0` fails for negative totals, using `>=` breaks the first-wins tie rule; `rotate`: `k % 0` is `NaN` for an empty array, and not reducing `k` modulo the length.
- **q22** `var` → `const`; unused `MAX_TRACKS`; `any` → `Track[]`; `==` → `===`; `let` → `const`; missing semicolon; interface commas → semicolons; `genre?: Genre` where `Genre = 'rock' | 'pop' | 'jazz'`; `byGenre` takes a `Genre`; `longest` returns `Track | undefined`; `totalSeconds` returns `number`; `genreCounts` needs `Track[]` and `Record<string, number>`.
- **q23** `winner`: a full board with a winning line is **not** a draw (check lines first); `applyMove`: mutating the original board (copy each row — `[...board]` alone is a shallow copy), wrong error order; `playGame`: adding an `error: undefined` property (breaks `toStrictEqual`), counting the failed move in `played`, using the wrong player after a failure.
- **q24** the regex must not allow leading/trailing apostrophes (`/[a-z]+(?:'[a-z]+)*/g`); `match` returns `null` when nothing matches; `topWords`: forgetting the A–Z tie-break; `readingStats`: counting empty pieces as sentences; rounding with `toFixed` (string); `>=` instead of `>` for the longest word loses the "first wins" rule.
- **q25** `404` / `409` / `400` mapping; `Number(undefined)` is `NaN`, not `undefined` — query parameters must be converted only if present; checking `INSUFFICIENT_FUNDS` before `ACCOUNT_NOT_FOUND`; changing the sender's balance before the checks finish (the transfer must be atomic); transactions must be newest first and `total` is the count before slicing; remember `limit = 0` is invalid (so don't use `limit || 10`).
- **q26** every `case` of both `switch` statements needs a call, plus both `default` branches; the "below absolute zero" check needs a test that gets past the first `switch`; `typeof value !== 'number'` and `Number.isNaN(value)` both need a test; test values should avoid floating-point surprises (the rounding makes `300 K → 26.85 °C` safe). For HTTP: one success for each source unit and each error type.

## Q27 (10) — model answer outline
| Route | Details |
|---|---|
| `POST /posts/{postId}/comments` | Header `SESSION`. Body `{ "text": "Great post!" }`. **200** `{ "commentId": 42 }`. **400** `INVALID_TEXT` (empty or > 500 chars). **401** `UNAUTHORISED`. **404** `POST_NOT_FOUND`. |
| `GET /posts/{postId}/comments` | Header `SESSION`. Query `limit=10&after=42`. **200** `{ "comments": [{ "commentId": 43, "authorId": 7, "text": "..." }], "nextCursor": 52 }` (`nextCursor` is `null` on the last page). **400** `INVALID_LIMIT`, `INVALID_CURSOR`. **401** `UNAUTHORISED`. **404** `POST_NOT_FOUND`. |
| `PUT /posts/{postId}/likes/me` | Header `SESSION`. No body. **200** `{ "likeCount": 12 }` (same response if already liked). **401** `UNAUTHORISED`. **404** `POST_NOT_FOUND`. |
| `DELETE /posts/{postId}/likes/me` | Header `SESSION`. **200** `{ "likeCount": 11 }` (same if not liked). **401** `UNAUTHORISED`. **404** `POST_NOT_FOUND`. |
| `DELETE /comments/{commentId}` | Header `SESSION`. **200** `{}`. **401** `UNAUTHORISED`. **403** `FORBIDDEN` (neither the comment's author nor the post's author). **404** `COMMENT_NOT_FOUND`. |

(i) With page numbers, a new comment shifts every later item, so a client can see duplicates or miss comments between page requests; a cursor ("everything after comment 42") is stable. (ii) `PUT` and `DELETE` on a "my like" sub-resource are idempotent — repeating them gives the same result — which matches the requirement that liking twice is harmless (a `POST /like` would imply creating a new thing each time).

Marking: sensible methods/paths 2; parameters + example JSON incl. cursor and `nextCursor` 2; success responses 1.5; errors with status + code + condition, 401/403/404/400 distinguished 2.5; the two short justifications 2 (1 each).
