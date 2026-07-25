// src/player.ts

import { pushTailPosition, setBallPosition, showWin } from './ game';
import { dispatch, globalTicker } from './common';
import { PREDEFINED_PATHS, Point } from './paths';

// Use simple boolean for ballGone
let ballGone = false;
const tailPositions: Point[] = [];
const tailLength = 20;

export function triggerFixedGame(targetBasket: number) {
  const availablePath = PREDEFINED_PATHS[targetBasket];
  if (!availablePath) {
    console.error(`No path defined for basket ${targetBasket}`);
    return;
  }

  startManualPathBall(availablePath, targetBasket);
}

function startManualPathBall(path: Point[], targetIndex: number) {
  if (ballGone) return;

  ballGone = true;
  tailPositions.length = 0;
  let frame = 0;

  const moveTicker = {
    step: () => {
      if (frame < path.length) {
        const pos = path[frame];

        // Update ball position
        setBallPosition({
          x: pos.x,
          y: pos.y,
          hit: -1,
        });
        pushTailPosition({ x: pos.x, y: pos.y });
        // Add to trail
        tailPositions.push({ x: pos.x, y: pos.y });
        if (tailPositions.length > tailLength) {
          tailPositions.shift();
        }

        frame++;
      } else {
        // Ball reached target
        globalTicker.remove(moveTicker);

        // Show win animation
        showWin(targetIndex);

        // Reset ball
        setTimeout(() => {
          setBallPosition(null);
          tailPositions.length = 0;
          ballGone = false;

          // Dispatch finish event
          dispatch('ball-finish', { basketIndex: targetIndex });
        }, 2000);
      }
    },
  };

  globalTicker.add(moveTicker);
}

// Add this function to properly handle the ticker
export function getGlobalTicker() {
  return globalTicker;
}
