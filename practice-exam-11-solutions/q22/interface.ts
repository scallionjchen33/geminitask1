export interface Circle {
  kind: 'circle';
  radius: number;
}

export interface Rect {
  kind: 'rect';
  width: number;
  height: number;
}

export type Shape = Circle | Rect;
