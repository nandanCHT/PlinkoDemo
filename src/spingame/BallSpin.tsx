import React, { useEffect, useRef } from 'react';
import { Rive, Layout, Fit, Alignment, EventType } from '@rive-app/canvas';

// --- IMPORTS ---
// If these paths are still red, verify the files exist at that exact location relative to this file.
import { RIVE_ANIMATIONS, changeValueOfAnimationText, getAnimationParams, getPrefixText } from '../../utils/animations';

// 🔴 TEMPORARY FIX: Mocking the store to prevent "Cannot find module" error.
// If you have the real file, check the path and uncomment the import below:
// import { allowToBet } from '../../store';
const allowToBet = {
  set: (value: boolean) => console.log('Store updated: allowToBet =', value),
};

// --- TYPES ---
interface BallSpinProps {
  arrMultipliersLeft?: number[];
  arrMultipliersRight?: number[];
}

// --- CONSTANTS ---
const STATE_MACHINE_NAME = 'State Machine 1';
const ARTBOARD_NAME = 'crazy_ballspin';
const SPIN_TRIGGER = 'spin';
const BONUS_TRIGGER = 'bonus';
const WIN_RIGHT_BOOLEAN = 'win_right';

const INDEX_COLOR_LEFT = 'colors_start_left';
const INDEX_COLOR_RIGHT = 'colors_start_right';
const INDEX_COLOR_END = 'colors_end';

const CUSTOM_DPR = 1;

// 🛠️ STATIC RESULT CONFIGURATION
const STATIC_RESULT = {
  side: 'RIGHT',
  multiplier_left: 10,
  multiplier_right: 50,
};

export const BallSpin: React.FC<BallSpinProps> = ({ arrMultipliersLeft = [10, 20, 30], arrMultipliersRight = [5, 15, 25] }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const riveInstance = useRef<Rive | null>(null);

  // Mutable refs (State)
  const animationParams = useRef<Record<string, any>>({});
  const timer = useRef<NodeJS.Timeout | null>(null);
  const timer2 = useRef<NodeJS.Timeout | null>(null);
  const timerAllowBet = useRef<NodeJS.Timeout | null>(null);
  const flag = useRef<boolean>(false);

  // --- HELPER: Set Text ---
  const setTextRun = (arr: number[], side: string, instance: Rive) => {
    // 🟢 FIX: Cast to 'any' to access private 'artboard' property
    const artboard = (instance as any).artboard;

    if (!arr || !instance || !artboard) return;

    arr.forEach((multiplier, index) => {
      const idx = index + 1;
      const prefixText = getPrefixText(multiplier);
      const textVal = `${prefixText}${multiplier}`;

      try {
        changeValueOfAnimationText(artboard, `text_fill_${side}`, textVal);
        changeValueOfAnimationText(artboard, `text_stroke_${side}`, textVal);
        changeValueOfAnimationText(artboard, `text_${idx}_fill_${side}`, textVal);
        changeValueOfAnimationText(artboard, `text_${idx}_stroke_${side}`, textVal);
      } catch (e) {
        console.warn('Rive text update error:', e);
      }
    });
  };

  // --- EFFECT: Rive Initialization ---
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Cleanup previous instance
    if (riveInstance.current) {
      riveInstance.current.cleanup();
    }

    // Initialize Rive
    riveInstance.current = new Rive({
      src: RIVE_ANIMATIONS.BALL_SPIN,
      stateMachines: STATE_MACHINE_NAME,
      canvas: canvas,
      autoplay: true,
      artboard: ARTBOARD_NAME,
      shouldDisableRiveListeners: false,
      layout: new Layout({
        fit: Fit.Cover,
        alignment: Alignment.Center,
      }),
      onLoad: () => {
        if (!riveInstance.current) return;
        riveInstance.current.resizeDrawingSurfaceToCanvas(CUSTOM_DPR);

        animationParams.current = getAnimationParams(riveInstance.current, STATE_MACHINE_NAME, [
          SPIN_TRIGGER,
          BONUS_TRIGGER,
          WIN_RIGHT_BOOLEAN,
          INDEX_COLOR_LEFT,
          INDEX_COLOR_RIGHT,
          INDEX_COLOR_END,
        ]);

        allowToBet.set(false);
        setTextRun(arrMultipliersLeft, 'l', riveInstance.current);
        setTextRun(arrMultipliersRight, 'r', riveInstance.current);

        // ⚡ TRIGGER STATIC RESULT IMMEDIATELY
        setTimeout(() => {
          if (riveInstance.current) {
            handleStaticResult(riveInstance.current);
          }
        }, 500);

        // Optional Listener
        // EventEmitterInstance.on('top-slot-bonusTrigger', () => {
        //   timer.current = setTimeout(() => {
        //     animationParams.current[BONUS_TRIGGER]?.fire();
        //   }, 700);
        // });
      },
      // onStateChange: (event: any) => {
      //   const eventName = event?.data?.[0];
      //   if (eventName === 'end_l' || eventName === 'end_r') {
      //     EventEmitterInstance.emit('promise-end');
      //   }
      // },
    });

    // --- LOGIC: Handle Static Result ---
    const handleStaticResult = (instance: Rive) => {
      // 🟢 FIX: Cast to 'any' here as well
      const artboard = (instance as any).artboard;
      if (!artboard) return;

      if (STATIC_RESULT.side === 'RIGHT') {
        if (animationParams.current[WIN_RIGHT_BOOLEAN]) {
          animationParams.current[WIN_RIGHT_BOOLEAN].value = true;
        }
        if (animationParams.current[INDEX_COLOR_END]) {
          animationParams.current[INDEX_COLOR_END].value = 4;
        }
      }

      animationParams.current[SPIN_TRIGGER]?.fire();

      // Update Result Texts
      changeValueOfAnimationText(artboard, `text_fill_l`, `×${STATIC_RESULT.multiplier_left}`);
      changeValueOfAnimationText(artboard, `text_stroke_l`, `×${STATIC_RESULT.multiplier_left}`);
      changeValueOfAnimationText(artboard, `text_fill_r`, `×${STATIC_RESULT.multiplier_right}`);
      changeValueOfAnimationText(artboard, `text_stroke_r`, `×${STATIC_RESULT.multiplier_right}`);
    };

    // --- EVENT LISTENERS ---
    riveInstance.current.on(EventType.RiveEvent, (event: any) => {
      const eventName = event.data?.name;

      if (eventName === '' && !flag.current) {
        timerAllowBet.current = setTimeout(() => {
          flag.current = true;
          allowToBet.set(true);
        }, 1000);
      }

      if (eventName === 'mult_win_r') {
        timer.current = setTimeout(() => {
          animationParams.current[SPIN_TRIGGER]?.fire();
        }, 2000);

        timer2.current = setTimeout(() => {
          // Add sound logic here if needed
        }, 2500);
      }
    });

    // --- CLEANUP ---
    return () => {
      // EventEmitterInstance.removeListener('top-slot-bonusTrigger');
      riveInstance.current?.cleanup();
      if (timer.current) clearTimeout(timer.current);
      if (timer2.current) clearTimeout(timer2.current);
      if (timerAllowBet.current) clearTimeout(timerAllowBet.current);
    };
  }, [arrMultipliersLeft, arrMultipliersRight]);

  return (
    <div className="absolute inset-0 z-9000 mx-auto h-full w-full">
      <canvas ref={canvasRef} className="h-full w-full" width="500" height="570" />
    </div>
  );
};

export default BallSpin;
