import express, { json, Request, Response } from 'express';
import cors from 'cors';
import morgan from 'morgan';
import config from './config.json' with { type: 'json' };
import { clear, register, login, logout, getMe, changePassword } from './auth.ts';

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

// INVALID_TOKEN -> 401, WRONG_PASSWORD -> 403, any other error -> 400, otherwise 200
const send = (res: Response, result: object) => {
  if ('error' in result) {
    const code = result.error;
    res.status(code === 'INVALID_TOKEN' ? 401 : code === 'WRONG_PASSWORD' ? 403 : 400);
  }
  res.json(result);
};

const tokenOf = (req: Request) => req.headers.token as string | undefined;

app.post('/auth/register', (req: Request, res: Response) => {
  send(res, register(req.body.email, req.body.password));
});

app.post('/auth/login', (req: Request, res: Response) => {
  send(res, login(req.body.email, req.body.password));
});

app.post('/auth/logout', (req: Request, res: Response) => {
  send(res, logout(tokenOf(req)));
});

app.get('/me', (req: Request, res: Response) => {
  send(res, getMe(tokenOf(req)));
});

app.put('/me/password', (req: Request, res: Response) => {
  send(res, changePassword(tokenOf(req), req.body.oldPassword, req.body.newPassword));
});
// TODO: implement the FIVE remaining routes in the exam paper
// Hints:
//  - the `token` header is available via req.headers.token (Express lower-cases header names)
//  - INVALID_TOKEN maps to 401, WRONG_PASSWORD maps to 403, every other error maps to 400
//  - `register` is already implemented in the backend - you still need a route for it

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
