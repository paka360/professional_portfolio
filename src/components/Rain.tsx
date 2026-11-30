import { useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

const GLYPHS = 'ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉ0123456789ABCDEF<>/\\{}$#*+=';
const pick = () => GLYPHS[(Math.random() * GLYPHS.length) | 0];

/** Digital rain in which the owner's initials slowly resolve out of the falling code. */
export function Rain({ initials }: { initials: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  pausedRef.current = paused;

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let w = 0, h = 0, cols = 0, rows = 0, cw = 12, ch = 16, raf = 0, last = 0, visible = true;
    let level = new Float32Array(0), found = new Float32Array(0), mask = new Uint8Array(0);
    let chars: string[] = [], heads: number[] = [], speeds: number[] = [];

    const setup = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const wide = w > 820;
      cw = wide ? 11 : 8; ch = wide ? 14 : 11;
      cols = Math.ceil(w / cw); rows = Math.ceil(h / ch);
      const n = cols * rows;
      level = new Float32Array(n); found = new Float32Array(n); mask = new Uint8Array(n);
      chars = Array.from({ length: n }, pick);
      heads = Array.from({ length: cols }, () => Math.random() * rows * 1.6 - rows * 0.6);
      speeds = Array.from({ length: cols }, () => 0.35 + Math.random() * 0.65);

      const off = document.createElement('canvas');
      off.width = Math.ceil(w); off.height = Math.ceil(h);
      const o = off.getContext('2d', { willReadFrequently: true })!;
      const text = initials.trim().slice(0, 3).toUpperCase();
      // Fit the initials into the free space above the headline, so text never covers them.
      const title = canvas.parentElement?.querySelector<HTMLElement>('h1');
      const free = title ? title.getBoundingClientRect().top - r.top : h * 0.45;
      const boxW = wide ? w * 0.52 : w * 0.86;
      const boxH = Math.max(90, free - (wide ? 48 : 76));
      o.font = '100px Anton, Impact, sans-serif';
      const spaced = o as CanvasRenderingContext2D & { letterSpacing?: string };
      spaced.letterSpacing = '9px';
      const m = o.measureText(text);
      const size = Math.min((boxW / Math.max(m.width, 1)) * 100, (boxH / Math.max(m.actualBoundingBoxAscent + m.actualBoundingBoxDescent, 1)) * 100);
      o.font = `${size}px Anton, Impact, sans-serif`;
      spaced.letterSpacing = `${size * 0.09}px`;
      o.textAlign = 'center'; o.textBaseline = 'alphabetic'; o.fillStyle = '#fff';
      const fit = o.measureText(text);
      const middle = (wide ? 24 : 60) + boxH / 2;
      o.fillText(text, wide ? w * 0.7 : w * 0.5, middle + (fit.actualBoundingBoxAscent - fit.actualBoundingBoxDescent) / 2);
      const data = o.getImageData(0, 0, off.width, off.height).data;
      for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
        const px = Math.min(off.width - 1, (x * cw + cw / 2) | 0);
        const py = Math.min(off.height - 1, (y * ch + ch / 2) | 0);
        mask[y * cols + x] = data[(py * off.width + px) * 4 + 3] > 128 ? 1 : 0;
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.font = `${ch - 1}px "Anonymous Pro", monospace`;
      ctx.textBaseline = 'top';
      for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
        const i = y * cols + x;
        const head = Math.floor(heads[x]) === y;
        if (mask[i] && found[i] > 0) { ctx.fillStyle = `rgba(77,255,148,${found[i] * 0.2})`; ctx.fillRect(x * cw, y * ch, cw, ch); }
        const a = mask[i] ? Math.max(found[i] * 0.95, level[i]) : level[i] * 0.4;
        if (a < 0.03) continue;
        ctx.fillStyle = head ? `rgba(230,255,239,${mask[i] ? 1 : 0.7})`
          : mask[i] ? `rgba(130,255,177,${a})` : `rgba(77,255,148,${a})`;
        ctx.fillText(chars[i], x * cw, y * ch);
      }
    };

    let ticks = 0;
    const step = () => {
      if (++ticks > 36) for (let i = 0; i < mask.length; i++) if (mask[i] && !found[i] && Math.random() < 0.05) found[i] = 0.1;
      for (let i = 0; i < level.length; i++) {
        level[i] *= 0.9;
        if (found[i] > 0 && found[i] < 1) found[i] = Math.min(1, found[i] + 0.08);
        if (Math.random() < 0.012) chars[i] = pick();
      }
      for (let x = 0; x < cols; x++) {
        const before = Math.floor(heads[x]);
        heads[x] += speeds[x];
        for (let y = Math.max(0, before); y <= Math.floor(heads[x]) && y < rows; y++) {
          const i = y * cols + x;
          level[i] = 1; chars[i] = pick();
          if (mask[i] && !found[i]) found[i] = 0.1;
        }
        if (heads[x] > rows + Math.random() * 40) heads[x] = -Math.random() * 20;
      }
    };

    const still = () => {
      for (let i = 0; i < level.length; i++) { found[i] = mask[i]; level[i] = Math.random() < 0.18 ? Math.random() * 0.6 : 0; }
      heads = heads.map(() => -1);
      draw();
    };

    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible || pausedRef.current || document.hidden || t - last < 48) return;
      last = t; step(); draw();
    };

    let alive = true, timer = 0;
    const start = () => { if (!alive) return; setup(); ticks = 0; cancelAnimationFrame(raf); if (reduced) still(); else { draw(); raf = requestAnimationFrame(loop); } };
    document.fonts.load('100px Anton').then(start, start);
    let lastW = canvas.clientWidth;
    const ro = new ResizeObserver(() => {
      // Ignore height-only changes from mobile browser toolbars.
      if (Math.abs(canvas.clientWidth - lastW) < 2) return;
      lastW = canvas.clientWidth; clearTimeout(timer); timer = window.setTimeout(start, 200);
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(canvas);
    return () => { alive = false; cancelAnimationFrame(raf); clearTimeout(timer); ro.disconnect(); io.disconnect(); };
  }, [initials, reduced]);

  return <>
    <canvas ref={ref} className="absolute inset-0 size-full" aria-hidden="true" />
    {!reduced && <button type="button" className="absolute top-3 right-3 z-20 border border-line bg-canvas px-3 py-1.5 font-mono text-sm text-moss hover:border-phosphor hover:text-glow" onClick={() => setPaused(p => !p)}>
      {paused ? 'Play background' : 'Pause background'}
    </button>}
  </>;
}
