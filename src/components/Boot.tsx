import { motion } from 'motion/react';
import { useEffect } from 'react';
import { ease, rise } from '../lib/motion';

const lines = ['Establishing secure session', 'Verifying integrity', 'Access granted'];

export function Boot({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const timer = window.setTimeout(onDone, 1600);
    window.addEventListener('keydown', onDone);
    return () => { clearTimeout(timer); window.removeEventListener('keydown', onDone); };
  }, [onDone]);

  return <motion.div role="status" onClick={onDone} exit={{ opacity: 0 }}
    className="boot fixed inset-0 z-[100] grid place-items-center bg-deep font-mono text-lg/8 text-phosphor">
    <motion.div className="w-[min(22rem,85vw)]" initial="hidden" animate="shown" variants={{ hidden: {}, shown: { transition: { staggerChildren: 0.4 } } }}>
      {lines.map(line => <motion.p key={line} variants={rise}>{line}</motion.p>)}
      <div aria-hidden="true" className="my-4 h-1 bg-line">
        <motion.div className="h-full origin-left bg-phosphor" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.5, ease }} />
      </div>
      <button type="button" className="text-moss underline" onClick={onDone}>Skip intro</button>
    </motion.div>
  </motion.div>;
}
