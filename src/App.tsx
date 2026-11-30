import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { Boot } from './components/Boot';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { portfolio } from './content/portfolio';
import { quick } from './lib/motion';
import { href, useRoute } from './lib/router';
import { btnSolid, h1, page } from './lib/ui';
import { session } from './lib/utils';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Home } from './pages/Home';
import { ProjectDetail } from './pages/ProjectDetail';
import { Projects } from './pages/Projects';
import { Writeups } from './pages/Writeups';

interface Route { section: string; title: string; description: string; view: ReactNode }

function resolve(path: string): Route {
  const { identity, hero, projects, writeups } = portfolio;
  const [section, id] = path.split('/');
  const name = identity.name;
  const project = section === 'projects' && id ? projects.find(p => encodeURIComponent(p.id) === id) : undefined;
  if (project) return { section, title: `${project.title} | ${name}`, description: project.summary, view: <ProjectDetail project={project} /> };

  const routes: Route[] = [
    { section: '', title: `${name} | ${identity.role}`, description: hero.summary, view: <Home /> },
    { section: 'about', title: `About | ${name}`, description: `Background, education, experience and certifications of ${name}.`, view: <About /> },
    { section: 'projects', title: `Projects | ${name}`, description: `Embedded security, software and web projects by ${name}.`, view: <Projects /> },
    ...(writeups.length ? [{ section: 'writeups', title: `Write-ups | ${name}`, description: `Security write-ups and lab notes by ${name}.`, view: <Writeups /> }] : []),
    { section: 'contact', title: `Contact | ${name}`, description: `Get in touch with ${name}.`, view: <Contact /> },
  ];
  return (!id && routes.find(r => r.section === section)) || {
    section: '404', title: `Page not found | ${name}`, description: 'This page does not exist.',
    view: <div className={page}>
      <h1 className={h1}>404: path not found</h1>
      <p className="mt-5 mb-8">That address doesn't match any page.</p>
      <a className={btnSolid} href={href('')}>Go to the home page</a>
    </div>,
  };
}

export function App() {
  const path = useRoute();
  const route = resolve(path);
  const reduced = useReducedMotion();
  const main = useRef<HTMLElement>(null);
  const firstPath = useRef(path);
  const [booting, setBooting] = useState(() => portfolio.settings.bootSequence && !session.get('booted'));
  const finishBoot = useCallback(() => { session.set('booted', '1'); setBooting(false); }, []);

  useEffect(() => {
    document.title = route.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', route.description);
  }, [route.title, route.description]);

  useEffect(() => {
    if (path === firstPath.current) return;
    firstPath.current = path;
    main.current?.focus({ preventScroll: true });
  }, [path]);

  const showBoot = booting && !reduced;
  return <MotionConfig reducedMotion="user">
    <AnimatePresence>{showBoot && <Boot key="boot" onDone={finishBoot} />}</AnimatePresence>
    {!showBoot && <>
      <button type="button" onClick={() => main.current?.focus()} className="fixed -top-20 left-4 z-[90] bg-glow px-4 py-2.5 text-ink focus:top-4">Skip to content</button>
      <Header section={route.section} />
      <main id="main" ref={main} tabIndex={-1}>
        {/* The old page leaves before the new one enters. */}
        <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo({ top: 0, behavior: 'instant' })}>
          <motion.div key={path} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={quick}>
            {route.view}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer afterBright={route.section === '' || route.section === 'about'} />
    </>}
  </MotionConfig>;
}
