import express, { Request, Response, NextFunction } from 'express';
import { clear, addBook, getBook, ApiError } from './library.ts';

const PORT = 49176;
const app = express();
app.use(express.json());

// ------------------------------------------------------------------
// PROVIDED routes
// ------------------------------------------------------------------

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

// ------------------------------------------------------------------
// PART B - write the routes and error handler (8 marks)
//
//  GET  /books?search=&page=&limit=   -> listBooks      (2 marks)
//       search is optional; page defaults to 1 and limit to 10.
//       page and limit arrive as strings: convert them with Number.
//  POST /books/:id/borrow  body { memberId } -> borrowBook   (2 marks)
//  POST /books/:id/return  body { memberId } -> returnBook   (2 marks)
//  Error-handling middleware (2 marks):
//       an ApiError becomes its status code with body { error: message };
//       anything else becomes status 500 with { error: 'Internal server error' }.
// ------------------------------------------------------------------

// TODO: complete me!

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
