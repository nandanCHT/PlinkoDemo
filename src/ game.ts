// src/game.ts
import { Player, dispatch, Ticker, assert, getRandomBool } from './common';
import type { IActivePinsItem, IAssets, IBasketText, IMove, IVector } from './interfaces';
import gsap from 'gsap';
import { Point } from './paths';
const scaleCoefficient = 2;
let ballPosition: { x: number; y: number; hit: number } | null = null;

const ticker = new Ticker();

// Make sure these images exist in /public/assets/...
const assetsUrl: Record<string, string> = {
  pin: '/assets/square_plinko/textures/pin.png',
  pinHit: '/assets/square_plinko/textures/pin_hit.png',
  ball: '/assets/square_plinko/textures/ball.png',
  bg: '/assets/square_plinko/textures/bg.webp',
  basket0: '/assets/square_plinko/textures/basket_grey.png',
  basket1: '/assets/square_plinko/textures/basket_green.png',
  basket2: '/assets/square_plinko/textures/basket_blue.png',
  basket3: '/assets/square_plinko/textures/basket_yellow.png',
  basket4: '/assets/square_plinko/textures/basket_red.png',
  basket5: '/assets/square_plinko/textures/basket_pink.png',
  bcomma: '/assets/square_plinko/textures/basket_font/comma.png',
  bx: '/assets/square_plinko/textures/basket_font/x.png',
  b1: '/assets/square_plinko/textures/basket_font/1.png',
  b2: '/assets/square_plinko/textures/basket_font/2.png',
  b3: '/assets/square_plinko/textures/basket_font/3.png',
  b4: '/assets/square_plinko/textures/basket_font/4.png',
  b5: '/assets/square_plinko/textures/basket_font/5.png',
  b6: '/assets/square_plinko/textures/basket_font/6.png',
  b7: '/assets/square_plinko/textures/basket_font/7.png',
  b8: '/assets/square_plinko/textures/basket_font/8.png',
  b9: '/assets/square_plinko/textures/basket_font/9.png',
  b0: '/assets/square_plinko/textures/basket_font/0.png',
  bD: '/assets/square_plinko/textures/basket_font/D.png',
  bO: '/assets/square_plinko/textures/basket_font/O.png',
  bU: '/assets/square_plinko/textures/basket_font/U.png',
  bB: '/assets/square_plinko/textures/basket_font/B.png',
  bL: '/assets/square_plinko/textures/basket_font/L.png',
  bE: '/assets/square_plinko/textures/basket_font/E.png',
  logo: '/assets/square_plinko/textures/logo.png',
  emitter: '/assets/square_plinko/textures/emitter.png',
  emitterEmpty: '/assets/square_plinko/textures/emitter_empty.png',
  wx: '/assets/square_plinko/textures/win_font/x.png',
  w1: '/assets/square_plinko/textures/win_font/1.png',
  w2: '/assets/square_plinko/textures/win_font/2.png',
  w3: '/assets/square_plinko/textures/win_font/3.png',
  w4: '/assets/square_plinko/textures/win_font/4.png',
  w5: '/assets/square_plinko/textures/win_font/5.png',
  w6: '/assets/square_plinko/textures/win_font/6.png',
  w7: '/assets/square_plinko/textures/win_font/7.png',
  w8: '/assets/square_plinko/textures/win_font/8.png',
  w9: '/assets/square_plinko/textures/win_font/9.png',
  w0: '/assets/square_plinko/textures/win_font/0.png',
  fire0: '/assets/square_plinko/textures/fire_effect/fire_000.png',
  fire1: '/assets/square_plinko/textures/fire_effect/fire_001.png',
  fire2: '/assets/square_plinko/textures/fire_effect/fire_002.png',
  fire3: '/assets/square_plinko/textures/fire_effect/fire_003.png',
  fire4: '/assets/square_plinko/textures/fire_effect/fire_004.png',
  fire5: '/assets/square_plinko/textures/fire_effect/fire_005.png',
  fire6: '/assets/square_plinko/textures/fire_effect/fire_006.png',
  fire7: '/assets/square_plinko/textures/fire_effect/fire_007.png',
  fire8: '/assets/square_plinko/textures/fire_effect/fire_008.png',
  fire9: '/assets/square_plinko/textures/fire_effect/fire_009.png',
  fire10: '/assets/square_plinko/textures/fire_effect/fire_010.png',
  fire11: '/assets/square_plinko/textures/fire_effect/fire_011.png',
  fire12: '/assets/square_plinko/textures/fire_effect/fire_012.png',
  fire13: '/assets/square_plinko/textures/fire_effect/fire_013.png',
  fire14: '/assets/square_plinko/textures/fire_effect/fire_014.png',
  fire15: '/assets/square_plinko/textures/fire_effect/fire_015.png',
  fire16: '/assets/square_plinko/textures/fire_effect/fire_016.png',
  fire17: '/assets/square_plinko/textures/fire_effect/fire_017.png',
  fire18: '/assets/square_plinko/textures/fire_effect/fire_018.png',
  fire19: '/assets/square_plinko/textures/fire_effect/fire_019.png',
  fire20: '/assets/square_plinko/textures/fire_effect/fire_020.png',
  fire21: '/assets/square_plinko/textures/fire_effect/fire_021.png',
  fire22: '/assets/square_plinko/textures/fire_effect/fire_022.png',
  fire23: '/assets/square_plinko/textures/fire_effect/fire_023.png',
  fire24: '/assets/square_plinko/textures/fire_effect/fire_024.png',
  fire25: '/assets/square_plinko/textures/fire_effect/fire_025.png',
  fire26: '/assets/square_plinko/textures/fire_effect/fire_026.png',
  fire27: '/assets/square_plinko/textures/fire_effect/fire_027.png',
  fire28: '/assets/square_plinko/textures/fire_effect/fire_028.png',
  fire29: '/assets/square_plinko/textures/fire_effect/fire_029.png',
  fire30: '/assets/square_plinko/textures/fire_effect/fire_030.png',
  fire31: '/assets/square_plinko/textures/fire_effect/fire_031.png',
  fire32: '/assets/square_plinko/textures/fire_effect/fire_032.png',
  fire33: '/assets/square_plinko/textures/fire_effect/fire_033.png',
  fire34: '/assets/square_plinko/textures/fire_effect/fire_034.png',
  fire35: '/assets/square_plinko/textures/fire_effect/fire_035.png',
  fire36: '/assets/square_plinko/textures/fire_effect/fire_036.png',
  fire37: '/assets/square_plinko/textures/fire_effect/fire_037.png',
  fire38: '/assets/square_plinko/textures/fire_effect/fire_038.png',
  winDouble: '/assets/square_plinko/textures/win_double.png',
};

const assets: IAssets = {};

// Added fallback for missing images to prevent crash
function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise(resolve => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => {
      console.warn('Asset not found:', src);
      resolve(img);
    };
    img.src = src;
  });
}

let basketWeights: number[] = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
let basketColors: number[] = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
const basketScaleText: number[] = [];
const basketTextArray: IBasketText[] = [];
const basketBounds: number[] = [];
let basketWinId = -1;

export async function initGame() {
  const assetKeys = Object.keys(assetsUrl);
  const assetPromises = assetKeys.map(key => loadImage(assetsUrl[key]));
  const images = await Promise.all(assetPromises);
  assetKeys.forEach((key, index) => {
    assets[key] = images[index];
  });

  makeFireArray();

  const maxRowId = 14;
  const maxColumns = 12;
  for (let i = 0; i < maxColumns + 1; i++) {
    const { x } = getPinPos(i, maxRowId);
    basketBounds.push(x);
  }

  for (let i = 0; i < 13; i++) basketScaleText.push(1);
  startEmitter();
}

const tweenTarget = { emitterX: 180, emitDone: false, fireTime: -1 };
const activePins: IActivePinsItem[] = [];
let ctx: CanvasRenderingContext2D | null = null;
let firstDraw = true;
const tailPositions: Point[] = [];
const TAIL_LENGTH = 20;
export function pushTailPosition(p: Point) {
  tailPositions.push(p);
  if (tailPositions.length > TAIL_LENGTH) tailPositions.shift();
}

export function clearTail() {
  tailPositions.length = 0;
}
/* ===== BALL ===== */
export function setBallPosition(pos: { x: number; y: number; hit: number } | null) {
  ballPosition = pos;
}
export function getBallPosition() {
  return ballPosition;
}
export function drawGame() {
  if (!ctx) return;

  // Use clearRect as standard, reset() is experimental
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  // bg colors
  makeSprite(assets.logo, CENTER_OF_SYMMETRY_X - 155 / 2, SHIFT_TO_CENTER_FIRST_LINE_PINS_Y - 23 - 78, 155, 78);
  makeSprite(assets.bg, 0, SHIFT_TO_CENTER_FIRST_LINE_PINS_Y - 23, 360, 344);

  for (let i = 0; i < basketWeights.length; i++) {
    let basketBg = assets.basket0;
    switch (basketColors[i]) {
      case 0:
        basketBg = assets.basket0;
        break;
      case 1:
        basketBg = assets.basket1;
        break;
      case 2:
        basketBg = assets.basket2;
        break;
      case 3:
        basketBg = assets.basket3;
        break;
      case 4:
        basketBg = assets.basket4;
        break;
      case 5:
        basketBg = assets.basket5;
        break;
      default:
        assert();
    }
    const w = basketBounds[1] - basketBounds[0];
    // button index colors
    makeSprite(basketBg, basketBounds[i] - w, 380, 24, 39);

    const possibleLetters = '.x1234567890DOUBLE';
    const xSize = [5, 12, 9, 10, 11, 12, 10, 11, 10, 12, 12, 12, 12, 12, 12, 12, 12, 12];
    const ySize = [18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18, 18];
    const textures = [
      assets.bcomma,
      assets.bx,
      assets.b1,
      assets.b2,
      assets.b3,
      assets.b4,
      assets.b5,
      assets.b6,
      assets.b7,
      assets.b8,
      assets.b9,
      assets.b0,
      assets.bD,
      assets.bO,
      assets.bU,
      assets.bB,
      assets.bL,
      assets.bE,
    ];

    let str = 'x' + basketWeights[i].toString();
    if (basketWeights[i] == -1) str = 'DOUBLE';

    const fontHalfWidth = 8.5;

    let scale = basketScaleText[i] || 1;
    let x = basketBounds[i] - w + 5;
    let y = 417;

    const xOld = x;
    const yOld = y;

    if (firstDraw) {
      scale = 1;
      x = x * scaleCoefficient;
      y = y * scaleCoefficient;
    } else {
      if (basketTextArray[i]) {
        x = basketTextArray[i].centerX * scaleCoefficient - basketTextArray[i].halfSizeX * scaleCoefficient * scale;
        y = basketTextArray[i].centerY * scaleCoefficient + basketTextArray[i].halfSizeY * scaleCoefficient * scale;
      }
    }

    const totalWidth = makeText(x, y, str, possibleLetters, xSize, ySize, textures, 0, 0, -1, true, scaleCoefficient * scale, true);

    if (firstDraw) {
      basketTextArray.push({
        centerX: xOld + fontHalfWidth,
        centerY: yOld - totalWidth / 2 / scaleCoefficient,
        halfSizeX: fontHalfWidth,
        halfSizeY: totalWidth / 2 / scaleCoefficient,
      });
    }
  }

  firstDraw = false;

  drawWinFire();

  if (ballPosition) {
    const { hit } = ballPosition;
    if (hit != -1) {
      dispatch('plinko-hit-pin');
      function onTimeoutFinish(it: IActivePinsItem) {
        for (let i = 0; i < activePins.length; i++) {
          if (activePins[i].delay == it.delay) {
            activePins.splice(i, 1);
            break;
          }
        }
      }
      const delayTime = 300;
      let found = false;
      for (let i = 0; i < activePins.length; i++) {
        if (activePins[i].pinId == hit) {
          clearTimeout(activePins[i].delay);
          activePins[i].delay = window.setTimeout(onTimeoutFinish, delayTime, activePins[i]);
          found = true;
          break;
        }
      }
      if (!found) {
        const item: IActivePinsItem = { pinId: hit, delay: 0 };
        item.delay = window.setTimeout(onTimeoutFinish, delayTime, item);
        activePins.push(item);
      }
    }
  }

  const pins = getPinsPositions();
  for (let i = 0; i < pins.length; i++) {
    let pinTex = assets.pin;
    let y = pins[i].y - 4;
    for (let j = 0; j < activePins.length; j++) {
      if (activePins[j].pinId == i) {
        pinTex = assets.pinHit;
        y -= 4;
        break;
      }
    }
    // dot bg
    makeSprite(pinTex, pins[i].x - 7, y, 14, 14);
  }

  let alpha = 1;
  let scale = 1;
  for (let i = tailPositions.length - 1; i >= 0; i--) {
    if (alpha < 0) break;
    ctx.globalAlpha = alpha;
    // bal white smooth aniamtion
    makeSprite(assets.ball, tailPositions[i].x - 15 * scale, tailPositions[i].y - 15 * scale, 30 * scale, 30 * scale);
    alpha -= 1 / tailPositions.length;
    scale -= 1 / tailPositions.length;
  }
  ctx.globalAlpha = 1;

  if (ballPosition) {
    const { x, y } = ballPosition;
    // ball
    makeSprite(assets.ball, x - 15, y - 15, 30, 30);
  }

  let emitSprite = assets.emitter;
  if (tweenTarget.emitDone) emitSprite = assets.emitterEmpty;
  // slidertop
  makeSprite(emitSprite, tweenTarget.emitterX - 15, SHIFT_TO_CENTER_FIRST_LINE_PINS_Y - 23 - 7 - 7, 30, 32);

  if (basketWinId >= 0) {
    if (basketWeights[basketWinId] == -1) {
      const w = basketBounds[1] - basketBounds[0];
      const x = basketBounds[basketWinId] - w / 2;
      makeSprite(assets.winDouble, x - 51, 345, 113, 32);
    } else {
      drawWinFont();
    }
  }
}
// export function setBallPosition(pos: { x: number; y: number; hit: number } | null) {
//   ballPosition = pos;
// }

// // Add this to get current ball position
// export function getBallPosition() {
//   return ballPosition;
// }
let ballGone = false;
let currentPathCoordinates: { x: number; y: number }[] = [];
function launchBall(sourcePath = ''): () => void {
  if (ballGone) return () => {};
  ballGone = false;

  // Fixed 'this' context by passing null
  const player = new Player(null, sourcePath);
  ticker.add(player);

  startEmitterNext(player);

  function onFinish(winBasketIndex: number) {
    console.log(`PATH_FOR_BASKET_${winBasketIndex}:`, JSON.stringify(currentPathCoordinates));
    player.clear();
    player.stepSignal.unsubscribe(onStep);
    player.stepSignal.unsubscribe(onFinish);
    ballPosition = null;
    tailPositions.length = 0;

    if (basketWeights[winBasketIndex] == -1) startBasketScaleWave(true);
    showWin(winBasketIndex);

    if (basketWeights[winBasketIndex] == -1) dispatch('plinko-touch-double');
    else dispatch('plinko-touch-basket');

    setTimeout(() => {
      dispatch('ball-finish', { basketIndex: winBasketIndex });
    }, 2000);
  }

  function onStep(bp: { x: number; y: number; hit: number }) {
    ballPosition = bp;
    tailPositions.push({ x: bp.x, y: bp.y });
    currentPathCoordinates.push({ x: Number(bp.x.toFixed(2)), y: Number(bp.y.toFixed(2)) });
    if (tailPositions.length > TAIL_LENGTH) tailPositions.shift();
  }

  player.stepSignal.add(onStep);
  player.finishSignal.add(onFinish);

  return function () {
    ballGone = false;
    ticker.clear();
    player.finishSignal.unsubscribe(onStep);
    player.finishSignal.unsubscribe(onFinish);
  };
}

export function startGame(canvas: HTMLCanvasElement) {
  ctx = canvas.getContext('2d');
  let destroy: () => void = () => {};
  ticker.add({ step: drawGame });

  // FIXED: Added casting for CustomEvent handlers
  const startGameHandler = ((event: CustomEvent) => {
    const detail = event.detail || {};
    const path = detail.path as string;
    destroy = launchBall(path);
  }) as EventListener;

  const startScaleWaveHandler = (() => {
    startBasketScaleWave(false);
  }) as EventListener;

  const setBasketHandler = ((basketArray: CustomEvent<string[]>) => {
    setBasket(basketArray.detail);
  }) as EventListener;

  window.addEventListener('start-game', startGameHandler);
  window.addEventListener('start-wave', startScaleWaveHandler);
  window.addEventListener('set-basket', setBasketHandler);

  return function () {
    window.removeEventListener('start-game', startGameHandler);
    window.removeEventListener('start-wave', startScaleWaveHandler);
    window.removeEventListener('set-basket', setBasketHandler);
    if (destroy) destroy();
  };
}

function makeSprite(img: HTMLImageElement | null, x = 0, y = 0, width = 0, height = 0) {
  if (!img) return;
  const scaledX = x * scaleCoefficient;
  const scaledY = y * scaleCoefficient;
  const scaledWidth = width * scaleCoefficient;
  const scaledHeight = height * scaleCoefficient;
  ctx?.drawImage(img, scaledX, scaledY, scaledWidth, scaledHeight);
}

// FIXED: `textures` accepts null values now
function makeText(
  x: number,
  y: number,
  showString: string,
  possibleLetters: string,
  xSize: number[],
  ySize: number[],
  textures: (HTMLImageElement | null)[], // <-- Changed type here
  commaShiftX: number,
  commaShiftY: number,
  spacing: number = 0,
  leftAligned: boolean = false,
  scale: number = 1,
  vertical = false,
) {
  if (!ctx) return 0;
  ctx.save();
  ctx.translate(x, y);
  if (vertical) ctx.rotate((-90 * Math.PI) / 180);

  let currentX = 0;
  const images: any[] = [];
  let totalWidth = 0;

  for (let i = 0; i < showString.length; i++) {
    const letter = showString[i];
    const index = possibleLetters.indexOf(letter);
    if (index === -1) continue;
    const img = textures[index];
    const width = xSize[index] * scale;
    const height = ySize[index] * scale;
    images.push({ img, width, height, letter });
  }

  totalWidth = images.reduce((acc, img) => acc + img.width + spacing * scale, 0) - spacing * scale;
  if (!leftAligned) currentX = -totalWidth / 2;

  images.forEach(({ img, width, height, letter }) => {
    let yShift = 0;
    if (letter === '.') {
      yShift = commaShiftY * scale;
      currentX += commaShiftX * scale;
    }
    if (img && ctx) ctx.drawImage(img, currentX, yShift, width, height);
    currentX += width + spacing * scale;
  });

  ctx.restore();
  return totalWidth;
}

const emitterSpeed = 150;

function startEmitterNext(player: Player) {
  for (let i = 0; i < gsapArray.length; i++) gsapArray[i].kill();
  gsapArray.length = 0;

  const xLeft = getPinPos(0, 0).x;
  const xRight = getPinPos(11, 0).x;
  const targetX = player.path[0].x;
  const moveArray: IMove[] = [];
  const addMove = (start = 0, end = 0) => moveArray.push({ start, end });

  if (rightDir) {
    if (targetX >= tweenTarget.emitterX) addMove(tweenTarget.emitterX, targetX);
    else {
      addMove(tweenTarget.emitterX, xRight);
      addMove(xRight, targetX);
    }
  } else {
    if (targetX <= tweenTarget.emitterX) addMove(tweenTarget.emitterX, targetX);
    else {
      addMove(tweenTarget.emitterX, xLeft);
      addMove(xLeft, targetX);
    }
  }

  const time = Math.abs(moveArray[0].start - moveArray[0].end) / emitterSpeed;
  tweenTarget.emitterX = moveArray[0].start;

  gsap.to(tweenTarget, {
    duration: time,
    emitterX: moveArray[0].end,
    ease: 'linear',
    onUpdate: () => {},
    onComplete: () => {
      moveArray.shift();
      if (moveArray.length) {
        const time = Math.abs(moveArray[0].start - moveArray[0].end) / emitterSpeed;
        tweenTarget.emitterX = moveArray[0].start;
        gsap.to(tweenTarget, {
          duration: time,
          emitterX: moveArray[0].end,
          ease: 'linear',
          onUpdate: () => {},
          onComplete: () => {
            player.isPlaying = true;
            tweenTarget.emitDone = true;
          },
        });
      } else {
        player.isPlaying = true;
        tweenTarget.emitDone = true;
      }
    },
  });
}

function startBasketScale(basketId: number, scaleTime: number, targetScale: number, doubleUp = false) {
  const oldScale = basketScaleText[basketId];
  const tweenTarget = { scale: oldScale };

  gsap.to(tweenTarget, {
    duration: scaleTime,
    scale: targetScale,
    ease: 'linear',
    onUpdate: () => {
      basketScaleText[basketId] = tweenTarget.scale;
    },
    onComplete: () => {
      if (doubleUp && basketWeights[basketId] != -1) basketWeights[basketId] *= 2;
      gsap.to(tweenTarget, {
        duration: scaleTime,
        scale: oldScale,
        ease: 'linear',
        onUpdate: () => {
          basketScaleText[basketId] = tweenTarget.scale;
        },
        onComplete: () => {},
      });
    },
  });
}

function startBasketScaleWave(doubleUp = false) {
  const step = 100;
  const scaleTime = 0.1;
  const targetScale = 2;
  startBasketScale(0, scaleTime, targetScale, doubleUp);
  for (let i = 1; i < basketWeights.length; i++) window.setTimeout(startBasketScale, step * i, i, scaleTime, targetScale, doubleUp);
}

export function showWin(inBasketWinId: number) {
  if (basketWinId == -2) return;
  basketWinId = inBasketWinId;
  const fps = 30;
  const totalTime = fireArray.length / fps;
  tweenTarget.fireTime = 0;
  gsap.to(tweenTarget, {
    fireTime: totalTime,
    ease: 'linear',
    onComplete: () => {
      basketWinId = -2;
    },
  });
}

function drawWinFire() {
  if (basketWinId == -1) return;
  const fps = 30;
  const totalTime = fireArray.length / fps;
  const frame = Math.round((fireArray.length - 1) * (tweenTarget.fireTime / totalTime));
  const w = basketBounds[1] - basketBounds[0];
  if (fireArray[frame]) makeSprite(fireArray[frame], basketBounds[basketWinId] - w - 10, 417 - 231 + 2, 50.5, 231);
}

function drawWinFont() {
  if (basketWinId == -1) return;
  const possibleLetters = 'x1234567890';
  const xSize = [17, 16, 18, 18, 21, 21, 21, 21, 21, 21, 21];
  const ySize = [32, 32, 32, 32, 32, 32, 32, 32, 32, 32, 32];
  const textures = [assets.wx, assets.w1, assets.w2, assets.w3, assets.w4, assets.w5, assets.w6, assets.w7, assets.w8, assets.w9, assets.w0];
  const w = basketBounds[1] - basketBounds[0];
  let x = basketBounds[basketWinId] - w / 2;
  const text = 'x' + basketWeights[basketWinId].toString();
  if (basketWinId == 12 && text.length > 2) x -= 20;
  if (basketWinId == 0 && text.length > 2) x += 20;
  makeText(x * scaleCoefficient, 345 * scaleCoefficient, text, possibleLetters, xSize, ySize, textures, 0, 0, 0, false, scaleCoefficient);
}

let rightDir = getRandomBool();
const gsapArray: gsap.core.Tween[] = [];

function startEmitter() {
  const xLeft = getPinPos(0, 0).x;
  const xRight = getPinPos(11, 0).x;
  let bound;
  if (rightDir) bound = xRight;
  else bound = xLeft;
  const time = Math.abs(tweenTarget.emitterX - bound) / emitterSpeed;
  const gs = gsap.to(tweenTarget, {
    duration: time,
    emitterX: bound,
    ease: 'linear',
    onComplete: () => {
      rightDir = !rightDir;
      startEmitter();
    },
  });
  gsapArray.push(gs);
}

export function setBasket(basketArray: string[]) {
  basketWeights = [];
  basketColors = [];
  for (let i = 0; i < basketArray.length; i++) {
    if (basketArray[i] == 'DOUBLE') basketWeights.push(-1);
    else basketWeights.push(parseFloat(basketArray[i]));

    if (basketWeights[i] < 0) basketColors.push(5);
    else if (basketWeights[i] < 10) basketColors.push(0);
    else if (basketWeights[i] < 20) basketColors.push(1);
    else if (basketWeights[i] < 40) basketColors.push(2);
    else if (basketWeights[i] < 100) basketColors.push(3);
    else basketColors.push(4);
  }
}

const fireArray: HTMLImageElement[] = [];

function makeFireArray() {
  const fireAssets = [
    assets.fire0,
    assets.fire1,
    assets.fire2,
    assets.fire3,
    assets.fire4,
    assets.fire5,
    assets.fire6,
    assets.fire7,
    assets.fire8,
    assets.fire9,
    assets.fire10,
    assets.fire11,
    assets.fire12,
    assets.fire13,
    assets.fire14,
    assets.fire15,
    assets.fire16,
    assets.fire17,
    assets.fire18,
    assets.fire19,
    assets.fire20,
    assets.fire21,
    assets.fire22,
    assets.fire23,
    assets.fire24,
    assets.fire25,
    assets.fire26,
    assets.fire27,
    assets.fire28,
    assets.fire29,
    assets.fire30,
    assets.fire31,
    assets.fire32,
    assets.fire33,
    assets.fire34,
    assets.fire35,
    assets.fire36,
    assets.fire37,
    assets.fire38,
  ];
  fireAssets.forEach(img => {
    if (img) fireArray.push(img);
  });
}

export const PL_PIN_RADIUS = 3;
export const PIN_DIST_X = 20;
export const PIN_DIST_Y = 13;
export const CENTER_OF_SYMMETRY_X = 180;
export const SHIFT_TO_CENTER_FIRST_LINE_PINS_Y = 101;

function getPinsPositions() {
  const pins: { x: number; y: number }[] = [];
  for (let i = 0; i < 15; i++) {
    let columns = 12;
    if (i % 2) columns--;
    for (let j = 0; j < columns; j++) {
      const { x, y } = getPinPos(j, i);
      pins.push({ x, y });
    }
  }
  return pins;
}

function getPinPos(in_X = 0, in_Y = 0) {
  const res = { x: 0, y: 0 };
  const centerUp = { x: CENTER_OF_SYMMETRY_X, y: SHIFT_TO_CENTER_FIRST_LINE_PINS_Y };
  let out_X = 0;
  if (in_Y % 2) {
    const num_pin_in_line = 11;
    const left_pins = (num_pin_in_line - 1) / 2;
    out_X = centerUp.x - (left_pins * PIN_DIST_X + PL_PIN_RADIUS * left_pins * 2);
  } else {
    const num_pin_in_line = 12;
    const left_pins = num_pin_in_line / 2;
    out_X = centerUp.x - ((left_pins * 2 - 1) * PL_PIN_RADIUS + (left_pins - 0.5) * PIN_DIST_X);
  }
  const x_step = PIN_DIST_X;
  const pin_r = PL_PIN_RADIUS;
  out_X += (pin_r * 2 + x_step) * in_X;
  const out_Y = centerUp.y + (PIN_DIST_Y + PL_PIN_RADIUS * 2) * in_Y;
  res.x = out_X;
  res.y = out_Y;
  return res;
}
export { getPinsPositions, getPinPos };
