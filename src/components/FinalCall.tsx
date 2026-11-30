import { portfolio } from '../content/portfolio';
import { href } from '../lib/router';
import { btnInk, wrap } from '../lib/ui';
import { Flow, type Tone } from './Flow';
import { Reveal } from './Reveal';

export function FinalCall({ from = 'canvas' }: { from?: Tone }) {
  return <>
    <Flow from={from} to="phosphor" />
    <section className="bg-phosphor py-[clamp(2.5rem,7vw,6rem)] text-center text-ink">
      <Reveal className={wrap}>
        <h2 className="mx-auto max-w-[14ch] text-[clamp(2.6rem,7vw,6rem)] text-ink">Let's solve a technical problem</h2>
        <p className="mx-auto mt-6 mb-8 font-mono font-bold">{portfolio.identity.availability}</p>
        <a className={`${btnInk} min-h-15 px-9 text-lg`} href={href('contact')}>Start a conversation</a>
      </Reveal>
    </section>
  </>;
}
