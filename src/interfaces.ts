export interface IActivePinsItem {
  pinId: number;
  delay: number;
}

export interface IAssets {
  [key: string]: HTMLImageElement | null;
}

export interface IBasketText {
  centerX: number;
  centerY: number;
  halfSizeX: number;
  halfSizeY: number;
}

export interface IMove {
  start: number;
  end: number;
}

export interface IVector {
  x: number;
  y: number;
}
