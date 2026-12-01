import express, { json, Request, Response } from 'express';
import cors from 'cors';
import morgan from 'morgan';
import config from './config.json' with { type: 'json' };
import { clear, createAccount, deposit, transfer, transactions } from './bank.ts';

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

// 404 for ACCOUNT_NOT_FOUND, 409 for INSUFFICIENT_FUNDS, 400 for any other error, 200 otherwise
const send = (res: Response, result: object) => {
  if ('error' in result) {
    const code = result.error;
    res.status(code === 'ACCOUNT_NOT_FOUND' ? 404 : code === 'INSUFFICIENT_FUNDS' ? 409 : 400);
  }
  res.json(result);
};

// A query value is a string if it was given and undefined if it wasn't
const optionalNumber = (value: unknown): number | undefined =>
  value === undefined ? undefined : Number(value);

app.post('/account/create', (req: Request, res: Response) => {
  send(res, createAccount(req.body.owner));
});

app.post('/account/:accountId/deposit', (req: Request, res: Response) => {
  send(res, deposit(Number(req.params.accountId), req.body.amount));
});

app.post('/transfer', (req: Request, res: Response) => {
  const { fromId, toId, amount } = req.body;
  send(res, transfer(fromId, toId, amount));
});

app.get('/account/:accountId/transactions', (req: Request, res: Response) => {
  send(res, transactions(Number(req.params.accountId), optionalNumber(req.query.limit), optionalNumber(req.query.offset)));
});
// TODO: implement the FOUR remaining routes in the exam paper
// Hints:
//  - path params and query params arrive as strings - convert numbers before calling the backend
//  - a query parameter that was NOT given must reach the backend as undefined (not NaN or 0)
//  - 404 for ACCOUNT_NOT_FOUND, 409 for INSUFFICIENT_FUNDS, 400 for every other error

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
