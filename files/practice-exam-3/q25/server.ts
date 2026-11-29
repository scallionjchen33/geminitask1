import express, { json, Request, Response } from 'express';
import cors from 'cors';
import morgan from 'morgan';
import config from './config.json' with { type: 'json' };
import { clear, sessionAdd, sessionBook, sessionList, sessionRemove, sessionSearch } from './cinema.ts';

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

// TODO: implement the FIVE remaining routes in the exam paper
// Hints:
//  - query params arrive as strings (or undefined) - convert before calling the backend
//  - path params arrive as strings
//  - the `role` header is available via req.headers.role
//  - INVALID_ROLE maps to 403, every other error maps to 400

app.post('/session/add', (req: Request, res: Response) => {
  const { movie, screen, time, seatsAvailable, price } = req.body;
  let result = sessionAdd(movie, screen, time, seatsAvailable, price);
  if ('error' in result) {
    return res.status(400).json(result);
  }
  return res.json(result);
})

app.get('/session/list', (req: Request, res: Response) => {
  const result = sessionList();
  if ('error' in result) {
    return res.status(400).json(result);
  }
  return res.json(result);
})

app.get('/session/search', (req: Request, res: Response) => {
  const movie = typeof req.query.movie === 'string' ? req.query.movie : undefined;
  const screen = typeof req.query.screen === 'string' ? req.query.screen : undefined;
  const maxPrice = typeof req.query.maxPrice === 'string' ? Number(req.query.maxPrice) : undefined;
  const result = sessionSearch(movie, screen, maxPrice)
  if ('error' in result) {
    return res.status(400).json(result);
  }
  return res.json(result);
})

app.post('/session/:sessionId/book', (req: Request, res: Response) => {
  const sessionId = Number(req.params.sessionId);
  const { tickets } = req.body;
  const result = sessionBook(sessionId, tickets);
  if ('error' in result) {
    return res.status(400).json(result);
  }
  return res.json(result);
})

app.delete('/session/:sessionId', (req: Request, res: Response) => {
  const sessionId = Number(req.params.sessionId);
  const role = req.headers.role as string;
  const result = sessionRemove(role, sessionId);
  if ('error' in result) {
    const status = result.error === 'INVALID_ROLE' ? 403 : 400;
    return res.status(status).json(result);
  }
  return res.json(result);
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
