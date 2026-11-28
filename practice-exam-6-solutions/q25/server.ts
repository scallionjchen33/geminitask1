import express, { json, Request, Response } from 'express';
import cors from 'cors';
import morgan from 'morgan';
import config from './config.json' with { type: 'json' };
import { clear, lotAdd, lotSearch, lotEnter, ticketExit, lotRemove } from './lots.ts';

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

// 403 for INVALID_ROLE, 400 for any other error, 200 otherwise
const send = (res: Response, result: object) => {
  if ('error' in result) {
    res.status(result.error === 'INVALID_ROLE' ? 403 : 400);
  }
  res.json(result);
};

// Converts an optional query string to a number (undefined stays undefined)
const num = (value: unknown) => (value === undefined ? undefined : Number(value));

app.post('/lot/add', (req: Request, res: Response) => {
  const { name, spaces, hourlyRate } = req.body;
  send(res, lotAdd(name, spaces, hourlyRate));
});

app.get('/lot/search', (req: Request, res: Response) => {
  send(res, lotSearch(req.query.name as string | undefined, num(req.query.minFree), num(req.query.maxRate)));
});

app.post('/lot/:lotId/enter', (req: Request, res: Response) => {
  send(res, lotEnter(parseInt(req.params.lotId as string), req.body.plate));
});

app.post('/ticket/:ticketId/exit', (req: Request, res: Response) => {
  send(res, ticketExit(parseInt(req.params.ticketId as string), req.body.hours));
});

app.delete('/lot/:lotId', (req: Request, res: Response) => {
  send(res, lotRemove(req.headers.role as string | undefined, parseInt(req.params.lotId as string)));
});
// TODO: implement the FIVE remaining routes in the exam paper
// Hints:
//  - query params and path params arrive as strings - convert numbers before calling the backend
//  - the `role` header is available via req.headers.role
//  - INVALID_ROLE maps to 403, every other error maps to 400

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

process.on('SIGINT', () => {
  server.close(() => {
    console.log('Shutting down server gracefully.');
    process.exit();
  });
});
