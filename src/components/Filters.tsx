import { motion } from 'motion/react';

export function Filters({ values, value, onChange }: { values: string[]; value: string; onChange: (next: string) => void }) {
  const options = ['All', ...new Set(values)];
  if (options.length < 3) return null;
  return <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter by type">
    {options.map(option => <motion.button key={option} type="button" whileTap={{ scale: 0.96 }} aria-pressed={value === option} onClick={() => onChange(option)}
      className="min-h-11 border border-line px-4 transition-colors hover:border-phosphor aria-[pressed=false]:hover:text-glow aria-pressed:bg-phosphor aria-pressed:text-ink">
      {option}
    </motion.button>)}
  </div>;
}
