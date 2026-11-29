let loans: Loan[] = [];

type Loan = {
  loanId: number;
  title: string;
  member: string;
  returned: boolean;
};

/**
 * Find a loan by its id
 * @param {number} loanId - The id of the loan
 * @returns {Loan | undefined} If the loan exists, returns the loan object that includes
 * loanId (number), title (string), member (string) and returned (boolean).
 * Otherwise returns undefined.
 */
export function findLoan(loanId: number): Loan | undefined {
  return loans.find(l => l.loanId === loanId);
}

/**
 * Borrow a book for a member. A title can only be on loan to one member at a time.
 * @param {string} title - The title of the book
 * @param {string} member - The name of the member borrowing the book
 * @returns {{ loanId: number } | { error: string }} - The new loanId on success,
 * or an error object if the book is already on loan.
 */
export function borrowBook(title: string, member: string): { loanId: number } | { error: string } {
  if (loans.find(l => l.title === title && !l.returned)) {
    return { error: 'Book already on loan' };
  }
  const loanId = loans.length + 1;
  const loan = { loanId: loanId, title: title, member: member, returned: false };
  loans.push(loan);
  return { loanId: loanId };
}

/**
 * Return a borrowed book and calculate any fine (50 cents per day late).
 * @param {number} loanId - The id of the loan
 * @param {number} daysLate - How many days late the book is (0 or less means on time)
 * @returns {{ fine: number } | { error: string }} - The fine in dollars on success,
 * or an error object if the loan does not exist.
 */
export function returnBook(loanId: number, daysLate: number): { fine: number } | { error: string } {
  const loan = findLoan(loanId);
  if (!loan) {
    return { error: 'Invalid loan id' };
  }
  loan.returned = true;
  const fine = daysLate > 0 ? daysLate * 0.5 : 0;
  return { fine: fine };
}

/**
 * Clear all loans
 * @returns {{}} - empty object
 */
export function clear(): object {
  loans = [];
  return {};
}
