# COMP1531 Practice Exam 14

**Reading time:** 10 minutes. **Writing time:** 3 hours. **Total marks:** 110.

| Section | Questions | Marks |
| --- | --- | --- |
| Single-Select | Q1-12 | 12 |
| Multi-Select | Q13-15 | 3 |
| Short Answer | Q16-20 | 21 |
| Coding | Q21-26 | 64 |
| API Design | Q27 | 10 |
| **Total** | | **110** |

Write all answers in the provided files. Run `npm install` once before starting.

---

## Single-Select

Write your answer for each question in `mcq.md`, e.g. `# 1. A`. Each question is worth 1 mark and has exactly one correct answer.

**1.** Which of the following is a defining feature of Kanban that Scrum does not require?

A) Work is done in fixed-length sprints
B) Limits on how many items may be in progress in each column at once
C) A Scrum Master facilitates the team
D) A sprint backlog is created at the start of each iteration

**2.** What does the following code print?

```js
const a = { x: 1, nested: { y: 2 } };
const b = { ...a };
b.x = 10;
b.nested.y = 20;
console.log(a.x, a.nested.y);
```

A) `1 2`
B) `10 20`
C) `1 20`
D) `10 2`

**3.** A team wants to understand how nurses really use a ward's paper forms. The analyst spends two days quietly watching nurses work. Which elicitation technique is this?

A) Observation (ethnography)
B) Questionnaire
C) Prototyping
D) Brainstorming workshop

**4.** You are halfway through a change when you are asked to fix an urgent bug on another branch. You do not want to commit your half-finished work. Which git command is designed for this?

A) `git revert`
B) `git reset --hard`
C) `git merge --abort`
D) `git stash`

**5.** What is the cyclomatic complexity of this function?

```js
function grade(scores) {
  let passes = 0;
  for (const s of scores) {
    if (s >= 50) {
      passes++;
      if (s >= 85) {
        passes++;
      }
    } else if (s < 0) {
      throw new Error('bad');
    }
  }
  return passes;
}
```

A) 3
B) 4
C) 5
D) 6

**6.** In an Express server, a middleware function neither calls `next()` nor sends a response. What happens to the request?

A) Express automatically calls the next middleware after a timeout
B) The request hangs until the client gives up or times out
C) Express responds with status 404
D) Express responds with status 500

**7.** Why should session tokens be long and randomly generated, instead of sequential numbers (1, 2, 3, ...)?

A) Random tokens are faster to compare
B) Random tokens use less memory
C) Sequential numbers cannot be stored in a database
D) An attacker could guess other users' valid tokens from their own

**8.** A developer adds a plugin system to the app "in case we want third-party extensions one day". No one has asked for this. Which principle does this most clearly violate?

A) YAGNI (You Aren't Gonna Need It)
B) DRY (Don't Repeat Yourself)
C) The Law of Demeter
D) Single Responsibility Principle

**9.** Why might a unit test replace the real email-sending service with a test double (stub or mock)?

A) To increase the number of lines in the program
B) To make the code under test run on a different operating system
C) To keep the test fast and deterministic, without sending real emails
D) To avoid needing to write any assertions

**10.** Which is the best-written user story?

A) The system shall use a relational database
B) As a user, I want a button
C) Build the login page so that users can log in
D) As a cyclist, I want to see which stations have free bikes so that I can plan my trip

**11.** What is the difference between continuous delivery and continuous deployment?

A) Continuous delivery requires no automated tests
B) Continuous deployment releases every change that passes the pipeline to production automatically, whereas continuous delivery keeps it releasable but a human decides when to release
C) Continuous deployment only applies to front-end code
D) They are two names for exactly the same practice

**12.** With `strict` enabled, why does this TypeScript code fail to compile?

```ts
function len(s: string | undefined): number {
  return s.length;
}
```

A) `s` might be `undefined`, so `s.length` is not guaranteed to be safe
B) `length` is not a property of strings
C) A function may not return a `number`
D) Union types are not allowed on parameters

---

## Multi-Select

Write your answer in `mcq.md` with the letters separated by spaces, e.g. `# 13. A B C`. Each question is worth 1 mark; you only get the mark if you select exactly the correct set.

**13.** Which statements about code coverage are true?

A) A test can execute a line of code without checking that its result is correct
B) A line that is not covered was never executed by any test
C) 100% coverage proves the program has no bugs
D) Coverage is measured by reading the source code without running it

**14.** Which of the following are signs of **high coupling**?

A) One module reads and changes another module's internal variables directly
B) A change to one module forces changes in many other modules
C) Each module has one clear, well-defined purpose
D) Modules interact only through small, well-defined function interfaces
E) Testing one module requires setting up several other modules first

**15.** Which are good practices when working with feature branches in git?

A) Make small, focused commits with clear messages
B) Force-push to the shared `main` branch to keep history tidy
C) Regularly merge or rebase from `main` to reduce conflicts later
D) Keep a feature branch open for months before opening a merge request

---

## 16. Kanban and Scrum (4 marks)

Write your answers in `q16.md`.

(a) State **two** differences between Kanban and Scrum. (2 marks)

(b) What is a work-in-progress (WIP) limit, and what problem does it help a team avoid? (2 marks)

## 17. Requirements elicitation (4 marks)

Write your answers in `q17.md`.

(a) Name and briefly describe **two** requirements elicitation techniques (for example interviews, observation, questionnaires, prototyping). (2 marks)

(b) For **each** of your two techniques, give one limitation. (2 marks)

## 18. Coupling and cohesion (4 marks)

Write your answers in `q18.md`.

(a) Define **coupling** and **cohesion**. (2 marks)

(b) For a well-designed system, should each of them be high or low? Explain why, in terms of how easy the code is to change and to test. (2 marks)

## 19. Persistence (4 marks)

Write your answers in `q19.md`.

(a) A server keeps all its data in JavaScript variables only. Explain what happens to the data when the server restarts, and why. (2 marks)

(b) Compare saving the data to a JSON file with using a database. Give **one** advantage of the file approach and **one** advantage of the database approach. (2 marks)

## 20. HTTP and REST (5 marks)

Write your answers in `q20.md`.

(a) HTTP is described as *stateless*. What does this mean, and how do session tokens let a server still recognise a logged-in user? (2 marks)

(b) What is the difference between a *path parameter* and a *query parameter*? When would you use each? (1 mark)

(c) What is OpenAPI (Swagger) used for, and give **one** benefit of using it. (2 marks)

---

## 21. Small Functions (10 marks)

Folder: `q21`. Edit `functions.js` and run `npx vitest run q21`.

Implement the four functions in `functions.js` as described in their comments.

| Function | Marks |
| --- | --- |
| `initials` | 2 |
| `countByLength` | 3 |
| `cheapestInStock` | 2 |
| `chunk` | 3 |

## 22. Type Safety and Linting (10 marks)

Folder: `q22`. The file `playlist.ts` is a small music-playlist library that works at runtime (the tests in `playlist.test.ts` pass) but has many type errors and lint errors.

Fix `playlist.ts` **without changing what the functions do** and without editing the tests, so that:

* `npx tsc --noEmit -p q22` reports **no errors**. (5 marks)
* `npx eslint q22` reports **no errors**. (5 marks)
* `npx vitest run q22` still passes.

Do not use `any`, and do not turn off or weaken any compiler or lint rule. Marks are lost if the tests no longer pass.

## 23. Parsing and Validation (10 marks)

Folder: `q23`. Edit `loans.ts` and run `npx vitest run q23`.

A library receives loan records as text. Implement the three functions as described in their comments.

| Function | Marks |
| --- | --- |
| `isValidIsbn10` | 3 |
| `parseLoan` | 3 |
| `parseLoans` | 4 |

## 24. Room Scheduling (10 marks)

Folder: `q24`. Edit `schedule.ts` and run `npx vitest run q24`.

Times are whole minutes since midnight. Implement the three functions as described in their comments.

| Function | Marks |
| --- | --- |
| `mergeIntervals` | 4 |
| `freeSlots` | 3 |
| `canBook` | 3 |

## 25. Library API (14 marks)

Folder: `q25`. A small library-catalogue server. `library.ts` holds the data and logic and `server.ts` the Express routes. The routes `DELETE /clear`, `POST /books` and `GET /books/:id` and the functions `clear`, `addBook` and `getBook` are provided.

**Part A (6 marks)** - in `library.ts`, implement `listBooks` (2), `borrowBook` (2) and `returnBook` (2) as described in their comments.

**Part B (8 marks)** - in `server.ts`, write the three routes and the error handler described in the comment (2 marks each).

To test: run `npm run server25` in one terminal, then `npx vitest run q25/server.test.ts` in another. (Stop and restart the server after changing your code.)

## 26. Coverage Testing (10 marks)

Folder: `q26`. `parking.ts` contains `parkingFee`. `server.ts` exposes it as `POST /parking/fee`.

**Part A (6 marks)** - In `parking.test.ts`, write tests so that `npm run test-parking` reports **100%** statement, branch, function **and** line coverage for `parking.ts`. Each test must make exactly **one** call to `parkingFee`. Every test must pass, and marks are lost for redundant tests that cover nothing new.

**Part B (4 marks)** - In `server.test.ts`, write HTTP tests so that 100% of the statements in `server.ts` are covered. To measure it, run the server under c8 in one terminal:

```
npx c8 --reporter=text tsx q26/server.ts
```

then run `npx vitest run q26/server.test.ts` in a second terminal, then press Ctrl+C in the first terminal. The report must show 100% statements for `server.ts`.

## 27. API Design: Bike Hire (10 marks)

Folder: `q27`. Answer in `q27/design.md`; `q27/sample.md` shows the expected style and level of detail.

A city bike-hire company has **stations**, each with a suburb and a fixed number of docks. Riders register and log in; a logged-in rider holds a **token** (sent as a request header). Staff are special accounts.

Design these five routes:

1. **List stations.** Anyone logged in can list stations, optionally only those in a given suburb. Each station shows its id, name, suburb and how many bikes are currently available to rent.
2. **Rent a bike** from a station. A rider may have only one bike rented at a time, and the station must have a bike available.
3. **Return a bike** to a station. The station must have a free dock. The response gives how many minutes the rental lasted and the fee (the first 30 minutes are free, then $2 for each further 30 minutes or part of it).
4. **View my rental history.** A rider sees their own past rentals, most recent first.
5. **Add a station.** Only staff can add a station, giving its name, suburb and number of docks.

**Part A (6 marks)** - For each route give the HTTP method and path, inputs (path, query, body, header), the success response, and the error cases with status codes. 1 mark per route, plus 1 mark for a sensible, consistent choice of error codes across the routes.

**Part B (4 marks, 2 each)**

(i) A rider who already has a bike out tries to rent another. Which status code should the server return, and why is it a better choice than `400` or `403`?

(ii) Explain how the server decides that the caller of route 5 is staff, and why the check must be done on the server rather than only hiding the button in the front end.
