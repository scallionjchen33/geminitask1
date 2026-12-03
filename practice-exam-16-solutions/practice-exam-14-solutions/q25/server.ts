import express, { Request, Response, NextFunction } from 'express';
import { clear, addBook, getBook, listBooks, borrowBook, returnBook, ApiError } from './library.ts';

const PORT = 49176;
const app = express();
app.use(express.json());

app.delete('/clear', (req: Request, res: Response) => {
  res.json(clear());
});

app.post('/books', (req: Request, res: Response) => {
  const { title, author, copies } = req.body;
  res.json(addBook(title, author, copies));
});

app.get('/books/:id', (req: Request, res: Response) => {
  res.json(getBook(Number(req.params.id)));
});

app.get('/books', (req: Request, res: Response) => {
  const search = typeof req.query.search === 'string' ? req.query.search : undefined;
  const page = req.query.page === undefined ? 1 : Number(req.query.page);
  const limit = req.query.limit === undefined ? 10 : Number(req.query.limit);
  res.json(listBooks(search, page, limit));
});

app.post('/books/:id/borrow', (req: Request, res: Response) => {
  res.json(borrowBook(Number(req.params.id), req.body.memberId));
});

app.post('/books/:id/return', (req: Request, res: Response) => {
  res.json(returnBook(Number(req.params.id), req.body.memberId));
});

app.use((err: unknown, req: Request, res: Response, next: NextFunction) => {
  if (err instanceof ApiError) {
    res.status(err.status).json({ error: err.message });
  } else {
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
