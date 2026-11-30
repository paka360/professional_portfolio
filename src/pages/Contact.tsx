import { motion } from 'motion/react';
import { useState } from 'react';
import { Accordion } from '../components/Accordion';
import { ContactForm } from '../components/ContactForm';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { portfolio } from '../content/portfolio';
import { smooth } from '../lib/motion';
import { btn, page } from '../lib/ui';
import { safeUrl } from '../lib/utils';

export function Contact() {
  const { contact, identity } = portfolio;
  const [copied, setCopied] = useState('');
  const copy = async (value: string, key: string) => {
    try { await navigator.clipboard.writeText(value); setCopied(key); window.setTimeout(() => setCopied(''), 2000); }
    catch { setCopied(`failed-${key}`); }
  };
  const label = (key: string, idle: string) => copied === key ? 'Copied' : copied === `failed-${key}` ? 'Select the text to copy' : idle;

  return <div className={page}>
    <PageHeader title={contact.heading} intro={contact.intro} />
    <motion.div className="grid grid-cols-1 items-start gap-[clamp(2.5rem,7vw,6rem)] nav:grid-cols-[3fr_2fr]" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ ...smooth, delay: 0.2 }}>
      <ContactForm />
      <div>
        <h2 className="mb-5 text-3xl">Direct channels</h2>
        <p className="mb-3 font-mono text-lg wrap-anywhere text-glow">{identity.email}</p>
        <button type="button" className={btn} onClick={() => copy(identity.email, 'email')}>{label('email', 'Copy email')}</button>
        <ul className="mt-8 border-t border-line">{contact.socials.map(s => {
          const url = safeUrl(s.url);
          return url && <li key={s.label}><a className="block border-b border-line px-1 py-3.5 transition-[padding,color] hover:pl-4 hover:text-phosphor" href={url} target="_blank" rel="noopener noreferrer">{s.label}</a></li>;
        })}</ul>
        {contact.pgpFingerprint && <div className="mt-8">
          <h3>PGP fingerprint</h3>
          <code className="my-2 block font-mono wrap-anywhere text-glow">{contact.pgpFingerprint}</code>
          <button type="button" className={btn} onClick={() => copy(contact.pgpFingerprint, 'pgp')}>{label('pgp', 'Copy fingerprint')}</button>
        </div>}
      </div>
    </motion.div>
    {contact.faq.length > 0 && <Reveal className="mt-24">
      <h2 className="mb-8 text-5xl">Common questions</h2>
      <Accordion items={contact.faq.map(f => ({ key: f.question, title: f.question, body: <p>{f.answer}</p> }))} />
    </Reveal>}
  </div>;
}
