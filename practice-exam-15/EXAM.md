# COMP1531 - Practice Exam 14

**Time allowed:** 3 hours (+ 10 min reading) | **Total:** 110 marks

| Section | Questions | Marks |
|---|---:|---:|
| Multiple choice | 1-15 | 30 |
| Short answer (theory) | 16-20 | 20 |
| Coding | 21-24 | 48 |
| API design | 25 | 12 |

Questions 1-20 emphasize software-engineering theory and scenario analysis. Code questions are in a separate section.

## Section A: Multiple Choice (30 marks)

Questions 1-7 are single-select; choose one answer. Questions 8-15 are multi-select; choose all correct answers. Each question is worth 2 marks. Record answers in `mcq.md`.

### Single-select

**1.** A regulator introduces new data-retention requirements after a project has completed its detailed design. The original plan assumed requirements would remain stable, and the team expects substantial redesign. Which conclusion best explains the difficulty?

- A) Waterfall is unsuitable whenever a project has regulatory requirements.
- B) A sequential process makes late requirement changes expensive because earlier phases and decisions may need to be revisited.
- C) Agile guarantees that regulatory requirements will not change after implementation.
- D) Continuous integration automatically resolves conflicts between requirements and design.

**2.** A service must let a member reserve an available appointment. It must also remain available 99.9% of each month. Which classification is most accurate?

- A) Both statements are functional requirements because they describe the service.
- B) Reserving an appointment is non-functional; availability is functional.
- C) Reserving an appointment is functional; the availability target is non-functional.
- D) Both statements are non-functional because they can be tested.

**3.** During a demonstration, representative users say that a feature meets its written specification but does not solve their actual problem. Which activity has most directly uncovered the issue?

- A) Verification: checking whether the system conforms to its specification.
- B) Validation: checking whether the system meets users' intended needs.
- C) Static verification: checking whether the code conforms to its types.
- D) Integration testing: checking whether modules exchange data correctly.

**4.** A team uses static checks and automated tests, but a defect still occurs only when two services interact under realistic use. Which statement best describes the limitation involved?

- A) Static verification should detect every defect, so the checks must be removed.
- B) Dynamic verification cannot reveal defects that occur in production-like scenarios.
- C) Static checks can find some issues without execution, but they cannot establish all runtime behaviour; suitable dynamic tests are also needed.
- D) Code review is dynamic verification because a reviewer mentally executes the program.

**5.** A booking moves from `Requested` to `Confirmed` only after a payment event arrives and a capacity rule is satisfied. In a state machine, what best describes the payment event and capacity rule?

- A) They are both states.
- B) The payment is an event that can trigger a transition; the capacity rule is a guard condition on that transition.
- C) The payment is a guard condition; the capacity rule is a state.
- D) They are both transitions.

**6.** A team claims it is “doing Agile” because it runs fixed-length sprints and holds sprint reviews, but it does not seek feedback or adapt its plans when users' needs change. Which assessment is strongest?

- A) Sprints alone demonstrate the Agile values; feedback is optional.
- B) Scrum ceremonies are a substitute for collaboration and adaptation.
- C) Agile is a set of values and principles; using Scrum-like events does not by itself ensure the team works in an Agile way.
- D) Agile requires requirements to be fixed before the first sprint.

**7.** A team automatically builds and tests every change, keeps each passing change ready for release, and requires a person to approve production releases. Which practice does this most closely describe?

- A) Continuous integration only; there is no automated release process.
- B) Continuous delivery; production release is still subject to a human decision.
- C) Continuous deployment; every passing change reaches production automatically.
- D) Waterfall; production changes are released only at the end of a project.

### Multi-select

**8.** A team finds the same eligibility rule in several parts of a system, while one module handles user permissions, date formatting, and report delivery. Which statements are sound design observations? *(Select all that apply.)*

- A) Duplicating the eligibility rule risks inconsistent updates and conflicts with DRY.
- B) Combining unrelated responsibilities may indicate poor cohesion and a violation of the Single Responsibility Principle.
- C) The team should add an abstraction for every repeated line, even if it makes the design harder to understand.
- D) Separating unrelated responsibilities can make changes more local and reduce accidental coupling.

**9.** Which statements about password storage are correct? *(Select all that apply.)*

- A) A password hash is intended to be one-way; the server verifies a login by comparing a hash derived from the submitted password.
- B) Encryption is preferable to hashing because the server should decrypt a stored password at login.
- C) A unique salt means two accounts with the same password can have different stored hashes and makes precomputed rainbow tables less useful.
- D) Hashing guarantees that weak or commonly guessed passwords cannot be recovered by an attacker.

**10.** Which statements correctly describe authentication and authorization in a web service? *(Select all that apply.)*

- A) Authentication establishes who is making a request.
- B) Authorization determines what an authenticated user is permitted to do.
- C) A user-supplied role in a request should be trusted once the user has logged in.
- D) A valid identity token does not, by itself, prove that the user is allowed to perform every action.

**11.** A team is deciding how to distribute automated tests. Which statements align with the testing pyramid and the limits of coverage metrics? *(Select all that apply.)*

- A) The suite should generally contain many fast, focused unit tests, fewer integration tests, and relatively few end-to-end tests.
- B) End-to-end tests are usually the fastest and easiest tests to diagnose, so they should make up most of the suite.
- C) Branch coverage can show whether each branch outcome ran, but it does not prove that the assertions are meaningful or that all requirements are correct.
- D) Integration tests can expose defects in interactions that isolated unit tests do not exercise.

**12.** Which properties are associated with stateless request handling in a REST-style service? *(Select all that apply.)*

- A) Each request carries the information needed to process it rather than relying on hidden conversational state in one server process.
- B) A server must store every user's full interaction history in local memory to process each request.
- C) Requests can often be handled by different service instances, making horizontal scaling simpler.
- D) Statelessness means a service cannot store persistent data such as user accounts or bookings.

**13.** A project has conflicting stakeholder requests and a risk that a proposed feature is unnecessary. Which actions are appropriate in requirements engineering and maintainable design? *(Select all that apply.)*

- A) Elicit information from relevant stakeholders and analyze dependencies, conflicts, and priorities.
- B) Treat initial stakeholder comments as final requirements and skip validation.
- C) Validate the requirements with stakeholders to check that they describe the intended system.
- D) Apply YAGNI by avoiding speculative functionality until there is evidence it is needed.

**14.** Which statements distinguish continuous integration, continuous delivery, and continuous deployment accurately? *(Select all that apply.)*

- A) Continuous integration focuses on frequently integrating changes and automatically building/testing them.
- B) Continuous delivery aims to keep changes releasable, while a production release may still require approval.
- C) Continuous deployment normally sends every change that passes the pipeline to production without a separate manual release decision.
- D) Continuous integration means every passing change is automatically deployed to production.

**15.** Which statements about software complexity are correct? *(Select all that apply.)*

- A) Essential complexity comes from the problem itself; good design can manage it but cannot make the underlying requirements disappear.
- B) Accidental complexity is introduced by the solution or tools and may often be reduced by better engineering choices.
- C) Cyclomatic complexity measures every aspect of a function's readability and maintainability.
- D) A lower cyclomatic complexity is always evidence that a design is easier to understand.

## Section B: Short Answer — Theory (20 marks)

No code is required. Each question is worth 4 marks. Write responses in `q16.md` through `q20.md`.

### 16. Agile and team process (4 marks)

A team uses two-week sprints but regularly discovers that work is blocked by other tasks, stakeholders only see the product at the end of each term, and team members avoid raising risks during stand-ups.

a) Explain why using sprints alone does not ensure the team is working effectively in an Agile way. (2 marks)  
b) Recommend two specific process changes and explain which problem each addresses. (2 marks)

### 17. Requirements engineering (4 marks)

A client asks for a “fast and intuitive” appointment booking system. During analysis, the team discovers that clinic staff and patients disagree about when a booking should be considered confirmed.

a) Explain why “fast and intuitive” is not yet a sufficient requirement and rewrite one part as a measurable non-functional requirement. (2 marks)  
b) Identify a suitable elicitation or validation activity for resolving the disagreement, and describe what evidence or decision it should produce. (2 marks)

### 18. Verification and testing strategy (4 marks)

A team reports 100% branch coverage on its unit tests, but production users still encounter failures when two services exchange booking information.

a) State what the branch coverage result does establish and one important thing it does not establish. (2 marks)  
b) Recommend a test that is likely to expose the interaction failure and justify why unit tests alone may miss it. (2 marks)

### 19. Maintainability and complexity (4 marks)

A function has high cyclomatic complexity. A developer proposes splitting each branch into its own tiny function, even though several of those functions would only be called once and the resulting flow would be difficult to follow.

a) Explain what cyclomatic complexity measures and one limitation of using it as a design target. (2 marks)  
b) Recommend a more balanced way to improve maintainability, referring to at least one design principle or technique from the course. (2 marks)

### 20. Security and HTTP (4 marks)

A user has a valid login token but tries to cancel another member's appointment. Separately, another request contains a token that has expired.

a) Distinguish authentication from authorization in these cases. (2 marks)  
b) Give the appropriate status code for each request and explain the distinction. (2 marks)

## Section C: Coding (48 marks)

Complete the starter files in `q21` through `q24`. Do not change function names or parameter lists. Run each question's tests with `node --test qN/*.test.js`.

### 21. Text and array utilities (12 marks)

Implement the functions in `q21/assorted.js`.

| Function | Requirement | Marks |
|---|---|---:|
| `initials(name)` | Return the uppercase first letter of each non-empty word, joined by single periods with no trailing period; ignore leading/trailing and repeated spaces. Empty input returns `''`. | 3 |
| `wordFrequency(text)` | Count case-insensitive words separated by whitespace. Ignore empty tokens and punctuation at the edges of a word. Return a plain object keyed by lowercase words. | 3 |
| `topRated(items)` | Return the title of the item with the highest numeric rating; on a tie return the first. Return `undefined` for an empty list. | 3 |
| `rotateLeft(arr, k)` | Rotate left by non-negative whole number `k`; `k` may exceed the array length. Do not mutate input. | 3 |

### 22. Input validation (12 marks)

Implement the functions in `q22/validate.js`.

- `validatePassword(password)` returns an array of all failed rule names, in this order: `TOO_SHORT` (fewer than 10 characters), `MISSING_UPPERCASE`, `MISSING_LOWERCASE`, `MISSING_DIGIT`. (4 marks)
- `validateEmail(email)` returns `true` only when there is exactly one `@`, non-empty local and domain parts, no whitespace, a dot in the domain, and a final domain label of at least two letters. The entire string must match; trailing text or spaces are invalid. (3 marks)
- `validateMember(form)` throws an `Error` with the first matching code in this order: `INVALID_NAME`, `INVALID_EMAIL`, `INVALID_PASSWORD`, `INVALID_AGE`. Name must be a non-empty trimmed string; email must pass `validateEmail`; password must pass `validatePassword`; age must be an integer from 13 through 120 inclusive. It returns `true` if valid. (5 marks)

### 23. Booking state machine (12 marks)

Implement `transitionBooking(booking, event)` and `countBookingStatuses(bookings)` in `q23/bookings.js`.

`booking` has a `status` of `requested`, `confirmed`, `cancelled`, or `completed`. Return a **new object** with the updated status; do not mutate the input.

| Current status | Event | New status |
|---|---|---|
| requested | `PAYMENT_RECEIVED` | confirmed |
| requested | `CANCEL` | cancelled |
| confirmed | `CANCEL` | cancelled |
| confirmed | `MARK_COMPLETED` | completed |

Any other event/status pair throws `Error('INVALID_TRANSITION')`. `countBookingStatuses` returns an object containing a count for each of the four statuses, including zero counts. (8 marks for transitions, 4 marks for counts)

### 24. Polls service (12 marks)

Implement the in-memory service in `q24/polls.js`. `clear()` resets all state. Poll IDs start at 1 and increase by one after each successfully created poll. The provided test setup supplies a token-to-user mapping.

- `createPoll(token, question, options)` creates a poll owned by the authenticated user and returns `{ pollId }`. Require a valid token, a non-empty trimmed question, at least two non-empty unique options. Errors, in order: `INVALID_TOKEN`, `INVALID_QUESTION`, `INVALID_OPTIONS`. (4 marks)
- `vote(token, pollId, option)` records at most one vote per user per poll. Check errors in this order: `INVALID_TOKEN`, `POLL_NOT_FOUND`, `INVALID_OPTION`, `ALREADY_VOTED`. A failed vote must not change state. Return `{}` on success. (4 marks)
- `getPoll(token, pollId)` returns `{ question, options: [{ option, votes }], yourVote }`, preserving option order and using `null` for `yourVote` if the caller has not voted. Errors: `INVALID_TOKEN`, then `POLL_NOT_FOUND`. (2 marks)
- `listPolls(token, mine)` returns `{ polls: [{ pollId, question, totalVotes }] }` in creation order. If `mine` is true, include only polls created by the caller. (2 marks)

## Section D: API Design (12 marks)

### 25. Community study sessions

Design a REST-style API for a community platform with these rules:

- Members can browse study sessions by topic and date.
- Coordinators can create sessions with a topic, start time, and capacity.
- Members can join a session once, unless it is full or already started.
- Members can cancel their own booking; coordinators can cancel any booking.
- A member can list their upcoming bookings.

In `q25/design.md`, specify:

a) The HTTP method and path for each of the five capabilities above. (3 marks)  
b) Relevant path, query, header, and body parameters, with one example request body for creating a session and one for joining. (3 marks)  
c) A success response shape for at least three operations. (2 marks)  
d) Appropriate error status codes and conditions for unauthenticated access, insufficient permissions, missing sessions/bookings, full sessions, duplicate bookings, and malformed input. (3 marks)  
e) Explain why a request to join a full session should not normally use the same status code as malformed input. (1 mark)
