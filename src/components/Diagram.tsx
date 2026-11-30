import { motion, type Variants } from 'motion/react';
import type { ReactNode } from 'react';
import type { Project } from '../lib/types';
import { safeUrl } from '../lib/utils';

export const hasVisual = (p: Project) => !!safeUrl(p.image) || p.visual !== '';

/* These variants follow the nearest parent that sets whileHover="active". */
const signal: Variants = {
  idle: { opacity: 0, strokeDashoffset: 0 },
  active: { opacity: 1, strokeDashoffset: -36, transition: { opacity: { duration: 0.15 }, strokeDashoffset: { duration: 1.6, ease: 'linear', repeat: Infinity } } },
};
const zoom: Variants = { idle: { scale: 1 }, active: { scale: 1.04 } };

/** A project screenshot if one is set, otherwise that project's diagram. */
export function ProjectVisual({ project, describe = false }: { project: Project; describe?: boolean }) {
  const image = safeUrl(project.image);
  const frame = 'relative aspect-[10/7] overflow-hidden border border-line';
  if (image) return <figure className={frame}>
    <motion.img variants={zoom} className="size-full object-cover" src={image} alt={project.imageAlt || `Screenshot of ${project.title}`} loading="lazy" width={1200} height={840} />
  </figure>;
  if (!project.visual) return null;
  const { label, drawing } = diagrams[project.visual];
  return <figure className={`${frame} bg-[radial-gradient(circle_at_50%_45%,#1a6a47,#0f4a31_75%)]`}>
    <svg className="size-full" viewBox="0 0 400 280" {...(describe ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}>{drawing}</svg>
  </figure>;
}

function Box({ x, y, w, h = 48, title, sub, main = false }: { x: number; y: number; w: number; h?: number; title: string; sub?: string; main?: boolean }) {
  const cx = x + w / 2;
  return <g className="font-mono [text-anchor:middle]">
    <rect x={x} y={y} width={w} height={h} className={`stroke-phosphor ${main ? 'fill-phosphor' : 'fill-deep'}`} strokeWidth={1.25} />
    <text x={cx} y={y + h / 2 + (sub ? -4 : 5)} className={`font-bold ${main ? 'fill-ink text-[19px]' : 'fill-glow text-[16px]'}`}>{title}</text>
    {sub && <text x={cx} y={y + h / 2 + 15} className={`text-[13.5px] ${main ? 'fill-ink' : 'fill-moss'}`}>{sub}</text>}
  </g>;
}
const Wire = ({ d }: { d: string }) => <>
  <path d={d} className="fill-none stroke-phosphor/60" strokeWidth={1.5} />
  <motion.path d={d} variants={signal} className="fill-none stroke-glow" strokeWidth={2.5} strokeDasharray="6 12" />
</>;
const Tip = ({ x, y, turn = 0 }: { x: number; y: number; turn?: number }) =>
  <path className="fill-phosphor" transform={`translate(${x} ${y}) rotate(${turn})`} d="M-5 -7L0 0L5 -7Z" />;
const RIGHT = -90, UP = 180;

const diagrams: Record<Exclude<Project['visual'], ''>, { label: string; drawing: ReactNode }> = {
  intrusion: {
    label: 'Diagram: motion detection and RFID access control connect to an ESP32 microcontroller in a home security system.',
    drawing: <>
      <Wire d="M100 70V98H165V112" /><Wire d="M300 70V98H235V112" /><Wire d="M200 192V218" />
      <Tip x={165} y={112} /><Tip x={235} y={112} /><Tip x={200} y={218} />
      <Box x={20} y={20} w={160} h={50} title="Motion sensor" sub="detects movement" />
      <Box x={220} y={20} w={160} h={50} title="RFID reader" sub="access control" />
      <path className="stroke-phosphor" strokeWidth={3} d="M118 130H132M268 130H282M118 146H132M268 146H282M118 162H132M268 162H282M118 178H132M268 178H282" />
      <Box x={132} y={112} w={136} h={80} title="ESP32" sub="microcontroller" main />
      <Box x={90} y={218} w={220} h={44} title="Home security system" />
    </>,
  },
  learning: {
    label: 'Diagram: students, teachers and parents use the LoSkool Python app, covering quizzes, materials and progress, with data in SQLite. It is aimed at places with limited internet.',
    drawing: <>
      <Wire d="M70 62V104" /><Wire d="M200 62V104" /><Wire d="M330 62V104" /><Wire d="M200 176V204" />
      <Tip x={70} y={104} /><Tip x={200} y={104} /><Tip x={330} y={104} /><Tip x={200} y={204} />
      <Box x={16} y={20} w={108} h={42} title="Students" />
      <Box x={146} y={20} w={108} h={42} title="Teachers" />
      <Box x={276} y={20} w={108} h={42} title="Parents" />
      <Box x={16} y={104} w={368} h={72} title="LoSkool (Python)" sub="quizzes, materials, progress" main />
      <Box x={90} y={204} w={220} h={50} title="SQLite" sub="data management" />
      <text x="200" y="272" className="fill-glow font-mono text-[13.5px] [text-anchor:middle]">for limited-internet settings</text>
    </>,
  },
  assistant: {
    label: 'Diagram: voice goes through Vosk speech recognition to the Lauri desktop app, which uses the Gemini API for AI conversation and runs controlled commands.',
    drawing: <>
      <Wire d="M96 38H128" /><Wire d="M193 64V108" /><Wire d="M270 140H322V68" /><Wire d="M200 176V214" />
      <Tip x={128} y={38} turn={RIGHT} /><Tip x={193} y={108} /><Tip x={322} y={68} turn={UP} /><Tip x={200} y={214} />
      <Box x={14} y={16} w={82} h={44} title="Voice" />
      <Box x={128} y={12} w={130} h={52} title="Vosk" sub="speech to text" />
      <Box x={272} y={16} w={114} h={52} title="Gemini" sub="AI API" />
      <Box x={116} y={108} w={154} h={68} title="Lauri" sub="PySide6 desktop" main />
      <Box x={90} y={214} w={220} h={52} title="Controlled commands" sub="desktop actions" />
    </>,
  },
  deploy: {
    label: 'Diagram: the portfolio was built with React, Vite and Tailwind CSS, managed with Git and GitHub, and deployed on Vercel.',
    drawing: <>
      <Wire d="M64 68V96H200V114" /><Wire d="M200 68V114" /><Wire d="M336 68V96H200V114" /><Wire d="M200 170V206" />
      <Tip x={200} y={114} /><Tip x={200} y={206} />
      <Box x={16} y={24} w={96} h={44} title="React" />
      <Box x={152} y={24} w={96} h={44} title="Vite" />
      <Box x={288} y={24} w={96} h={44} title="Tailwind" />
      <Box x={90} y={114} w={220} h={56} title="Git and GitHub" sub="source control" />
      <Box x={90} y={206} w={220} h={56} title="Vercel" sub="deployment" main />
    </>,
  },
};
