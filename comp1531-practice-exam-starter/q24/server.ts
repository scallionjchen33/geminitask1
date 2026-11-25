import express, { Request, Response } from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { port, url } from './config.json';
import { clear } from './library';

const PORT: number = parseInt(process.env.PORT || port);
const HOST: string = 'localhost';

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.delete('/clear', (req: Request, res: Response) => {
  res.json(clear());
});

app.use((req: Request, res: Response) => {
  res.status(404).json({ error: '404 Not Found' });
});

const server = app.listen(PORT, HOST, () => {
  console.log(`Express Server started at ${url}:${PORT}`);
});

process.on('SIGINT', () => {
  server.close(() => {
    process.exit();
  });
});
