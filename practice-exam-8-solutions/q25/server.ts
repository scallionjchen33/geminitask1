import express, { json, Request, Response } from 'express';
import cors from 'cors';
import morgan from 'morgan';
import config from './config.json' with { type: 'json' };
import { clear, createTicket, listTickets, assignTicket, closeTicket } from './tickets.ts';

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

// 401 for INVALID_USER, 403 for INVALID_ROLE and NOT_OWNER, 400 for any other error, 200 otherwise
const send = (res: Response, result: object) => {
  if ('error' in result) {
    const code = result.error;
    res.status(code === 'INVALID_USER' ? 401 : code === 'INVALID_ROLE' || code === 'NOT_OWNER' ? 403 : 400);
  }
  res.json(result);
};

// A missing header becomes NaN, which the backend treats as an invalid user
const userIdOf = (req: Request): number => Number(req.headers.userid);
const roleOf = (req: Request): string | undefined => req.headers.role as string | undefined;

app.post('/ticket/create', (req: Request, res: Response) => {
  const { title, description } = req.body;
  send(res, createTicket(userIdOf(req), title, description));
});

app.get('/ticket/list', (req: Request, res: Response) => {
  send(res, listTickets(userIdOf(req), roleOf(req), req.query.status as string | undefined));
});

app.put('/ticket/:ticketId/assign', (req: Request, res: Response) => {
  send(res, assignTicket(userIdOf(req), roleOf(req), Number(req.params.ticketId), req.body.agentId));
});

app.post('/ticket/:ticketId/close', (req: Request, res: Response) => {
  send(res, closeTicket(userIdOf(req), roleOf(req), Number(req.params.ticketId)));
});
// TODO: implement the FOUR remaining routes in the exam paper
// Hints:
//  - headers are available via req.headers.userid and req.headers.role (header names are lower case)
//  - path params and query params arrive as strings - convert numbers before calling the backend
//  - INVALID_USER -> 401, INVALID_ROLE / NOT_OWNER -> 403, every other error -> 400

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
