import { AnimatePresence, motion } from 'motion/react';
import { useState, type KeyboardEvent } from 'react';
import { Decrypt } from '../components/Decrypt';
import { FinalCall } from '../components/FinalCall';
import { Flow } from '../components/Flow';
import { ProjectList } from '../components/ProjectList';
import { Rain } from '../components/Rain';
import { Parallax, Reveal } from '../components/Reveal';
import { portfolio } from '../content/portfolio';
import { quick, rise, spring, stagger } from '../lib/motion';
import { href } from '../lib/router';
import { btn, btnSolid, h2, section, textLink, tool, tools, wrap } from '../lib/ui';

export function Home() {
  const { projects } = portfolio;
  return <>
    <Hero />
    <Flow from="canvas" to="paper" />
    <Dossier />
    <Flow from="paper" to="raised" />
    <Capabilities />
    {projects.length > 0 && <>
      <Flow from="raised" to="canvas" />
      <section className={section}>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <h2 className={h2}>Selected work</h2>
          <a className={textLink} href={href('projects')}>View all projects</a>
        </div>
        <ProjectList projects={projects.slice(0, 3)} />
      </section>
    </>}
    <FinalCall from={projects.length ? 'canvas' : 'raised'} />
  </>;
}

function Hero() {
  const { identity, hero } = portfolio;
  return <section className="relative flex min-h-[max(52rem,calc(100svh-4.2rem))] items-end overflow-hidden bg-[radial-gradient(ellipse_at_70%_30%,#14563a,var(--color-canvas)_70%)] nav:min-h-[max(40rem,calc(100svh-4.2rem))]">
    <Rain initials={identity.initials} />
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-linear-to-t from-canvas from-50% via-canvas/75 via-64% to-transparent to-76% nav:from-18% nav:via-40% nav:to-64%" />
    <div className={`${wrap} relative z-10 pt-52 pb-8 nav:py-12`}>
      <h1 className="text-[clamp(2.6rem,12.5vw,4rem)] leading-none [text-shadow:0_2px_24px_var(--color-canvas)] nav:text-[clamp(3rem,min(7.6vw,11.5vh),7rem)]">
        {hero.headline.map((line, i) => <span key={line} className="block"><Decrypt text={line} delay={0.15 + i * 0.4} /></span>)}
      </h1>
      <motion.div className="mt-8 grid grid-cols-1 items-end gap-6 nav:grid-cols-[1.4fr_1fr] nav:gap-12" variants={stagger} initial="hidden" animate="shown">
        <motion.div variants={rise}>
          <p className="max-w-[44ch] text-xl text-glow">{hero.summary}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <motion.a whileTap={{ scale: 0.97 }} className={btnSolid} href={href('projects')}>{hero.primaryButton}</motion.a>
            <motion.a whileTap={{ scale: 0.97 }} className={btn} href={href('contact')}>{hero.secondaryButton}</motion.a>
          </div>
        </motion.div>
        <motion.div variants={rise} className="w-full border border-t-3 border-line border-t-phosphor bg-deep/90 px-5 py-4 font-mono text-glow nav:max-w-96 nav:justify-self-end">
          <p className="text-phosphor">$ whoami</p>
          <p>{identity.name}</p>
          <p>{identity.role}</p>
          <p>{identity.location}</p>
          <p className="text-phosphor">{identity.availability}</p>
        </motion.div>
      </motion.div>
    </div>
  </section>;
}

function Dossier() {
  const { dossier } = portfolio;
  const [open, setOpen] = useState<boolean[]>([]);
  const allOpen = dossier.facts.every((_, i) => open[i]);
  return <section className="relative overflow-hidden bg-paper py-[clamp(3rem,8vw,6rem)] text-forest">
    <Parallax distance={60} className="pointer-events-none absolute top-4 -right-8">
      <span aria-hidden="true" className="font-mono text-[clamp(3rem,9vw,8rem)]/none font-bold whitespace-nowrap text-forest/10">01001001 01000100</span>
    </Parallax>
    <div className={`${wrap} relative grid grid-cols-1 items-start gap-[clamp(2rem,6vw,6rem)] nav:grid-cols-[7fr_5fr]`}>
      <Reveal>
        <h2 className={`${h2} mb-6 text-ink`}>{dossier.statement}</h2>
        <p className="mb-5 text-lg">{dossier.story}</p>
        <a className={`${textLink} !text-forest focus-visible:outline-ink`} href={href('about')}>Read my story</a>
      </Reveal>
      {dossier.facts.length > 0 && <Reveal className="border border-forest bg-file p-6 shadow-[10px_10px_0_var(--color-forest)]">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b-3 border-double border-forest pb-3">
          <h3 className="text-ink">Personnel file</h3>
          <button type="button" className="py-2 font-mono font-bold underline focus-visible:outline-ink" onClick={() => setOpen(dossier.facts.map(() => !allOpen))}>{allOpen ? 'Redact all' : 'Declassify all'}</button>
        </div>
        <dl>{dossier.facts.map((fact, i) => <div key={fact.label} className="border-b border-forest/25 py-3">
          <dt className="mb-1 text-base">{fact.label}</dt>
          <dd>
            <button type="button" className="redact relative min-h-9 min-w-2/3 px-2 py-1 text-left font-mono font-bold focus-visible:outline-ink" aria-expanded={!!open[i]}
              aria-label={open[i] ? undefined : `Reveal ${fact.label}`} onClick={() => setOpen(current => { const next = [...current]; next[i] = !next[i]; return next; })}>
              <span className={open[i] ? '' : 'invisible'}>{fact.value}</span>
              <motion.span aria-hidden="true" className="absolute inset-0 origin-right bg-ink" initial={false} animate={{ scaleX: open[i] ? 0 : 1 }} transition={quick} />
            </button>
          </dd>
        </div>)}</dl>
        <p className="mt-3 text-base">Select a dark bar to reveal it.</p>
      </Reveal>}
    </div>
  </section>;
}

function Capabilities() {
  const { capabilities } = portfolio;
  const [active, setActive] = useState(0);
  if (!capabilities.length) return null;
  const current = capabilities[active];

  const onKeyDown = (e: KeyboardEvent) => {
    const step = ['ArrowDown', 'ArrowRight'].includes(e.key) ? 1 : ['ArrowUp', 'ArrowLeft'].includes(e.key) ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + capabilities.length) % capabilities.length;
    setActive(next);
    document.getElementById(`tab-${next}`)?.focus();
  };

  return <section className="bg-raised">
    <div className={section}>
      <Reveal><h2 className={h2}>What I work with</h2></Reveal>
      <div className="mt-10 grid grid-cols-1 border-y border-line nav:grid-cols-[5fr_7fr]">
        <div role="tablist" aria-label="Skill areas" aria-orientation="vertical" className="flex flex-col" onKeyDown={onKeyDown}>
          {capabilities.map((c, i) => <button key={c.title} id={`tab-${i}`} type="button" role="tab" aria-selected={i === active} aria-controls="tab-panel"
            tabIndex={i === active ? 0 : -1} onClick={() => setActive(i)}
            className="relative isolate border-b border-line px-4 py-5 text-left font-display text-[clamp(1.35rem,2.6vw,2rem)]/[1.2] transition-colors last:border-b-0 aria-[selected=false]:hover:text-glow aria-selected:text-ink">
            {i === active && <motion.span layoutId="tab-fill" aria-hidden="true" className="absolute inset-0 -z-10 bg-phosphor" transition={spring} />}
            {c.title}
          </button>)}
        </div>
        <div id="tab-panel" role="tabpanel" aria-labelledby={`tab-${active}`} tabIndex={0} className="bg-deep p-[clamp(1.5rem,4vw,3.5rem)] nav:min-h-72">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={current.title} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={quick}>
              <p className="mb-10 text-xl text-glow">{current.description}</p>
              <h3 className="mb-3">Skills and tools</h3>
              <ul className={tools}>{current.tools.map(t => <li key={t} className={tool}>{t}</li>)}</ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  </section>;
}
