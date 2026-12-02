export type Grade = 'HD' | 'DN' | 'CR' | 'PS' | 'FL';

export interface Student {
  zid: string;
  name: string;
  marks: number[];
  email?: string;
}
