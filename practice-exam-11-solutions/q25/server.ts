import express, { json, Request, Response } from 'express';
import cors from 'cors';
import morgan from 'morgan';
import config from './config.json' with { type: 'json' };
import { clear, createQuiz, getQuiz, attemptQuiz, leaderboard } from './quiz.ts';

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

// 404 for QUIZ_NOT_FOUND, 409 for ATTEMPT_EXISTS, 400 for any other error, 200 otherwise
const send = (res: Response, result: object) => {
  if ('error' in result) {
    const code = result.error;
    res.status(code === 'QUIZ_NOT_FOUND' ? 404 : code === 'ATTEMPT_EXISTS' ? 409 : 400);
  }
  res.json(result);
};

app.post('/quiz/create', (req: Request, res: Response) => {
  const { title, questions } = req.body;
  send(res, createQuiz(title, questions));
});

app.get('/quiz/:quizId', (req: Request, res: Response) => {
  send(res, getQuiz(Number(req.params.quizId)));
});

app.post('/quiz/:quizId/attempt', (req: Request, res: Response) => {
  const { name, answers } = req.body;
  send(res, attemptQuiz(Number(req.params.quizId), name, answers));
});

app.get('/quiz/:quizId/leaderboard', (req: Request, res: Response) => {
  const limit = req.query.limit === undefined ? undefined : Number(req.query.limit);
  send(res, leaderboard(Number(req.params.quizId), limit));
});
// TODO: implement the FOUR remaining routes in the exam paper
// Hints:
//  - path params and query params arrive as strings - convert numbers before calling the backend
//  - a query parameter that was NOT given must reach the backend as undefined (not NaN or 0)
//  - 404 for QUIZ_NOT_FOUND, 409 for ATTEMPT_EXISTS, 400 for every other error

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
