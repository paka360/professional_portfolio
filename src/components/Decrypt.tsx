import { animate, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';

const CIPHER = 'ABCDEF0123456789#$%&<>/';

/** Text that "decrypts" once. Screen readers always get the real text. */
export function Decrypt({ text, delay = 0 }: { text: string; delay?: number }) {
  const reduced = useReducedMotion();
  const [output, setOutput] = useState(text);

  useEffect(() => {
    if (reduced) { setOutput(text); return; }
    const controls = animate(0, text.length, {
      duration: 0.9, delay, ease: 'linear',
      onUpdate: done => setOutput([...text].map((c, i) => i < done || c === ' ' ? c : CIPHER[Math.floor(Math.random() * CIPHER.length)]).join('')),
      onComplete: () => setOutput(text),
    });
    return () => controls.stop();
  }, [text, delay, reduced]);

  // The invisible real text reserves the space, so the layout never shifts.
  return <span className="grid">
    <span className="sr-only">{text}</span>
    <span aria-hidden="true" className="invisible [grid-area:1/1]">{text}</span>
    <span aria-hidden="true" className="min-w-0 [grid-area:1/1]">{output}</span>
  </span>;
}
