import express, { json, Request, Response } from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { port, url } from './config.json';
import { clear, itemAdd, itemList, itemSearch, itemRemove } from './inventory';

const PORT: number = parseInt(process.env.PORT || port);
const HOST: string = process.env.IP || '127.0.0.1';

const app = express();
app.use(cors());
app.use(json());
app.use(morgan('dev'));

app.delete('/clear', (req: Request, res: Response) => {
  res.json(clear());
});

// TODO: Implement remaining REST API routes

app.use((req: Request, res: Response) => {
  res.status(404).json({ error: '404 Not Found' });
});

const server = app.listen(PORT, HOST, () => {
  console.log(`Server listening on ${url}:${PORT}`);
});

server.on('error', console.error);
process.on('SIGINT', () => {
  server.close(() => { process.exit(); });
});
