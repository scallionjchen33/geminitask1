import express, { json, Request, Response } from 'express';
import cors from 'cors';
import morgan from 'morgan';
import config from './config.json' with { type: 'json' };
import { clear, register, login } from './polls.ts';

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

// Done for you: the two auth routes
app.post('/auth/register', (req: Request, res: Response) => {
  const { username, password } = req.body;
  const result = register(username, password);
  if ('error' in result) {
    res.status(result.error === 'USERNAME_TAKEN' ? 409 : 400);
  }
  res.json(result);
});

app.post('/auth/login', (req: Request, res: Response) => {
  const { username, password } = req.body;
  const result = login(username, password);
  if ('error' in result) {
    res.status(result.error === 'INVALID_CREDENTIALS' ? 401 : 400);
  }
  res.json(result);
});

// TODO: complete me!
// TODO: implement the FOUR remaining routes in the exam paper
// Hints:
//  - the token is sent in a header called `token`: read it with req.headers.token (header names are
//    lower case); a missing header must reach the backend as undefined
//  - path parameters are strings, but the backend wants pollId as a number
//  - 401 for INVALID_TOKEN, 404 for POLL_NOT_FOUND, 409 for ALREADY_VOTED, 400 for every other error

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
