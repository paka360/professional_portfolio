import { AnimatePresence, motion } from 'motion/react';
import { useId, useState, type ReactNode } from 'react';
import { quick } from '../lib/motion';

export interface AccordionItem { key: string; title: string; meta?: string[]; body: ReactNode }

export function Accordion({ items }: { items: AccordionItem[] }) {
  const [open, setOpen] = useState<string | null>(null);
  const id = useId();
  return <div className="border-t border-line">{items.map(item => {
    const isOpen = open === item.key;
    return <div key={item.key} className="border-b border-line">
      <h3>
        <button type="button" id={`${id}-b-${item.key}`} aria-expanded={isOpen} aria-controls={`${id}-p-${item.key}`} onClick={() => setOpen(isOpen ? null : item.key)}
          className="flex w-full items-center gap-6 px-1 py-6 text-left transition-colors hover:bg-raised">
          <span className="flex flex-1 flex-col gap-1 nav:flex-row nav:items-center nav:justify-between">
            <span>{item.title}</span>
            {item.meta && <span className="flex flex-wrap gap-x-5 font-mono text-base font-normal text-moss">{item.meta.map(m => <span key={m}>{m}</span>)}</span>}
          </span>
          <motion.span aria-hidden="true" className="text-2xl text-phosphor" animate={{ rotate: isOpen ? 45 : 0 }} transition={quick}>+</motion.span>
        </button>
      </h3>
      <div id={`${id}-p-${item.key}`} role="region" aria-labelledby={`${id}-b-${item.key}`}>
        <AnimatePresence initial={false}>
          {isOpen && <motion.div key="body" className="overflow-hidden" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={quick}>
            <div className="space-y-3 px-1 pt-1 pb-7">{item.body}</div>
          </motion.div>}
        </AnimatePresence>
      </div>
    </div>;
  })}</div>;
}
