import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { useRef } from 'react';

export type Tone = 'canvas' | 'raised' | 'paper' | 'phosphor' | 'deep';
const COLUMNS = 64, ROWS = 6, CELL = 24;
const LAGS = [24, 42, 60, 78, 96, 114];

// A fixed pattern, thin at the top and dense at the bottom, grouped by how far each column travels.
const groups = LAGS.map((lag, g) => ({
  lag,
  cells: Array.from({ length: COLUMNS }, (_, x) => x).filter(x => (x * 47) % LAGS.length === g)
    .flatMap(x => Array.from({ length: ROWS }, (_, y) => y)
      .filter(y => ((x * 73 + y * 151 + x * y * 17 + 11) % 101) / 101 < (y + 0.7) / (ROWS + 0.6))
      .map(y => ({ x, y }))),
}));

/** Joins two sections: the colours blend while blocks of the next colour settle into place. */
export function Flow({ from, to }: { from: Tone; to: Tone }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end 70%'] });
  const start = `var(--color-${from})`, end = `var(--color-${to})`;
  return <div ref={ref} aria-hidden="true" className="-mb-px h-22 overflow-hidden nav:h-36"
    style={{ background: `linear-gradient(to bottom, ${start}, color-mix(in oklab, ${start} 62%, ${end}) 55%, ${end})` }}>
    <svg className="block size-full" viewBox={`0 0 ${COLUMNS * CELL} ${ROWS * CELL}`} preserveAspectRatio="xMidYMax slice" style={{ fill: end }}>
      {groups.map(g => <Drip key={g.lag} progress={scrollYProgress} lag={g.lag} cells={g.cells} />)}
    </svg>
  </div>;
}

function Drip({ progress, lag, cells }: { progress: MotionValue<number>; lag: number; cells: { x: number; y: number }[] }) {
  const reduced = useReducedMotion();
  const y = useTransform(progress, [0, 1], [lag, 0]);
  return <motion.g style={{ y: reduced ? 0 : y }}>
    {cells.map(c => <rect key={`${c.x}-${c.y}`} x={c.x * CELL} y={c.y * CELL} width={CELL + 0.5} height={CELL + 0.5} />)}
  </motion.g>;
}
