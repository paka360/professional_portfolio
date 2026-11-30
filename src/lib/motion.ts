import type { Transition, Variants } from 'motion/react';

/* One shared motion language for the whole site. */
export const ease: [number, number, number, number] = [0.2, 0.7, 0.2, 1];
export const quick: Transition = { duration: 0.3, ease };
export const smooth: Transition = { duration: 0.65, ease };
export const spring: Transition = { type: 'spring', stiffness: 420, damping: 36 };

export const rise: Variants = {
  hidden: { opacity: 0, y: 22 },
  shown: { opacity: 1, y: 0, transition: smooth },
};
export const stagger: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
