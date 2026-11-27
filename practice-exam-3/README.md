# COMP1531 Practice Exam 3 - starter repo

The questions are in COMP1531_Practice_Exam_3.pdf (in this folder).

## Open in VS Code

1. Unzip this file.
2. In VS Code: File -> Open Folder -> pick the `practice-exam-3` folder.
3. If VS Code asks "Do you trust the authors?", click Yes.
4. Open a terminal (Terminal -> New Terminal) and run `npm install`.
   You need Node.js installed (https://nodejs.org).

## Setup (once)

    npm install

## Where to write answers

| Questions | File |
| --- | --- |
| Q1-15 | mcq.md |
| Q16-20 | q16.md ... q20.md |
| Q21 | q21/assorted.js |
| Q22 | q22/library.ts |
| Q23 | q23/validate.ts, q23/process.ts |
| Q24 | q24/library.ts, q24/server.ts |
| Q25 | q25/ticket.test.ts, q25/server.test.ts |

## Commands

| Command | What it does |
| --- | --- |
| npm test | Run every test |
| npm run test-q21 | Q21 tests (also test-q22, test-q23, test-q24) |
| npm run tsc | Q22 type check - must show no errors when you finish |
| npm run test-ticket | Q25 part 1 tests + coverage report |
| npm run test-ticket-http | Q25 part 2 tests + coverage report |
| npm run start-q24 | Start the Q24 server on port 3200 |

Coverage report: open q25/coverage/index.html in a browser.

Tests for Q21-Q24 fail until you write the code. That is expected.
