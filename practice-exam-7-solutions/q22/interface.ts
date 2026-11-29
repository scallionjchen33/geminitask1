export type Visibility = 'private' | 'public';

export interface CalendarEvent {
  title: string;
  start: number;
  end?: number;
}
