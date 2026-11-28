import express, { json, Request, Response } from 'express';
import cors from 'cors';
import morgan from 'morgan';
import config from './config.json' with { type: 'json' };
import { clear, playlistCreate, playlistList, playlistGet, songAdd, songRemove } from './playlists.ts';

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

// INVALID_USER -> 401, NOT_OWNER -> 403, any other error -> 400, otherwise 200
const send = (res: Response, result: object) => {
  if ('error' in result) {
    const code = result.error;
    res.status(code === 'INVALID_USER' ? 401 : code === 'NOT_OWNER' ? 403 : 400);
  }
  res.json(result);
};

const userIdOf = (req: Request) => req.headers.userid as string | undefined;

app.post('/playlist/create', (req: Request, res: Response) => {
  const { name, isPublic } = req.body;
  send(res, playlistCreate(userIdOf(req), name, isPublic));
});

// NOTE: must be defined BEFORE '/playlist/:playlistId', otherwise "list" is read as an id
app.get('/playlist/list', (req: Request, res: Response) => {
  send(res, playlistList(userIdOf(req), req.query.owner as string | undefined, req.query.public as string | undefined));
});

app.get('/playlist/:playlistId', (req: Request, res: Response) => {
  send(res, playlistGet(userIdOf(req), parseInt(req.params.playlistId as string)));
});

app.post('/playlist/:playlistId/song/add', (req: Request, res: Response) => {
  const { title, artist, durationSec } = req.body;
  send(res, songAdd(userIdOf(req), parseInt(req.params.playlistId as string), title, artist, durationSec));
});

app.delete('/playlist/:playlistId/song/:songId', (req: Request, res: Response) => {
  send(res, songRemove(
    userIdOf(req), parseInt(req.params.playlistId as string), parseInt(req.params.songId as string)
  ));
});
// TODO: implement the FIVE remaining routes in the exam paper
// Hints:
//  - the `userid` header is available via req.headers.userid (Express lower-cases header names)
//  - path params and query params arrive as strings
//  - INVALID_USER maps to 401, NOT_OWNER maps to 403, every other error maps to 400
//  - Express matches routes in the order they are defined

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
