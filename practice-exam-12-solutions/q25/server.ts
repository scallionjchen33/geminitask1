import express, { json, Request, Response } from 'express';
import cors from 'cors';
import morgan from 'morgan';
import config from './config.json' with { type: 'json' };
import { clear, createLink, getLink, deleteLink, listLinks } from './links.ts';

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

// 404 for LINK_NOT_FOUND, 403 for FORBIDDEN, 409 for ALIAS_TAKEN, 400 for any other error, 200 otherwise
const statusFor = (code: string): number => {
  switch (code) {
    case 'LINK_NOT_FOUND': return 404;
    case 'FORBIDDEN': return 403;
    case 'ALIAS_TAKEN': return 409;
    default: return 400;
  }
};

const send = (res: Response, result: object) => {
  if ('error' in result) {
    res.status(statusFor(result.error as string));
  }
  res.json(result);
};

// The owner comes from the `owner` header (undefined if it is missing)
const ownerOf = (req: Request): string | undefined => req.headers.owner as string | undefined;

app.post('/link/create', (req: Request, res: Response) => {
  const { url, alias } = req.body;
  send(res, createLink(ownerOf(req), url, alias));
});

app.get('/link/:code', (req: Request, res: Response) => {
  send(res, getLink(req.params.code as string));
});

app.delete('/link/:code', (req: Request, res: Response) => {
  send(res, deleteLink(ownerOf(req), req.params.code as string));
});

app.get('/links', (req: Request, res: Response) => {
  send(res, listLinks(ownerOf(req), req.query.sort as string | undefined));
});
// TODO: implement the FOUR remaining routes in the exam paper
// Hints:
//  - the owner is sent in a header: read it with req.headers.owner (header names are lower case);
//    a missing header must reach the backend as undefined
//  - 404 for LINK_NOT_FOUND, 403 for FORBIDDEN, 409 for ALIAS_TAKEN, 400 for every other error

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
