import { AnimatePresence, motion } from 'motion/react';
import { rise, spring } from '../lib/motion';
import { href } from '../lib/router';
import type { Project } from '../lib/types';
import { hasVisual, ProjectVisual } from './Diagram';

export function ProjectList({ projects }: { projects: Project[] }) {
  return <ul className="relative border-b border-line">
    <AnimatePresence mode="popLayout">
      {projects.map((p, i) => <motion.li key={p.id} layout transition={spring} className="border-t border-line"
        variants={rise} initial="hidden" whileInView="shown" viewport={{ once: true, margin: '0px 0px -8% 0px' }} exit={{ opacity: 0, scale: 0.98 }}>
        <motion.a href={href(`projects/${encodeURIComponent(p.id)}`)} initial="idle" animate="idle" whileHover="active" whileFocus="active"
          className={`row group grid grid-cols-1 items-center gap-[clamp(1.5rem,5vw,4rem)] py-8 nav:py-11 ${hasVisual(p) ? 'nav:grid-cols-2' : ''}`}>
          <div className={i % 2 && hasVisual(p) ? 'nav:order-2' : ''}>
            <h3 className="mb-4 font-display text-[clamp(2rem,4.2vw,3.4rem)]/[1.08] font-normal transition-colors group-hover:text-phosphor">{p.title}</h3>
            <p>{p.summary}</p>
            <p className="my-5 flex flex-wrap gap-x-8 font-mono text-glow"><span>{p.category}</span>{p.year && <span>{p.year}</span>}</p>
            <span className="inline-block border-b-2 border-current font-semibold text-phosphor transition-transform group-hover:translate-x-2">Open case file</span>
          </div>
          <ProjectVisual project={p} />
        </motion.a>
      </motion.li>)}
    </AnimatePresence>
  </ul>;
}
