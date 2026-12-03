# Practice Exam 14 - Solutions and Marking Guide

## Q1-15 Multiple choice

| Q | Ans | Why |
| --- | --- | --- |
| 1 | B | WIP limits are core to Kanban; sprints, Scrum Master and sprint backlog are Scrum. |
| 2 | C | Spread copies only the top level: `b.x = 10` doesn't affect `a`, but `nested` is the same shared object, so `a.nested.y` is 20. Output `1 20`. |
| 3 | A | Watching users in their normal environment is observation/ethnography. |
| 4 | D | `git stash` shelves uncommitted changes so you can switch branches and restore them later. |
| 5 | C | Decisions: `for`, `if (s >= 50)`, `if (s >= 85)`, `else if (s < 0)` = 4, so complexity = 4 + 1 = 5. |
| 6 | B | Express does nothing automatically: without `next()` or a response the request hangs. |
| 7 | D | Sequential tokens are guessable, so an attacker could hijack other sessions. |
| 8 | A | Building speculative features "just in case" is exactly YAGNI. |
| 9 | C | A test double isolates the unit and avoids slow, non-deterministic real services. |
| 10 | D | Has role, goal and benefit ("As a..., I want..., so that..."). |
| 11 | B | Deployment is fully automatic to production; delivery keeps it release-ready with a manual release decision. |
| 12 | A | Under `strictNullChecks`, `s` may be `undefined`, so `.length` is unsafe until narrowed. |
| 13 | A B | C is false (coverage doesn't prove correctness); D is false (coverage is measured by running the tests). |
| 14 | A B E | C and D describe low coupling / high cohesion. |
| 15 | A C | B (force-push to main) and D (long-lived branches) are bad practice. |

## Q16-20 Marking guide (theory)

**Q16 (4)** (a) 1 mark each for two correct differences (sprints/events vs continuous flow; prescribed roles vs none; WIP limits vs sprint scope; change mid-sprint). (b) 1 mark for defining a WIP limit, 1 mark for a valid benefit (less multitasking, shows bottlenecks, faster flow).

**Q17 (4)** (a) 1 mark per technique correctly described. (b) 1 mark per valid, technique-specific limitation. Generic answers ("takes time") only earn the mark once.

**Q18 (4)** (a) 1 mark each for correct definitions (coupling = dependence between modules; cohesion = how related things inside one module are). (b) 1 mark for low coupling / high cohesion, 1 mark for a reason linked to changeability or testability. Swapping high/low scores 0 for (b).

**Q19 (4)** (a) 1 mark for "data is lost"; 1 mark for explaining it is held in volatile memory of the stopped process. (b) 1 mark for a valid advantage of files (simple, no setup); 1 mark for a valid advantage of a database (concurrency, querying, scale, transactions).

**Q20 (5)** (a) 1 mark: no memory of earlier requests/each request self-contained; 1 mark: token sent with each request and looked up. (b) 1 mark for both correct (path = identifies a resource, query = optional filter/modifier). (c) 1 mark: describes/documents an API; 1 mark: a benefit.

## Q21-26 Common mistakes

**Q21** `initials`: splitting on a single space and not filtering out empty strings (crashes on `w[0]` of `''`). `countByLength`: forgetting to start the count at 0 (`undefined + 1` is `NaN`). `cheapestInStock`: using `<=` (picks the last of a tie), not skipping zero stock, returning the item instead of its name, or returning `undefined` rather than `null`. `chunk`: infinite loop when size < 1, or forgetting the short last chunk.

**Q22** Types (5): `Track.album` must be optional (`album?: string`); `totalSeconds(tracks: Track[])`; `formatDuration(seconds: number): string`; `longestTrack` returns `Track | undefined`; `titlesByGenre` should take `genre: Genre`; `addTrack` returns `Track[]` (not `number`). Lint (5): double quotes -> single; missing semicolons; commas in interface -> semicolons; `var` -> `const`/`let`; `==` -> `===`; `let` never reassigned -> `const`; unused `max_tracks` (also camelcase) removed; template literal without interpolation -> normal string. Silencing with `// @ts-ignore`, `as any` or eslint-disable gets no marks.

**Q23** `isValidIsbn10`: allowing `X` anywhere, not stripping hyphens, wrong weights (must be 10 down to 1). `parseLoan`: checking validity in the wrong order; forgetting to trim; accepting `2025-3-1`; ignoring leap years (and the century rule: 1900 is not leap, 2000 is); returning the ISBN with hyphens. `parseLoans`: line numbers counted after removing blank lines (must count original lines); duplicate check against the raw text rather than the cleaned ISBN (`0-306-40615-2` duplicates `0306406152`); losing the order of errors.

**Q24** `mergeIntervals`: sorting the input in place (mutates), using `<` so touching intervals don't merge, forgetting `Math.max` for contained intervals. `freeSlots`: not clipping to opening hours, emitting zero-length slots, not handling bookings fully before opening or after closing. `canBook`: using `<=` / `>=` incorrectly so touching bookings are rejected.

**Q25** Part A: not validating `limit` upper bound / non-integers; sorting case-sensitively (`'The Hobbit' < 'dune'` in ASCII); `pages` of 0 for no results; mutating the `books` array when sorting instead of copying. Checking errors in the wrong order (memberId 400 before 404). Part B: forgetting the error handler needs **four** parameters for Express to treat it as one; passing `req.query.page` (a string) straight to the library; `page` default 1 and `limit` default 10; not returning 500 for non-`ApiError` errors; handler registered *before* the routes.

**Q26** Part A: the missed branches are usually: `minutes < 0` vs non-integer (two tests), the `> 1440` throw, each vehicle, the invalid-vehicle throw, `minutes <= 15`, permit with car/motorbike vs permit with truck vs no permit. Two calls in one test is not allowed. Part B: needs a request for each of the three type-check failures, a success, and a library error (e.g. `vehicle: 'bus'`); forgetting to stop the server with Ctrl+C means no coverage report is written.

## Q27 Model answer

| # | Method + route | Input | Success | Errors |
| --- | --- | --- | --- | --- |
| 1 | `GET /stations` | header `token`; optional query `suburb` | `200 { stations: [{ stationId, name, suburb, available }] }` | 401 |
| 2 | `POST /rentals` | header `token`; body `{ stationId }` | `200 { rentalId }` | 400, 401, 404 station, 409 already has a bike, 409 none available |
| 3 | `POST /rentals/{rentalId}/return` | header `token`; path `rentalId`; body `{ stationId }` | `200 { minutes, fee }` | 400, 401, 403 not their rental, 404, 409 already returned / no free dock |
| 4 | `GET /rentals` | header `token` | `200 { rentals: [...] }` newest first | 401 |
| 5 | `POST /stations` | header `token`; body `{ name, suburb, docks }` | `200 { stationId }` | 400, 401, 403 not staff |

**Marking (10).**
Part A (6): 1 mark per route for a sensible method/path, correct inputs (token in a header, filter as a **query** param, identifiers in the path or body) and a sensible success body; 1 mark for consistent, appropriate error codes (401 vs 403, 404 for missing things, 409 for state conflicts, 400 for bad input). Alternative designs (e.g. `POST /stations/{id}/rentals`, `PUT /rentals/{id}`) are accepted if consistent. Deduct for: GET routes with a body; tokens in the URL; verbs in paths (`/rentStation`); `POST` for the read-only routes; using 200 for errors.

Part B (4): (i) 1 mark for `409`; 1 mark for the reason (well-formed and authorised, but conflicts with current state). (ii) 1 mark for explaining the token is mapped to a user whose role is stored on the server; 1 mark for why client-side hiding is not security (requests can be sent directly/tampered with).
