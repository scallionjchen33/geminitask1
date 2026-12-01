import express, { json, Request, Response } from 'express';
import cors from 'cors';
import morgan from 'morgan';
import config from './config.json' with { type: 'json' };
import { encode, decode } from './rle.ts';

///////////////////////////////////////////////////////////////////////////////

const PORT: number = parseInt(process.env.PORT || config.port);
const HOST: string = process.env.IP || '127.0.0.1';

const app = express();
app.use(cors());
app.use(json());
app.use(morgan('dev'));

///////////////////////////////////////////////////////////////////////////////

app.post('/rle/encode', (req: Request, res: Response) => {
  try {
    res.json({ encoded: encode(req.body.text) });
  } catch (e) {
    res.status(400).json({ error: e instanceof Error ? e.message : 'Unknown error' });
  }
});

app.post('/rle/decode', (req: Request, res: Response) => {
  try {
    res.json({ text: decode(req.body.encoded) });
  } catch (e) {
    res.status(400).json({ error: e instanceof Error ? e.message : 'Unknown error' });
  }
});

///////////////////////////////////////////////////////////////////////////////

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
