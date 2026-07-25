// engine/state.ts
export const ballGone = { value: false };

export type BallPosition = {
  x: number;
  y: number;
  hit: number;
} | null;

let _ballPosition: BallPosition = null;

export function setBallPosition(pos: BallPosition) {
  _ballPosition = pos;
}

export function getBallPosition() {
  return _ballPosition;
}

export const tailPositions: { x: number; y: number }[] = [];
export const tailLength = 20;

export interface ITicker {
  add: (obj: { step: () => void }) => void;
  remove: (obj: { step: () => void }) => void;
}

// export declare const ticker: ITicker;

export declare function drawGame(): void;
export declare function showWin(index: number): void;

export declare function dispatch(event: string, payload?: any): void;
export interface ITicker {
  add: (obj: { step: () => void }) => void;
  remove: (obj: { step: () => void }) => void;
}

export const ticker: ITicker = {
  add() {},
  remove() {},
};
