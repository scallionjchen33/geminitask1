import express, { json, Request, Response } from 'express';
import cors from 'cors';
import morgan from 'morgan';
import config from './config.json' with { type: 'json' };
import { clear, addBook, borrow, returnLoan, memberLoans } from './library.ts';

///////////////////////////////////////////////////////////////////////////////
// Constants and Express Application Middleware
///////////////////////////////////////////////////////////////////////////////

const PORT: number = parseInt(process.env.PORT || config.port);
const HOST: string = process.env.IP || '127.0.0.1';

const app = express();
app.use(cors());
app.use(json());
app.use(morgan('dev'));

// ========================================================================= //
// YOUR ROUTES SHOULD BE DEFINED BELOW THIS DIVIDER
// ========================================================================= //

app.delete('/clear', (req: Request, res: Response) => {
  res.json(clear());
});

// 404 for BOOK_NOT_FOUND / LOAN_NOT_FOUND, 409 for ALREADY_BORROWED / LOAN_LIMIT / NO_COPIES / ALREADY_RETURNED,
// 400 for any other error, 200 otherwise
const statusFor = (code: string): number => {
  if (code === 'BOOK_NOT_FOUND' || code === 'LOAN_NOT_FOUND') {
    return 404;
  }
  if (['ALREADY_BORROWED', 'LOAN_LIMIT', 'NO_COPIES', 'ALREADY_RETURNED'].includes(code)) {
    return 409;
  }
  return 400;
};

const send = (res: Response, result: object) => {
  if ('error' in result) {
    res.status(statusFor(result.error as string));
  }
  res.json(result);
};

app.post('/book/add', (req: Request, res: Response) => {
  const { title, copies } = req.body;
  send(res, addBook(title, copies));
});

app.post('/loan/borrow', (req: Request, res: Response) => {
  const { memberId, bookId, date } = req.body;
  send(res, borrow(memberId, bookId, date));
});

app.post('/loan/:loanId/return', (req: Request, res: Response) => {
  send(res, returnLoan(Number(req.params.loanId)));
});

app.get('/member/:memberId/loans', (req: Request, res: Response) => {
  const overdue = req.query.overdue === 'true';
  send(res, memberLoans(Number(req.params.memberId), overdue, req.query.today as string | undefined));
});
// TODO: implement the FOUR remaining routes in the exam paper
// Hints:
//  - path params and query params arrive as strings - convert numbers (and the 'true' flag) before calling the backend
//  - 404 for the two NOT_FOUND errors, 409 for the four "conflict" errors, 400 for every other error

// ========================================================================= //
// YOUR ROUTES SHOULD BE DEFINED ABOVE THIS DIVIDER
// ========================================================================= //

app.use((req: Request, res: Response) => {
  const error = `
    404 Not found - This could be because:
      0. You have defined routes below (not above) this middleware in server.ts
      1. You have not implemented the route ${req.method} ${req.path}
      2. There is a typo in either your test or server
      3. You are using 'npm start' (instead of 'npm run dev') and forgot to restart
      4. You've forgotten a leading slash (/) in a route
  `;
  res.status(404).json({ error });
});

const server = app.listen(PORT, HOST, () => {
  console.log(`Express Server started and awaiting requests at the URL: '${config.url}:${PORT}'`);
});

server.on('error', console.error);

process.on('SIGINT', () => {
  server.close(() => {
    console.log('Shutting down server gracefully.');
    process.exit();
  });
});
