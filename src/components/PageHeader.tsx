import { motion } from 'motion/react';
import { rise, stagger } from '../lib/motion';
import { h1 } from '../lib/ui';

export function PageHeader({ title, intro }: { title: string; intro: string }) {
  return <motion.header className="mt-4 mb-12" variants={stagger} initial="hidden" animate="shown">
    <motion.h1 variants={rise} className={`${h1} max-w-[16ch]`}>{title}</motion.h1>
    <motion.p variants={rise} className="mt-5 text-xl">{intro}</motion.p>
  </motion.header>;
}
