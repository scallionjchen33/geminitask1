import express, { json, Request, Response } from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { port, url } from './config.json';
import { evaluateCreditCard } from "./credit";

const PORT: number = parseInt(process.env.PORT || port);
const HOST: string = process.env.IP || '127.0.0.1';

const app = express();
app.use(cors());
app.use(json());
app.use(morgan('dev'));

app.post('/credit/evaluate', (req: Request, res: Response) => {
  const { profile } = req.body;
  const decision = evaluateCreditCard(profile);
  res.json({ decision });
});

const server = app.listen(PORT, HOST, () => {
  console.log(`Server running at ${url}:${PORT}`);
});
server.on('error', console.error);
