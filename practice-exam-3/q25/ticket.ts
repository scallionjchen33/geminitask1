export function ticketPrice(age: number, isStudent: boolean, day: string, isMember: boolean): number {
  if (age < 0 || age > 120) {
    throw new Error('Invalid age');
  }
  let price = 20;
  if (age < 12) {
    price = 10;
  } else if (age >= 65 || isStudent) {
    price = 14;
  }
  if (day === 'Tuesday') {
    price = price / 2;
  }
  if (isMember && price > 10) {
    price -= 2;
  }
  return price;
}
