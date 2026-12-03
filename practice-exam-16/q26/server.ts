import express, { Request, Response } from 'express';
import { parkingFee } from './parking.ts';

const PORT = 49177;
const app = express();
app.use(express.json());

app.post('/parking/fee', (req: Request, res: Response) => {
  const { minutes, vehicle, hasPermit } = req.body;
  if (typeof minutes !== 'number') {
    res.status(400).json({ error: 'minutes must be a number' });
    return;
  }
  if (typeof vehicle !== 'string') {
    res.status(400).json({ error: 'vehicle must be a string' });
    return;
  }
  if (typeof hasPermit !== 'boolean') {
    res.status(400).json({ error: 'hasPermit must be a boolean' });
    return;
  }
  try {
    res.json({ fee: parkingFee(minutes, vehicle as never, hasPermit) });
  } catch (e) {
    res.status(400).json({ error: (e as Error).message });
  }
});

const server = app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});

// Lets c8 write its coverage report when you press Ctrl+C.
/* c8 ignore start */
process.on('SIGINT', () => {
  server.close();
  process.exit(0);
});
/* c8 ignore stop */
