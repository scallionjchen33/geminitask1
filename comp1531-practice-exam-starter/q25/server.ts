import express, { Request, Response } from 'express';
import cors from 'cors';
import { port, url } from './config.json';
import { evaluateLoan } from './loan';

const PORT: number = parseInt(process.env.PORT || port);
const HOST: string = 'localhost';

const app = express();
app.use(cors());
app.use(express.json());

app.post('/loan/evaluate', (req: Request, res: Response) => {
  const { application } = req.body;
  const outcome = evaluateLoan(application);
  res.json({ outcome });
});

const server = app.listen(PORT, HOST, () => {
  console.log(`Server running at ${url}:${PORT}`);
});
