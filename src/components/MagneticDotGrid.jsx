import { useEffect, useRef } from 'react';

const GRID_STEP = 28;
const DOT_RADIUS = 1.35;
const INFLUENCE_RADIUS = 148;
const MAX_PUSH_PX = 5.5;

export default function MagneticDotGrid() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;

    let width = canvas.parentElement?.clientWidth || window.innerWidth;
    let height = canvas.parentElement?.clientHeight || window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    let targetX = width * 0.5;
    let targetY = height * 0.5;
    let smoothX = targetX;
    let smoothY = targetY;
    let targetStrength = 0;
    let smoothStrength = 0;
    let rafId = 0;

    const computeSize = () => {
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };

    const drawFrame = () => {
      rafId = 0;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      if (!reducedMotion) {
        smoothX += (targetX - smoothX) * 0.16;
        smoothY += (targetY - smoothY) * 0.16;
        smoothStrength += (targetStrength - smoothStrength) * 0.12;
      } else {
        smoothStrength = 0;
      }

      const active = smoothStrength > 0.003;
      const offset = 14;

      for (let gy = offset; gy < height; gy += GRID_STEP) {
        const dy = gy - smoothY;
        const rowNear = active && Math.abs(dy) < INFLUENCE_RADIUS;

        for (let gx = offset; gx < width; gx += GRID_STEP) {
          let drawX = gx;
          let drawY = gy;
          let r = DOT_RADIUS;
          let red = 20;
          let green = 18;
          let blue = 16;
          let alpha = 0.11;

          if (rowNear) {
            const dx = gx - smoothX;
            const distSq = dx * dx + dy * dy;
            if (distSq < INFLUENCE_RADIUS * INFLUENCE_RADIUS) {
              const dist = Math.sqrt(distSq);
              const t = 1 - dist / INFLUENCE_RADIUS;
              const weight = t * t * smoothStrength;

              if (dist > 0.5) {
                const push = weight * MAX_PUSH_PX;
                drawX = gx + (dx / dist) * push;
                drawY = gy + (dy / dist) * push;
              }

              r = DOT_RADIUS + weight * 0.9;
              red = Math.round(20 + weight * 211);   // 20 -> 231 (#E74416)
              green = Math.round(18 + weight * 50);  // 18 -> 68
              blue = Math.round(16 + weight * 6);    // 16 -> 22
              alpha = 0.11 + weight * 0.37;          // 11% -> 48%
            }
          }

          ctx.fillStyle = `rgba(${red}, ${green}, ${blue}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(drawX, drawY, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      const stillSettling =
        !reducedMotion &&
        (Math.abs(targetStrength - smoothStrength) > 0.003 ||
          (active && (Math.abs(targetX - smoothX) > 0.35 || Math.abs(targetY - smoothY) > 0.35)));

      if (stillSettling) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    const scheduleDraw = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    const onPointerMove = (e) => {
      if (reducedMotion || (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen')) {
        return;
      }
      const rect = canvas.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;

      if (inside) {
        targetX = e.clientX - rect.left;
        targetY = e.clientY - rect.top;
        if (targetStrength === 0) {
          smoothX = targetX;
          smoothY = targetY;
        }
        targetStrength = 1;
      } else {
        targetStrength = 0;
      }
      scheduleDraw();
    };

    const onPointerLeave = () => {
      targetStrength = 0;
      scheduleDraw();
    };

    const onResize = () => {
      computeSize();
      scheduleDraw();
    };

    const onMotionChange = (e) => {
      reducedMotion = e.matches;
      if (reducedMotion) targetStrength = 0;
      scheduleDraw();
    };

    computeSize();
    scheduleDraw();

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);
    window.addEventListener('blur', onPointerLeave);
    window.addEventListener('resize', onResize);
    motionQuery.addEventListener('change', onMotionChange);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
      window.removeEventListener('blur', onPointerLeave);
      window.removeEventListener('resize', onResize);
      motionQuery.removeEventListener('change', onMotionChange);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-dot-canvas" aria-hidden="true" />;
}
