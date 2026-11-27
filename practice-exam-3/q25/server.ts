import express, { Request, Response } from 'express';
import { ticketPrice } from './ticket';

export const app = express();
app.use(express.json());

app.post('/ticket/price', (req: Request, res: Response) => {
  const { age, isStudent, day, isMember } = req.body;
  try {
    res.json({ price: ticketPrice(age, isStudent, day, isMember) });
  } catch (e) {
    res.status(400).json({ error: 'INVALID_AGE', message: (e as Error).message });
  }
});

if (process.env.NODE_ENV !== 'test') {
  app.listen(3300, () => console.log('Server running on port 3300'));
}
