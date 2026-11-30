import { useEffect, useRef } from 'react';

const GRID_STEP = 28;
const DOT_RADIUS = 1.35;

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function squareBounds(k) {
  return {
    min: -Math.floor(k / 2),
    max: Math.ceil(k / 2),
  };
}

function buildStageTimes(maxN) {
  const times = [0];
  let acc = 0;
  for (let k = 1; k < maxN; k += 1) {
    // Give 1x1, 2x2, 3x3 slightly longer pauses/transitions so early steps read clearly
    const dur = k <= 3 ? 620 : Math.max(240, 480 - k * 14);
    acc += dur;
    times.push(acc);
  }
  return times;
}

export default function DotGridCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let maxN = 1;
    let stageTimes = [0];
    let rafId = 0;
    let cycleStart = performance.now();

    const computeLayout = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      const colsFit = Math.floor((width - GRID_STEP * 2) / GRID_STEP);
      const rowsFit = Math.floor((height - GRID_STEP * 2) / GRID_STEP);
      maxN = Math.max(2, Math.min(colsFit, rowsFit));
      stageTimes = buildStageTimes(maxN);
    };

    const drawStaticLattice = () => {
      const cx = Math.round(width / 2);
      const cy = Math.round(height / 2);
      const minCol = Math.floor((0 - cx) / GRID_STEP) - 1;
      const maxCol = Math.ceil((width - cx) / GRID_STEP) + 1;
      const minRow = Math.floor((0 - cy) / GRID_STEP) - 1;
      const maxRow = Math.ceil((height - cy) / GRID_STEP) + 1;

      ctx.fillStyle = 'rgba(20, 18, 16, 0.11)';
      for (let r = minRow; r <= maxRow; r += 1) {
        const y = cy + r * GRID_STEP;
        for (let c = minCol; c <= maxCol; c += 1) {
          const x = cx + c * GRID_STEP;
          ctx.beginPath();
          ctx.arc(x, y, DOT_RADIUS, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const renderFrame = (now) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const cx = Math.round(width / 2);
      const cy = Math.round(height / 2);

      if (reducedMotion) {
        drawStaticLattice();
        return;
      }

      const expandDuration = stageTimes[stageTimes.length - 1] || 1000;
      const holdStart = 320;
      const holdMax = 1100;
      const fadeOut = 850;
      const restGap = 280;
      const totalCycle = holdStart + expandDuration + holdMax + fadeOut + restGap;
      const elapsed = (now - cycleStart) % totalCycle;

      let continuousK = 1;
      let overlayAlpha = 1;

      if (elapsed < holdStart) {
        continuousK = 1;
        overlayAlpha = Math.min(1, elapsed / 220);
      } else if (elapsed < holdStart + expandDuration) {
        const tExp = elapsed - holdStart;
        let idx = 0;
        while (idx < stageTimes.length - 2 && stageTimes[idx + 1] <= tExp) {
          idx += 1;
        }
        const segStart = stageTimes[idx];
        const segEnd = stageTimes[idx + 1];
        const localT = (tExp - segStart) / Math.max(1, segEnd - segStart);
        continuousK = 1 + idx + easeInOutCubic(Math.min(1, Math.max(0, localT)));
      } else if (elapsed < holdStart + expandDuration + holdMax) {
        continuousK = maxN;
        overlayAlpha = 1;
      } else if (elapsed < holdStart + expandDuration + holdMax + fadeOut) {
        continuousK = maxN;
        const fadeProgress = (elapsed - holdStart - expandDuration - holdMax) / fadeOut;
        overlayAlpha = 1 - easeInOutCubic(fadeProgress);
      } else {
        continuousK = 1;
        overlayAlpha = 0;
      }

      const kFloor = Math.min(maxN, Math.floor(continuousK));
      const kNext = Math.min(maxN, kFloor + 1);
      const frac = continuousK - kFloor;
      const b0 = squareBounds(kFloor);
      const b1 = squareBounds(kNext);

      const leftUnit = b0.min + (b1.min - b0.min) * frac;
      const rightUnit = b0.max + (b1.max - b0.max) * frac;
      const leftPx = cx + leftUnit * GRID_STEP;
      const topPx = cy + leftUnit * GRID_STEP;
      const rightPx = cx + rightUnit * GRID_STEP;
      const bottomPx = cy + rightUnit * GRID_STEP;
      const sizePx = rightPx - leftPx;

      const minCol = Math.floor((0 - cx) / GRID_STEP) - 1;
      const maxCol = Math.ceil((width - cx) / GRID_STEP) + 1;
      const minRow = Math.floor((0 - cy) / GRID_STEP) - 1;
      const maxRow = Math.ceil((height - cy) / GRID_STEP) + 1;

      // Draw full lattice with subtle frontier illumination where square edge passes
      for (let r = minRow; r <= maxRow; r += 1) {
        const y = cy + r * GRID_STEP;
        const dyEdge = Math.min(Math.abs(y - topPx), Math.abs(y - bottomPx));
        const inRowRange = y >= topPx - GRID_STEP * 0.6 && y <= bottomPx + GRID_STEP * 0.6;

        for (let c = minCol; c <= maxCol; c += 1) {
          const x = cx + c * GRID_STEP;
          let dotAlpha = 0.105;
          let dotR = DOT_RADIUS;

          if (overlayAlpha > 0.01 && inRowRange && x >= leftPx - GRID_STEP * 0.6 && x <= rightPx + GRID_STEP * 0.6) {
            const dxEdge = Math.min(Math.abs(x - leftPx), Math.abs(x - rightPx));
            const edgeDist = Math.min(
              x >= leftPx - 4 && x <= rightPx + 4 ? dyEdge : Infinity,
              y >= topPx - 4 && y <= bottomPx + 4 ? dxEdge : Infinity
            );
            const frontier = Math.max(0, 1 - edgeDist / (GRID_STEP * 1.15));
            const interiorBoost = x >= leftPx && x <= rightPx && y >= topPx && y <= bottomPx ? 0.025 : 0;
            dotAlpha = 0.105 + (interiorBoost + frontier * 0.145) * overlayAlpha;
            dotR = DOT_RADIUS + frontier * 0.55 * overlayAlpha;
          }

          ctx.fillStyle = `rgba(20, 18, 16, ${dotAlpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, dotR, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Draw crisp editorial outer square + subtle burnt-orange corner nodes
      if (overlayAlpha > 0.01 && sizePx > 2) {
        ctx.save();
        ctx.strokeStyle = `rgba(20, 18, 16, ${(0.14 * overlayAlpha).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.strokeRect(leftPx, topPx, sizePx, sizePx);

        const corners = [
          [leftPx, topPx],
          [rightPx, topPx],
          [leftPx, bottomPx],
          [rightPx, bottomPx],
        ];

        ctx.fillStyle = `rgba(231, 68, 22, ${(0.42 * overlayAlpha).toFixed(3)})`;
        corners.forEach(([px, py]) => {
          ctx.beginPath();
          ctx.arc(px, py, DOT_RADIUS + 0.85, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    const handleResize = () => {
      computeLayout();
      if (reducedMotion) {
        renderFrame(performance.now());
      }
    };

    const handleMotionChange = (e) => {
      reducedMotion = e.matches;
      window.cancelAnimationFrame(rafId);
      cycleStart = performance.now();
      rafId = window.requestAnimationFrame(renderFrame);
    };

    computeLayout();
    rafId = window.requestAnimationFrame(renderFrame);
    window.addEventListener('resize', handleResize);
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return <canvas ref={canvasRef} className="dot-grid-canvas" aria-hidden="true" />;
}
