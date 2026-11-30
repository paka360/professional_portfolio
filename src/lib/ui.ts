/* Tailwind class groups that are used in more than one place. */
export const wrap = 'mx-auto w-[min(100%-2.5rem,76rem)]';
export const section = `${wrap} py-[clamp(3rem,7vw,6rem)]`;
export const page = `${wrap} min-h-[70vh] pt-[clamp(2.5rem,6vw,5rem)] pb-16`;
export const h1 = 'text-[clamp(2.9rem,8vw,6.5rem)]';
export const h2 = 'text-[clamp(2.2rem,5vw,4rem)]';
export const split = `${section} grid grid-cols-1 items-start gap-[clamp(2rem,6vw,5rem)] nav:grid-cols-[1fr_1.6fr]`;
export const splitTitle = 'text-[clamp(2rem,3.6vw,3rem)]';
export const textLink = 'inline-block border-b border-current py-1 font-semibold text-phosphor transition-colors hover:text-glow';
export const tools = 'flex flex-wrap gap-2 font-mono text-[0.98rem] text-glow';
export const tool = 'border border-line px-3 py-1';

const button = 'relative isolate inline-flex min-h-12 items-center justify-center gap-2.5 overflow-hidden border px-6 py-3 font-semibold transition-colors before:absolute before:inset-0 before:-z-10 before:origin-left before:scale-x-0 before:transition-transform before:duration-300 hover:before:scale-x-100 focus-visible:before:scale-x-100 disabled:cursor-wait disabled:opacity-70';
export const btn = `${button} border-phosphor text-glow before:bg-phosphor hover:text-ink focus-visible:text-ink`;
export const btnSolid = `${button} border-phosphor bg-phosphor text-ink before:bg-glow`;
export const btnInk = `${button} border-ink bg-ink text-glow before:bg-glow hover:text-ink focus-visible:text-ink focus-visible:outline-ink`;
