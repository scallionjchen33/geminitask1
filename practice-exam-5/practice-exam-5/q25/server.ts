import express, { json, Request, Response } from 'express';
import cors from 'cors';
import morgan from 'morgan';
import config from './config.json' with { type: 'json' };
import { clear, playlistCreate, playlistGet, playlistList, songAdd, songRemove } from './playlists.ts';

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
//  - the `userid` header is available via req.headers.userid (Express lower-cases header names)
//  - path params and query params arrive as strings
//  - INVALID_USER maps to 401, NOT_OWNER maps to 403, every other error maps to 400
//  - Express matches routes in the order they are defined


app.post('/playlist/create', (req:  Request, res: Response) => {
  const userId = req.headers.userid as string;
  const {name, isPublic} = req.body;
  const result = playlistCreate(userId, name, isPublic);
  if ('error' in result) {
    if (result.error === 'INVALID_USER') {
      return res.status(401).json(result);
    }
    return res.status(400).json(result);
  }
  return res.json(result);
});

app.get('/playlist/list', (req:  Request, res: Response) => {
  const userId = req.headers.userid as string;
  const owner = req.query.owner as string;
  const isPublic = req.query.public as string;
  if (isPublic !== undefined && isPublic !== 'true' && isPublic !== 'false') {
    return res.status(400).json({error: 'INVALID_PUBLIC', message:'1'})
  }
  const result = playlistList(userId, owner, isPublic);
  if ('error' in result) {
    return res.status(400).json(result);
  }
  return res.json(result);
});

app.get('/playlist/:playlistId', (req:  Request, res: Response) => {
  const userId = req.headers.userid as string;
  const playlistId = Number(req.params.playlistId);
  const result = playlistGet(userId, playlistId);
  if ('error' in result) {
    if (result.error === "INVALID_USER") {
      return res.status(401).json(result);
    } 
    if (result.error === "NOT_OWNER") {
      return res.status(403).json(result);
    } 
    return res.status(400).json(result);
  }
  return res.json(result);
});

app.post('/playlist/:playlistId/song/add', (req:  Request, res: Response) => {
  const userId = req.headers.userid as string;
  const playlistId = Number(req.params.playlistId);
  const {title, artist, durationSec} = req.body;
  const result = songAdd(userId, playlistId, title, artist, durationSec);
  if ('error' in result) {
    if (result.error === "INVALID_USER") {
      return res.status(401).json(result);
    } 
    if (result.error === "NOT_OWNER") {
      return res.status(403).json(result);
    } 
    return res.status(400).json(result);
  }
  return res.json(result);
});

app.delete('/playlist/:playlistId/song/:songId', (req:  Request, res: Response) => {
  const userId = req.headers.userid as string;
  const playlistId = Number(req.params.playlistId);
  const songId = Number(req.params.songId);
  const result = songRemove(userId, playlistId, songId);
  if ('error' in result) {
    if (result.error === "INVALID_USER") {
      return res.status(401).json(result);
    } 
    if (result.error === "NOT_OWNER") {
      return res.status(403).json(result);
    } 
    return res.status(400).json(result);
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
