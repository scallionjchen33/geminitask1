export interface Poll {
  pollId: number;
  question: string;
  votes: Record<string, number>;
}

export interface ErrorObject {
  error: string;
}
