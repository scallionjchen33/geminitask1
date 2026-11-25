# COMP1531 - Practice Exam 3 Paper

**Course**: COMP1531 Software Engineering Fundamentals  
**Time Allowed**: 3 Hours  
**Total Marks**: 100 Marks  

---

## Section 1: Theory Questions (45 Marks)

### Questions 1–15: Multiple Choice & Multi-Select Questions (30 Marks)
*Record your answers in `mcq.md`.*

#### 1. [Single-Select] SDLC Models (2 Marks)
A startup is building a safety-critical healthcare monitoring system. Regulatory bodies require full traceably documented design phases prior to testing and deployment. Mid-way through development, a major change in government data sovereignty laws requires altering the data storage architecture. Which underlying challenge does this scenario highlight?
* **A)** Agile software development eliminates the need for compliance documentation.
* **B)** Sequential SDLC models like Waterfall rely on fixed requirements upfront and struggle to adapt to late-stage changes.
* **C)** Prototyping guarantees that external legal requirements are automatically satisfied.
* **D)** Continuous Integration automatically refactors source code when compliance laws change.

#### 2. [Single-Select] HTTP Status Codes (2 Marks)
A client attempts to access a protected dashboard route `/admin/settings` without providing an authentication token in the request header. The server rejects the request. Which HTTP status code should be returned?
* **A)** `200 OK`
* **B)** `400 Bad Request`
* **C)** `401 Unauthorized`
* **D)** `403 Forbidden`

#### 3. [Single-Select] Continuous Integration (2 Marks)
What is the primary operational risk of adopting a Continuous Integration (CI) pipeline without comprehensive automated unit and integration tests?
* **A)** Developers will no longer be able to commit code to feature branches.
* **B)** Faulty or breaking code will be integrated into the shared main branch more frequently without early detection.
* **C)** NPM will fail to install project dependencies.
* **D)** Server build times will increase exponentially.

#### 4. [Single-Select] Type Systems & Coercion (2 Marks)
Consider the expression in JavaScript: `const result = 10 + "20" - 5;`. What is the value and type of `result`?
* **A)** `"10205"` (String)
* **B)** `1025` (Number)
* **C)** `1015` (Number)
* **D)** `TypeError` is thrown at runtime

#### 5. [Single-Select] State Machine Diagrams (2 Marks)
In a UML State Machine diagram representing an order fulfillment lifecycle (e.g., `Pending` -> `Paid` -> `Shipped`), what elements directly trigger transitions between states?
* **A)** State variables
* **B)** Events or boolean guard conditions
* **C)** Class constructors
* **D)** HTTP status codes

#### 6. [Single-Select] User Stories & Acceptance Criteria (2 Marks)
Why are scenario-based acceptance criteria (Given-When-Then format) valuable when defining User Stories?
* **A)** They replace the user story by fully writing the underlying TypeScript implementation code.
* **B)** They specify unambiguous, testable conditions under which a user story is deemed complete.
* **C)** They dictate the database schema and SQL index structure for developers.
* **D)** They eliminate the need for software code reviews.

#### 7. [Single-Select] Static vs. Dynamic Verification (2 Marks)
Which statement accurately compares Static Verification and Dynamic Verification?
* **A)** Static verification (e.g., TypeScript) analyzes code for syntax and type errors without executing it, whereas dynamic verification (e.g., Vitest) evaluates system behavior during execution.
* **B)** Dynamic verification eliminates the need for runtime testing.
* **C)** Static verification executes test scripts against live API endpoints.
* **D)** Dynamic verification checks code linting rules before compilation.

---

#### 8. [Multi-Select] Code Reviews (2 Marks)
Which of the following are recognized benefits of conducting regular team code reviews? *(Select ALL that apply)*
* **[A]** Early detection of logic bugs and edge cases
* **[B]** Knowledge sharing and skill transfer across team members
* **[C]** Guaranteeing that software will never require future maintenance
* **[D]** Maintaining consistent coding standards across the codebase

#### 9. [Multi-Select] Roles of package.json (2 Marks)
Which of the following responsibilities belong to `package.json` in a Node.js project? *(Select ALL that apply)*
* **[A]** Storing project metadata (name, version, license)
* **[B]** Listing production and development dependencies
* **[C]** Storing compiled binary code for production
* **[D]** Defining executable npm scripts (e.g., `npm test`, `npm start`)

#### 10. [Multi-Select] Authentication & Authorization (2 Marks)
Which statements regarding security concepts are correct? *(Select ALL that apply)*
* **[A]** Authentication verifies identity ("Who are you?")
* **[B]** Authorization verifies identity ("Who are you?")
* **[C]** Authorization determines access permissions ("What are you allowed to do?")
* **[D]** Authentication determines access permissions ("What are you allowed to do?")

#### 11. [Multi-Select] Password Hashing & Security (2 Marks)
Which of the following are properties or benefits of cryptographic password hashing? *(Select ALL that apply)*
* **[A]** Hashing is a one-way function that cannot be mathematically reversed to reveal the plaintext password.
* **[B]** The same plaintext input produces the same hash output (when using a fixed algorithm and salt).
* **[C]** Stored hashes protect user credentials if the database is leaked.
* **[D]** Passwords can easily be decrypted by the server administrator when requested.

#### 12. [Multi-Select] Continuous Deployment Practices (2 Marks)
Which practices are fundamental to Continuous Deployment (CD)? *(Select ALL that apply)*
* **[A]** Automatically deploying every change that passes all CI tests straight to production
* **[B]** Maintaining fully automated build, test, and release pipelines
* **[C]** Delaying releases until quarterly manual approval gates
* **[D]** Releasing features only via manual file copying to live servers

#### 13. [Multi-Select] Stateless System Design (2 Marks)
Which of the following characterize a stateless RESTful architecture? *(Select ALL that apply)*
* **[A]** Every request from a client contains all necessary context for the server to fulfill it independently.
* **[B]** The server stores user session data in server memory across consecutive requests.
* **[C]** The server does not rely on stored session state from previous client requests.
* **[D]** State transitions are managed explicitly without client context.

#### 14. [Multi-Select] Static Analysis & Linting (2 Marks)
What are key benefits of integrating ESLint into a software project? *(Select ALL that apply)*
* **[A]** Catching syntax errors, unused variables, and bad patterns prior to execution
* **[B]** Enforcing uniform code formatting and style guidelines across a developer team
* **[C]** Eliminating the need to write unit tests
* **[D]** Guaranteeing zero runtime exceptions

#### 15. [Multi-Select] Requirements Elicitation (2 Marks)
Which of the following techniques are used during Requirements Elicitation? *(Select ALL that apply)*
* **[A]** Conducting structured stakeholder interviews
* **[B]** Facilitating user focus groups and brainstorming workshops
* **[C]** Unit testing functions in Vitest
* **[D]** Analyzing current business domain workflows

---

### Questions 16–20: Short Answer & Refactoring (15 Marks)

#### 16. Design Principles (4 Marks)
Consider the file `helpers.js`:
```js
let globalSession = { currentUser: null };

export function login(user) {
  globalSession.currentUser = user;
}

export function validatePhoneNumber(phone) {
  return /^\d{10}$/.test(phone);
}

export function calculateCartTax(subtotal, taxRate) {
  return subtotal * taxRate;
}
```
*In `q16.md`:*
* **a)** Identify and justify which core design principle (SRP / Separation of Concerns / High Cohesion) is being violated. (2 Marks)
* **b)** Refactor the code into clean, modular implementations. (2 Marks)

#### 17. Requirements Engineering (4 Marks)
A system specification states:
*"The API server shall process 5,000 requests per minute with a 95th-percentile response time of under 200 milliseconds."*
*In `q17.md`:*
* **a)** Is this requirement functional or non-functional? Justify your answer. (1 Mark)
* **b)** Write two scenario-based acceptance criteria (Given-When-Then) for this requirement. (3 Marks)

#### 18. Type Systems & Quality (4 Marks)
A engineering team relies 100% on End-to-End (E2E) UI testing while neglecting unit testing and static type checking.
*In `q18.md`:*
* **a)** Explain the drawbacks of relying exclusively on E2E testing compared to the Testing Pyramid. (2 Marks)
* **b)** Evaluate how adopting TypeScript and Vitest unit testing improves maintainability. (2 Marks)

#### 19. Deployment & Environments (3 Marks)
After pushing code to production, an Express server crashes with `ECONNREFUSED 127.0.0.1:5432`. In local development, the server ran successfully.
*In `q19.md`:*
* **a)** Explain the root cause of this failure. (2 Marks)
* **b)** Recommend a robust architectural fix. (1 Mark)

#### 20. Cyclomatic Complexity (5 Marks)
Consider the function:
```js
function calculateShippingFee(weight, distance, isExpress, isMember) {
  let fee = 10;
  if (weight > 20) {
    if (distance > 500) {
      fee += 50;
    } else {
      fee += 25;
    }
  } else if (isExpress) {
    if (isMember) {
      fee += 15;
    } else {
      fee += 30;
    }
  } else {
    fee += 5;
  }
  return fee;
}
```
*In `q20.md`:*
* **a)** Calculate the cyclomatic complexity of `calculateShippingFee()`. (2 Marks)
* **b)** Refactor the function to reduce its complexity while maintaining exact behavior. (3 Marks)

---

## Section 2: Practical Programming Questions (55 Marks)

### Q21. Assorted Utilities (10 Marks)
Implement functions in `q21/assorted.js`:
* `countVowelsAndConsonants(str)`
* `formatCurrency(cents)`
* `findLongestUniqueSubarray(nums)`

### Q22. Vehicle Fleet Safety Inspection (10 Marks)
Implement validation and reporting in `q22/validate.ts` and `q22/process.ts`:
* Throws exact error messages for invalid vehicle profiles (including alphabetized missing fields).

### Q23. Event Registration Calculator (10 Marks)
Implement aggregations in `q23/event.ts`:
* `totalWorkshopEnrollments(registrations)`
* `totalRevenueByTicketTier(registrations)`

### Q24. Warehouse Inventory REST API (15 Marks)
Implement RESTful endpoints in `q24/server.ts` and `q24/inventory.ts`:
* `POST /item/add`
* `GET /item/list`
* `GET /item/search`
* `DELETE /item/:itemId`
* `DELETE /clear`

### Q25. Credit Card Evaluation Coverage (10 Marks)
Write Vitest unit and HTTP tests in `q25/credit.test.ts` and `q25/server.test.ts` to achieve 100% statement, branch, function, and line coverage.
