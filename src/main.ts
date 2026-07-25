import { initGame, startGame } from './ game';
import { triggerFixedGame } from './player';

const app = document.querySelector<HTMLDivElement>('#app')!;

app.innerHTML = `
  <div style="display:flex;justify-content:center;background:#1a1a1a;height:100vh;position:relative;">
    <canvas id="game-canvas"></canvas>

    <div
      style="
        position:fixed;
        top:20px;
        left:20px;
        display:flex;
        align-items:center;
        gap:10px;
        background:#2b2b2b;
        padding:12px;
        border-radius:8px;
      "
    >
      <label style="color:#fff;">Basket</label>

      <input
        id="basket-input"
        type="number"
        min="0"
        max="12"
        value="6"
        style="
          width:60px;
          padding:6px;
          text-align:center;
        "
      />

      <button id="fixed-btn">
        Fixed Drop
      </button>

      <button id="random-btn">
        Random Drop
      </button>
    </div>
  </div>
`;

const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;

const dpr = window.devicePixelRatio || 1;

canvas.width = 350 * dpr;
canvas.height = 600 * dpr;

canvas.style.width = '530px';
canvas.style.height = '900px';

(async () => {
  await initGame();

  // Basket Values
  window.dispatchEvent(
    new CustomEvent('set-basket', {
      detail: ['10', '5', '2', '1', '0.5', '0.2', '0.5', '1', '2', '5', '10', '20', '50'],
    }),
  );

  startGame(canvas);

  const input = document.getElementById('basket-input') as HTMLInputElement;

  // Fixed Drop
  document.getElementById('fixed-btn')?.addEventListener('click', () => {
    const basketIndex = Number(input.value);

    if (isNaN(basketIndex) || basketIndex < 0 || basketIndex > 12) {
      alert('Enter a basket index between 0 and 12');
      return;
    }

    triggerFixedGame(basketIndex);

    console.log('Fixed Basket:', basketIndex);
  });

  // Random Drop (Old Code)
  document.getElementById('random-btn')?.addEventListener('click', () => {
    window.dispatchEvent(
      new CustomEvent('start-game', {
        detail: {
          path: 'dummy-path',
        },
      }),
    );

    console.log('Random Ball Triggered');
  });
})();
