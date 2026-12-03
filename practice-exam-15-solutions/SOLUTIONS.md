# Practice Exam 14 — Solutions and Marking Guide

## Multiple choice

| Question | Answer |
|---|---|
| 1 | B |
| 2 | C |
| 3 | B |
| 4 | C |
| 5 | B |
| 6 | C |
| 7 | B |
| 8 | A, B, D |
| 9 | A, C |
| 10 | A, B, D |
| 11 | A, C, D |
| 12 | A, C |
| 13 | A, C, D |
| 14 | A, B, C |
| 15 | A, B |

## Short-answer marking guide

**16 (4):** Sprints are a planning cadence, not proof of Agile values in practice (1). Agile needs frequent delivery, collaboration, feedback, and adaptation (1). Suitable actions include dependency planning/limiting work in progress and escalating blockers (1), and regular demos/reviews with stakeholders or psychologically safe stand-ups (1), with the relevant problem identified.

**17 (4):** “Fast” and “intuitive” are vague and not directly measurable (1); provide a measurable target, e.g. 95% of booking searches respond within two seconds at a stated load (1). Suitable elicitation/validation includes observing workflows, interviewing both groups, prototyping, requirements review, or UAT (1); explain that it yields a shared definition of confirmation and testable acceptance criteria (1).

**18 (4):** Branch coverage shows each branch outcome executed at least once (1), not that assertions are correct, all inputs/requirements are covered, or integrations work (1). Recommend an integration test across the services (1) because isolated unit tests replace or omit the real interaction and may not expose contract/serialization issues (1).

**19 (4):** Cyclomatic complexity estimates the number of linearly independent control-flow paths (1); it does not measure all readability/maintainability, and mechanically lowering it may obscure design (1). Recommend simplifying the decision structure or extracting cohesive responsibilities only where it improves clarity (1), preserving behavior with regression tests and applying SRP/high cohesion/KISS (1).

**20 (4):** The expired token fails authentication; the valid token proves identity but the other-member cancellation fails authorization (2). Expired token: `401`; authenticated user without permission: `403` (2).

## Question 25 — API design model answer

| Capability | Method and path | Example details |
|---|---|---|
| Browse sessions | `GET /sessions?topic=databases&date=2027-04-12` | `200 { "sessions": [{ "sessionId": 8, "topic": "databases", "startsAt": "...", "capacity": 10, "spotsLeft": 2 }] }` |
| Create a session | `POST /sessions` | Coordinator token in `Authorization`; body `{ "topic": "databases", "startsAt": "2027-04-12T10:00:00Z", "capacity": 10 }`; `201 { "sessionId": 8 }` |
| Join a session | `POST /sessions/{sessionId}/bookings` | Member token; body may be empty; `201 { "bookingId": 31 }` |
| Cancel a booking | `DELETE /bookings/{bookingId}` | Member may cancel their own; coordinator may cancel any; `200 {}` |
| List my bookings | `GET /members/me/bookings?upcoming=true` | `200 { "bookings": [...] }` |

Award: sensible methods/paths (3); correct placement of IDs, filters, auth header, and example bodies (3); coherent success response shapes (2); distinct errors (3): `401` missing/invalid authentication, `403` insufficient permission, `404` missing session/booking, `409` full or already-booked state, `400` malformed input; `409` is appropriate for a valid request that conflicts with current state, unlike malformed input (1).

## Code solution files

Complete reference implementations are in the sibling `q21` through `q24` directories.
