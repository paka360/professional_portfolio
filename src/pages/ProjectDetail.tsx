import { motion } from 'motion/react';
import { hasVisual, ProjectVisual } from '../components/Diagram';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { portfolio } from '../content/portfolio';
import { smooth } from '../lib/motion';
import { href } from '../lib/router';
import { btn, page, textLink, tool, tools } from '../lib/ui';
import type { Project } from '../lib/types';
import { safeUrl } from '../lib/utils';

export function ProjectDetail({ project }: { project: Project }) {
  const { projects } = portfolio;
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const link = safeUrl(project.link);
  const facts = [['Role', project.role], ['Year', project.year], ['Category', project.category]].filter(([, value]) => value);
  const steps = [['The problem', project.problem], ['My approach', project.approach], ['The outcome', project.outcome], ['What I learned', project.lessons]].filter(([, value]) => value);

  return <article className={page}>
    <a className={`${textLink} mb-4`} href={href('projects')}>Back to all projects</a>
    <PageHeader title={project.title} intro={project.summary} />
    <motion.div className={`grid grid-cols-1 items-start gap-10 ${hasVisual(project) ? 'nav:grid-cols-[2fr_1fr]' : ''}`}
      initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ ...smooth, delay: 0.2 }}>
      {hasVisual(project) && <motion.div initial="idle" animate="idle" whileHover="active"><ProjectVisual project={project} describe /></motion.div>}
      <div>
        <dl>
          {facts.map(([label, value]) => <div key={label} className="border-t border-line py-3.5"><dt>{label}</dt><dd className="mt-1 text-glow">{value}</dd></div>)}
          <div className="border-t border-line py-3.5"><dt className="mb-2">Tools</dt><dd><ul className={tools}>{project.tools.map(t => <li key={t} className={tool}>{t}</li>)}</ul></dd></div>
        </dl>
        {link && <a className={btn} href={link} target="_blank" rel="noopener noreferrer">{project.linkLabel || 'View the project'}</a>}
      </div>
    </motion.div>

    <div className="mt-16">{steps.map(([title, text]) => <Reveal key={title}>
      <section className="grid grid-cols-1 gap-3 border-t border-line py-11 nav:grid-cols-[1fr_2fr] nav:gap-8">
        <h2 className="text-[clamp(1.7rem,3vw,2.4rem)]">{title}</h2>
        <p className="text-lg">{text}</p>
      </section>
    </Reveal>)}</div>

    {next && next !== project && <a href={href(`projects/${encodeURIComponent(next.id)}`)} className="mt-12 block border border-line p-8 transition-colors hover:border-phosphor hover:bg-raised">
      <span>Next case file</span>
      <strong className="block font-display text-[clamp(1.8rem,4vw,3rem)] font-normal text-glow">{next.title}</strong>
    </a>}
  </article>;
}
