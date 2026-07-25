// // src/common.ts

// // --- PIN CONSTANTS & LOGIC ---

// export const PL_PIN_RADIUS = 3;
// export const PIN_DIST_X = 20; // distance between pins by X
// export const PIN_DIST_Y = 13; // distance between pins by Y
// export const CENTER_OF_SYMMETRY_X = 180;
// export const SHIFT_TO_CENTER_FIRST_LINE_PINS_Y = 101;

// export function getPinPos(in_X = 0, in_Y = 0) {
//   const res = { x: 0, y: 0 };
//   const centerUp = { x: CENTER_OF_SYMMETRY_X, y: SHIFT_TO_CENTER_FIRST_LINE_PINS_Y };

//   let out_X = 0;

//   if (in_Y % 2) {
//     const num_pin_in_line = 11;
//     // option when there is not an even number of pins in a line
//     const left_pins = (num_pin_in_line - 1) / 2;

//     out_X = centerUp.x - (left_pins * PIN_DIST_X + PL_PIN_RADIUS * left_pins * 2);
//   } else {
//     const num_pin_in_line = 12;
//     // option when there is an even number of pins in a line
//     const left_pins = num_pin_in_line / 2;

//     out_X = centerUp.x - ((left_pins * 2 - 1) * PL_PIN_RADIUS + (left_pins - 0.5) * PIN_DIST_X);
//   }
//   const x_step = PIN_DIST_X; // step between pins by x
//   const pin_r = PL_PIN_RADIUS;
//   out_X += (pin_r * 2 + x_step) * in_X;

//   const out_Y = centerUp.y + (PIN_DIST_Y + PL_PIN_RADIUS * 2) * in_Y;

//   res.x = out_X;
//   res.y = out_Y;
//   return res;
// }

// export function getPinsPositions() {
//   const pins: { x: number; y: number }[] = [];

//   for (let i = 0; i < 15; i++) {
//     let columns = 12;
//     if (i % 2) columns--;
//     for (let j = 0; j < columns; j++) {
//       const { x, y } = getPinPos(j, i);
//       pins.push({ x, y });
//     }
//     columns++;
//   }
//   return pins;
// }

// // --- UTILITIES ---

// // Simple Event Dispatcher
// export function dispatch(name: string, detail?: any) {
//   window.dispatchEvent(new CustomEvent(name, { detail }));
// }

// // Simple Assert
// export function assert(msg?: string, condition?: boolean) {
//   if (condition === false) console.error('Assertion failed:', msg);
// }

// // Random Bool
// export function getRandomBool() {
//   return Math.random() > 0.5;
// }

// // Game Loop (Ticker)
// export class Ticker {
//   private funcs: any[] = [];
//   private running: boolean = false;

//   add(item: any) {
//     this.funcs.push(item);
//     if (!this.running) this.start();
//   }

//   clear() {
//     this.funcs = [];
//     this.running = false;
//   }

//   start() {
//     this.running = true;
//     const loop = () => {
//       if (!this.running) return;
//       this.funcs.forEach(f => {
//         if (f.step) f.step();
//       });
//       requestAnimationFrame(loop);
//     };
//     loop();
//   }
// }

// // Signal for Events
// class Signal {
//   private listeners: Function[] = [];
//   add(fn: Function) {
//     this.listeners.push(fn);
//   }
//   unsubscribe(fn: Function) {
//     this.listeners = this.listeners.filter(l => l !== fn);
//   }
//   emit(data: any) {
//     this.listeners.forEach(fn => fn(data));
//   }
// }

// // --- PHYSICS PLAYER ---

// export class Player {
//   stepSignal: Signal = new Signal();
//   finishSignal: Signal = new Signal();
//   isPlaying: boolean = false;
//   path: any[] = [{ x: 180, y: 100 }];

//   constructor(public scope: any, public pathString: string) {
//     this.simulatePath();
//   }

//   simulatePath() {
//     let x = 180; // Emitter X
//     let y = 100; // Emitter Y

//     // Physics variables
//     let vx = Math.random() - 0.5;
//     let vy = 0;
//     const gravity = 0.2;
//     const friction = 0.5;

//     // Load pins to collide with
//     const pins = getPinsPositions();
//     const ballRadius = 3.5;

//     const checkStart = setInterval(() => {
//       if (this.isPlaying) {
//         clearInterval(checkStart);
//         startDrop();
//       }
//     }, 100);

//     const startDrop = () => {
//       const interval = setInterval(() => {
//         // Apply Gravity
//         vy += gravity;

//         // Move Ball
//         x += vx;
//         y += vy;

//         let currentHit = -1;

//         // Collision Detection with Pins
//         for (let i = 0; i < pins.length; i++) {
//           const p = pins[i];
//           const dx = x - p.x;
//           const dy = y - p.y;
//           const distance = Math.sqrt(dx * dx + dy * dy);
//           const minDist = PL_PIN_RADIUS + ballRadius;

//           if (distance < minDist) {
//             currentHit = i;

//             // Simple Bounce Physics
//             const angle = Math.atan2(dy, dx);

//             // Move ball outside pin
//             x = p.x + Math.cos(angle) * minDist;
//             y = p.y + Math.sin(angle) * minDist;

//             // Random bounce X
//             vx = Math.cos(angle) * 2 + (Math.random() - 0.5);
//             vy = Math.sin(angle) * 2 * friction;
//           }
//         }

//         this.stepSignal.emit({ x, y, hit: currentHit });

//         // Check if bottom reached
//         if (y > 420) {
//           clearInterval(interval);

//           // Calculate Basket Index roughly based on X position
//           const w = 360; // Total width
//           let winIndex = Math.floor(x / (w / 13));
//           if (winIndex < 0) winIndex = 0;
//           if (winIndex > 12) winIndex = 12;

//           this.finishSignal.emit(winIndex);
//         }
//       }, 16);
//     };
//   }

//   clear() {
//     this.isPlaying = false;
//   }
// }

// // // --- COUNTER SETUP ---
// --- PIN CONSTANTS & LOGIC (Integrated) ---
// export const PL_PIN_RADIUS = 3;
// export const PIN_DIST_X = 20; // distance between pins by X
// export const PIN_DIST_Y = 13; // distance between pins by Y
// export const CENTER_OF_SYMMETRY_X = 180;
// export const SHIFT_TO_CENTER_FIRST_LINE_PINS_Y = 101;

// export function getPinPos(in_X = 0, in_Y = 0) {
//   const res = { x: 0, y: 0 };
//   const centerUp = { x: CENTER_OF_SYMMETRY_X, y: SHIFT_TO_CENTER_FIRST_LINE_PINS_Y };

//   let out_X = 0;

//   if (in_Y % 2) {
//     const num_pin_in_line = 11;
//     // option when there is not an even number of pins in a line
//     const left_pins = (num_pin_in_line - 1) / 2;

//     out_X = centerUp.x - (left_pins * PIN_DIST_X + PL_PIN_RADIUS * left_pins * 2);
//   } else {
//     const num_pin_in_line = 12;
//     // option when there is an even number of pins in a line
//     const left_pins = num_pin_in_line / 2;

//     out_X = centerUp.x - ((left_pins * 2 - 1) * PL_PIN_RADIUS + (left_pins - 0.5) * PIN_DIST_X);
//   }
//   const x_step = PIN_DIST_X; // step between pins by x
//   const pin_r = PL_PIN_RADIUS;
//   out_X += (pin_r * 2 + x_step) * in_X;

//   const out_Y = centerUp.y + (PIN_DIST_Y + PL_PIN_RADIUS * 2) * in_Y;

//   res.x = out_X;
//   res.y = out_Y;
//   return res;
// }

// export function getPinsPositions() {
//   const pins: { x: number; y: number }[] = [];

//   for (let i = 0; i < 15; i++) {
//     let columns = 12;
//     if (i % 2) columns--;
//     for (let j = 0; j < columns; j++) {
//       const { x, y } = getPinPos(j, i);
//       pins.push({ x, y });
//     }
//     columns++;
//   }
//   return pins;
// }

// // --- UTILITIES ---

// // Simple Event Dispatcher
// export function dispatch(name: string, detail?: any) {
//   window.dispatchEvent(new CustomEvent(name, { detail }));
// }

// // Simple Assert
// export function assert(msg?: string, condition?: boolean) {
//   if (condition === false) console.error('Assertion failed:', msg);
// }

// // Random Bool
// export function getRandomBool() {
//   return Math.random() > 0.5;
// }

// // Game Loop (Ticker)
// export class Ticker {
//   private funcs: any[] = [];
//   private running: boolean = false;

//   add(item: any) {
//     this.funcs.push(item);
//     if (!this.running) this.start();
//   }

//   clear() {
//     this.funcs = [];
//     this.running = false;
//   }

//   start() {
//     this.running = true;
//     const loop = () => {
//       if (!this.running) return;
//       this.funcs.forEach(f => {
//         if (f.step) f.step();
//       });
//       requestAnimationFrame(loop);
//     };
//     loop();
//   }
// }

// // Signal for Events
// class Signal {
//   private listeners: Function[] = [];
//   add(fn: Function) {
//     this.listeners.push(fn);
//   }
//   unsubscribe(fn: Function) {
//     this.listeners = this.listeners.filter(l => l !== fn);
//   }
//   emit(data: any) {
//     this.listeners.forEach(fn => fn(data));
//   }
// }

// // --- PHYSICS ENGINE (Player) ---

// export class Player {
//   stepSignal: Signal = new Signal();
//   finishSignal: Signal = new Signal();
//   isPlaying: boolean = false;
//   path: any[] = [{ x: 180, y: 100 }];

//   constructor(public scope: any, public pathString: string) {
//     this.simulatePath();
//   }

//   simulatePath() {
//     let x = 180; // Start X (Emitter)
//     let y = 100; // Start Y (Emitter)
//     let vx = (Math.random() - 0.5) * 1; // Initial tiny random push
//     let vy = 0;

//     // Get real pin positions to collide with
//     const pins = getPinsPositions();
//     const BALL_RADIUS = 3.5; // Approx ball radius

//     const checkStart = setInterval(() => {
//       if (this.isPlaying) {
//         clearInterval(checkStart);
//         startDrop();
//       }
//     }, 100);

//     const startDrop = () => {
//       const interval = setInterval(() => {
//         // 1. Gravity
//         vy += 0.25;

//         // 2. Apply Velocity
//         x += vx;
//         y += vy;

//         // 3. Simple Collision Detection with Pins
//         let hit = -1;
//         for (let i = 0; i < pins.length; i++) {
//           const p = pins[i];
//           const dx = x - p.x;
//           const dy = y - p.y;
//           const dist = Math.sqrt(dx * dx + dy * dy);

//           // Check distance (Pin Radius + Ball Radius + Margin)
//           if (dist < PL_PIN_RADIUS + BALL_RADIUS) {
//             hit = i;

//             // BOUNCE PHYSICS
//             // Calculate reflection vector
//             const angle = Math.atan2(dy, dx);
//             const force = 0.5; // Bounciness

//             vx = Math.cos(angle) * 2 + (Math.random() - 0.5); // Add noise so it doesn't get stuck
//             vy = -1.5; // Bounce up slightly

//             // Push ball out of pin to prevent sticking
//             x = p.x + Math.cos(angle) * (PL_PIN_RADIUS + BALL_RADIUS + 1);
//             y = p.y + Math.sin(angle) * (PL_PIN_RADIUS + BALL_RADIUS + 1);
//           }
//         }

//         // 4. Emit update
//         this.stepSignal.emit({ x, y, hit: hit });

//         // 5. Finish Condition (Bottom of screen)
//         if (y > 420) {
//           clearInterval(interval);

//           // Calculate which basket it fell into based on X position
//           // Bounds are approx 0 to 360. 13 baskets.
//           const w = 360;
//           let basketIndex = Math.floor(x / (w / 13));

//           // Clamp index between 0 and 12
//           if (basketIndex < 0) basketIndex = 0;
//           if (basketIndex > 12) basketIndex = 12;

//           this.finishSignal.emit(basketIndex);
//         }
//       }, 16); // ~60 FPS
//     };
//   }

//   clear() {
//     this.isPlaying = false;
//   }
// }

// // // --- COUNTER SETUP ---
// src/common.ts

// --- PIN CONSTANTS & LOGIC ---

export const PL_PIN_RADIUS = 3;
export const PIN_DIST_X = 20; // distance between pins by X
export const PIN_DIST_Y = 13; // distance between pins by Y
export const CENTER_OF_SYMMETRY_X = 180;
export const SHIFT_TO_CENTER_FIRST_LINE_PINS_Y = 101;

export function getPinPos(in_X = 0, in_Y = 0) {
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

export function getPinsPositions() {
  const pins: { x: number; y: number }[] = [];
  for (let i = 0; i < 15; i++) {
    let columns = 12;
    if (i % 2) columns--;
    for (let j = 0; j < columns; j++) {
      const { x, y } = getPinPos(j, i);
      pins.push({ x, y });
    }
    columns++;
  }
  return pins;
}

// --- UTILITIES ---

export function dispatch(name: string, detail?: any) {
  window.dispatchEvent(new CustomEvent(name, { detail }));
}

export function assert(msg?: string, condition?: boolean) {
  if (condition === false) console.error('Assertion failed:', msg);
}

export function getRandomBool() {
  return Math.random() > 0.5;
}

// Game Loop (Ticker)
// common.ts
export class Ticker {
  private funcs: any[] = [];
  private running: boolean = false;

  add(item: any) {
    this.funcs.push(item);
    if (!this.running) this.start();
  }

  // Yeh method add karein
  remove(item: any) {
    this.funcs = this.funcs.filter(f => f !== item);
    if (this.funcs.length === 0) this.running = false;
  }

  clear() {
    this.funcs = [];
    this.running = false;
  }

  start() {
    if (this.running) return;
    this.running = true;
    const loop = () => {
      if (!this.running) return;
      this.funcs.forEach(f => {
        if (f.step) f.step();
      });
      requestAnimationFrame(loop);
    };
    loop();
  }
}

// Ek global ticker instance banayein jo sab jagah share ho
export const globalTicker = new Ticker();

// Signal for Events
class Signal {
  private listeners: Function[] = [];
  add(fn: Function) {
    this.listeners.push(fn);
  }
  unsubscribe(fn: Function) {
    this.listeners = this.listeners.filter(l => l !== fn);
  }

  emit(data: any) {
    this.listeners.forEach(fn => fn(data));
  }
}

// --- PHYSICS PLAYER (Improved for better dropping) ---

export class Player {
  stepSignal: Signal = new Signal();
  finishSignal: Signal = new Signal();
  isPlaying: boolean = false;
  path: any[] = [{ x: 180, y: 100 }];

  constructor(public scope: any, public pathString: string) {
    this.simulatePath();
  }

  simulatePath() {
    // Initial Position (Start slightly randomized to avoid stacking)
    let x = 180 + (Math.random() - 0.5) * 2;
    let y = 100;

    // Physics Constants (Tweaked for "Ache se gire")
    let vx = 0;
    let vy = 0;

    const GRAVITY = 0.25;
    const FRICTION = 0.98;
    const BOUNCINESS_Y = -0.5;
    const BOUNCINESS_X = 0.6;
    const BALL_RADIUS = 3.5;

    // Load pins
    const pins = getPinsPositions();

    const checkStart = setInterval(() => {
      if (this.isPlaying) {
        clearInterval(checkStart);
        startDrop();
      }
    }, 100);

    const startDrop = () => {
      const interval = setInterval(() => {
        // 1. Apply Forces
        vy += GRAVITY;
        vx *= FRICTION; // Dheere dheere side speed kam hogi

        // 2. Update Position
        x += vx;
        y += vy;

        let currentHit = -1;

        // 3. Collision Detection
        for (let i = 0; i < pins.length; i++) {
          const p = pins[i];
          const dx = x - p.x;
          const dy = y - p.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          const minDist = PL_PIN_RADIUS + BALL_RADIUS;

          // Agar ball pin se touch huyi
          if (distance < minDist) {
            currentHit = i;

            // Angle calculate karo
            const angle = Math.atan2(dy, dx);

            // Ball ko pin ke andar ghusne se roko (Push out)
            x = p.x + Math.cos(angle) * minDist;
            y = p.y + Math.sin(angle) * minDist;

            // Physics Reaction (Bounce)
            // Y axis par energy loose karega (Bounce kam)
            vy = vy * BOUNCINESS_Y;

            // X axis par thoda random push milega pin ke shape ke hisab se
            // Agar left side laga to left jayega, right laga to right
            vx += Math.cos(angle) * BOUNCINESS_X;

            // Thoda sa randomness taaki ball ek hi raste par na chale
            vx += (Math.random() - 0.5) * 0.2;
          }
        }

        // 4. Update Game UI
        this.stepSignal.emit({ x, y, hit: currentHit });

        // 5. Check Finish (Bottom of screen)
        if (y > 420) {
          clearInterval(interval);

          const w = 360;
          let winIndex = Math.floor(x / (w / 13));

          // Safety clamp
          if (winIndex < 0) winIndex = 0;
          if (winIndex > 12) winIndex = 12;

          this.finishSignal.emit(winIndex);
        }
      }, 16); // 60 FPS approx
    };
  }

  clear() {
    this.isPlaying = false;
  }
}
