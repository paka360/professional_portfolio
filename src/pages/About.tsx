import { motion } from 'motion/react';
import { FinalCall } from '../components/FinalCall';
import { Flow } from '../components/Flow';
import { Parallax, Reveal } from '../components/Reveal';
import { portfolio } from '../content/portfolio';
import { rise, stagger } from '../lib/motion';
import { btnSolid, h1, h2, split, splitTitle, textLink, tool, tools, wrap } from '../lib/ui';
import type { TimelineEntry } from '../lib/types';
import { safeUrl } from '../lib/utils';

export function About() {
  const { about, identity, experience, education, activities, strengths, certifications, capabilities } = portfolio;
  const photo = safeUrl(identity.photo);
  const resume = safeUrl(identity.resumeFile);
  return <>
    <div className={`${wrap} grid grid-cols-1 items-center gap-[clamp(2rem,7vw,6rem)] pt-[clamp(2.5rem,6vw,5rem)] pb-10 nav:grid-cols-[7fr_4fr]`}>
      <motion.div variants={stagger} initial="hidden" animate="shown">
        <motion.h1 variants={rise} className={`${h1} mb-8`}>{about.heading}</motion.h1>
        {about.paragraphs.map(p => <motion.p key={p} variants={rise} className="mb-5 text-lg">{p}</motion.p>)}
        {resume && <motion.a variants={rise} className={btnSolid} href={resume} download>Download my résumé</motion.a>}
      </motion.div>
      <Parallax distance={24} className="w-[min(100%-14px,24rem)]">
        <figure className="group relative aspect-[4/5] overflow-hidden border border-line bg-raised shadow-[14px_14px_0_-1px_var(--color-canvas),14px_14px_0_0_var(--color-phosphor)]">
          {photo
            ? <motion.img whileHover={{ scale: 1.03 }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="size-full object-cover sepia-50 hue-rotate-60 transition-[filter] duration-500 group-hover:filter-none" src={photo} alt={`Portrait of ${identity.name}`} width={800} height={1000} />
            : <span aria-hidden="true" className="absolute inset-0 grid place-items-center font-display text-[clamp(5rem,11vw,8.5rem)] text-transparent [-webkit-text-stroke:1.5px_var(--color-phosphor)]">{identity.initials}</span>}
        </figure>
      </Parallax>
    </div>

    {about.ethics && <>
      <Flow from="canvas" to="paper" />
      <section className="bg-paper py-16 text-forest"><Reveal className={wrap}>
        <h2 className={`${h2} text-ink`}>Rules of engagement</h2>
        <p className="mt-6 max-w-[34ch] text-2xl">{about.ethics}</p>
      </Reveal></section>
      <Flow from="paper" to="canvas" />
    </>}

    <Flow from="canvas" to="raised" />
    <div className="bg-raised">
      <Timeline heading="Experience" items={experience} />
      <Timeline heading="Education" items={education} />
    </div>
    <Flow from="raised" to="canvas" />

    {certifications.length > 0 && <section className={split}>
      <h2 className={splitTitle}>Certifications</h2>
      <ul>{certifications.map(c => {
        const url = safeUrl(c.verifyUrl);
        return <li key={c.name} className="flex flex-wrap justify-between gap-x-8 gap-y-2 border-b border-line py-5 first:pt-0">
          <div><h3>{c.name}</h3><p>{c.issuer}</p></div>
          <div>{c.status && <p>{c.status}</p>}{url && <a className={textLink} href={url} target="_blank" rel="noopener noreferrer">Verify<span className="sr-only"> {c.name}</span></a>}</div>
        </li>;
      })}</ul>
    </section>}

    <Timeline heading="Leadership and activities" items={activities} />

    {capabilities.length > 0 && <section className={split}>
      <h2 className={splitTitle}>Toolkit</h2>
      <div className="space-y-8">{capabilities.map(c => <Reveal key={c.title}>
        <h3 className="mb-3">{c.title}</h3>
        <ul className={tools}>{c.tools.map(t => <li key={t} className={tool}>{t}</li>)}</ul>
      </Reveal>)}</div>
    </section>}

    {strengths.length > 0 && <section className={split}>
      <h2 className={splitTitle}>How I work</h2>
      <ul className="grid grid-cols-[repeat(auto-fit,minmax(15rem,1fr))] gap-x-8">{strengths.map(s => <li key={s} className="border-b border-line py-3.5 text-glow">{s}</li>)}</ul>
    </section>}

    <FinalCall />
  </>;
}

function Timeline({ heading, items }: { heading: string; items: TimelineEntry[] }) {
  if (!items.length) return null;
  return <section className={split}>
    <h2 className={splitTitle}>{heading}</h2>
    <ol className="border-l border-line">{items.map(item => <li key={item.title} className="relative pb-12 pl-8 last:pb-0 before:absolute before:top-2 before:-left-[5px] before:size-[9px] before:bg-phosphor">
      <Reveal>
        {item.period && <p className="font-mono text-phosphor">{item.period}</p>}
        <h3>{item.title}</h3>
        <p className="mb-1.5 text-glow">{item.place}</p>
        <p>{item.details}</p>
      </Reveal>
    </li>)}</ol>
  </section>;
}
