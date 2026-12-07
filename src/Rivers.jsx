import { useEffect, useRef } from 'react';

// Flowing contour lines inspired by Banjarmasin, the "city of a thousand rivers".
// Drawn on a canvas, moves very slowly, pauses when off-screen, static with reduced motion.

const LINE_GAP = 26;           // vertical distance between lines (px)
const STEP = 12;               // horizontal resolution (px)
const SPEED = 0.00006;         // phase change per ms: one slow drift, well under 0.2 Hz
const DRAW_IN_MS = 1400;       // one-time reveal on load

const BASE = 'rgba(110, 110, 110, 0.55)';   // Radix gray-9 (#6e6e6e)
const MAJOR = 'rgba(180, 180, 180, 0.6)';  // Radix gray-11 (#b4b4b4), every 5th line

function yAt(x, i, t) {
  return (
    34 * Math.sin(x / 230 + i * 0.33 + t) +
    20 * Math.sin(x / 101 + i * 0.85 - t * 1.6) +
    9 * Math.sin(x / 47 - i * 0.4 + t * 0.7)
  );
}

export default function Rivers() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    let start = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now) => {
      const elapsed = now - start;
      const t = reduce.matches ? 0 : elapsed * SPEED;
      const reveal = reduce.matches ? 1 : Math.min(1, elapsed / DRAW_IN_MS);
      const eased = 1 - Math.pow(1 - reveal, 3);
      const maxX = w * eased + 40;

      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 1;
      const count = Math.ceil(h / LINE_GAP) + 4;
      for (let i = 0; i < count; i++) {
        const y0 = -2 * LINE_GAP + i * LINE_GAP;
        ctx.beginPath();
        for (let x = -STEP; x <= maxX; x += STEP) {
          const y = y0 + yAt(x, i, t);
          if (x === -STEP) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = i % 5 === 0 ? MAJOR : BASE;
        ctx.stroke();
      }
    };

    let last = 0;
    const loop = (now) => {
      // 30 fps is plenty for a slow drift and halves the work per second
      if (now - last >= 33 || reduce.matches) {
        last = now;
        draw(now);
      }
      if (!reduce.matches && visible && !document.hidden) raf = requestAnimationFrame(loop);
    };

    const restart = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(loop);
    };

    resize();
    restart();

    const ro = new ResizeObserver(() => { resize(); draw(performance.now()); });
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) restart();
    });
    io.observe(canvas);

    const onVisibility = () => { if (!document.hidden) restart(); };
    document.addEventListener('visibilitychange', onVisibility);
    reduce.addEventListener('change', restart);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      reduce.removeEventListener('change', restart);
    };
  }, []);

  return <canvas className="rivers" ref={ref} aria-hidden="true" />;
}
