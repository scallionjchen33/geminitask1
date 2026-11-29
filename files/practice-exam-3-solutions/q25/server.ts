import express, { json, Request, Response } from 'express';
import cors from 'cors';
import morgan from 'morgan';
import config from './config.json' with { type: 'json' };
import { clear, sessionAdd, sessionList, sessionSearch, sessionBook, sessionRemove } from './cinema.ts';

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

app.post('/session/add', (req: Request, res: Response) => {
  const { movie, screen, time, seatsAvailable, price } = req.body;
  send(res, sessionAdd(movie, screen, time, seatsAvailable, price));
});

app.get('/session/list', (req: Request, res: Response) => {
  res.json(sessionList());
});

app.get('/session/search', (req: Request, res: Response) => {
  const movie = req.query.movie as string | undefined;
  const screen = req.query.screen as string | undefined;
  const maxPrice = req.query.maxPrice === undefined ? undefined : Number(req.query.maxPrice);
  send(res, sessionSearch(movie, screen, maxPrice));
});

app.post('/session/:sessionId/book', (req: Request, res: Response) => {
  send(res, sessionBook(parseInt(req.params.sessionId as string), req.body.tickets));
});

app.delete('/session/:sessionId', (req: Request, res: Response) => {
  const role = req.headers.role as string | undefined;
  send(res, sessionRemove(role, parseInt(req.params.sessionId as string)));
});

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
