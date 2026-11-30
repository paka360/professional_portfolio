import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef, type ReactNode } from 'react';
import { rise } from '../lib/motion';

/** Reveals content the first time it scrolls into view. */
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  return <motion.div className={className} variants={rise} initial="hidden" whileInView="shown" viewport={{ once: true, margin: '0px 0px -8% 0px' }}>
    {children}
  </motion.div>;
}

/** Moves its content slightly slower than the page. */
export function Parallax({ children, distance = 40, className }: { children: ReactNode; distance?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [-distance, distance]);
  return <div ref={ref} className={className}><motion.div style={{ y: reduced ? 0 : y }}>{children}</motion.div></div>;
}
