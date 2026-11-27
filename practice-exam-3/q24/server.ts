import express, { Request, Response } from 'express';
import { clear } from './library';

export const app = express();
app.use(express.json());

app.delete('/clear', (req: Request, res: Response) => {
  res.json(clear());
});

// TODO: POST /book/add
// TODO: GET /book/list
// TODO: GET /book/search
// TODO: PUT /book/:bookid/borrow
// TODO: DELETE /book/:bookid

if (process.env.NODE_ENV !== 'test') {
  app.listen(3200, () => console.log('Server running on port 3200'));
}
