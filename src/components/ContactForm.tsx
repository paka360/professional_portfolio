import { motion } from 'motion/react';
import { useState, type FormEvent } from 'react';
import { portfolio } from '../content/portfolio';
import { btnSolid } from '../lib/ui';

type Name = 'name' | 'email' | 'message';
type Values = Record<Name, string>;
type Status = { kind: 'idle' | 'sending' | 'success' | 'error'; text: string };
const empty: Values = { name: '', email: '', message: '' };

function validate(v: Values): Partial<Values> {
  const errors: Partial<Values> = {};
  if (!v.name.trim()) errors.name = 'Enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) errors.email = 'Enter an email address like name@company.com.';
  if (v.message.trim().length < 10) errors.message = 'Write a message of at least 10 characters.';
  return errors;
}

export function ContactForm() {
  const { identity, contact } = portfolio;
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Partial<Values>>({});
  const [status, setStatus] = useState<Status>({ kind: 'idle', text: '' });
  const [trap, setTrap] = useState('');
  const endpoint = contact.formEndpoint.startsWith('https://') ? contact.formEndpoint : '';
  const sending = status.kind === 'sending';

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) { setStatus({ kind: 'idle', text: '' }); document.getElementById(`field-${first}`)?.focus(); return; }
    if (trap) return; // only automated spam fills the hidden field

    if (!endpoint) {
      const subject = encodeURIComponent(`Portfolio enquiry from ${values.name}`);
      const body = encodeURIComponent(`${values.message}\n\nFrom: ${values.name} <${values.email}>`);
      window.location.href = `mailto:${identity.email}?subject=${subject}&body=${body}`;
      setStatus({ kind: 'success', text: `Your email app should now open with a draft. Press send there to deliver it. If nothing opened, email ${identity.email}.` });
      return;
    }
    setStatus({ kind: 'sending', text: '' });
    const abort = new AbortController();
    const timer = window.setTimeout(() => abort.abort(), 12000);
    try {
      const response = await fetch(endpoint, { method: 'POST', signal: abort.signal, headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify(values) });
      if (!response.ok) throw new Error(String(response.status));
      setValues(empty);
      setStatus({ kind: 'success', text: 'Message sent. Thank you for getting in touch.' });
    } catch {
      setStatus({ kind: 'error', text: `The message was not sent. Try again, or email ${identity.email} directly.` });
    } finally {
      clearTimeout(timer);
    }
  };

  const field = (name: Name, label: string) => {
    const props = {
      id: `field-${name}`, name, value: values[name], required: true,
      'aria-invalid': !!errors[name], 'aria-describedby': errors[name] ? `error-${name}` : undefined,
      className: 'w-full border border-phosphor/55 bg-raised px-4 py-3.5 font-mono text-glow transition-colors focus:border-phosphor aria-invalid:border-amber',
      onChange: (e: { target: { value: string } }) => { setValues(v => ({ ...v, [name]: e.target.value })); setErrors(x => ({ ...x, [name]: undefined })); },
    };
    return <div className="mb-6">
      <label className="mb-1.5 block text-glow" htmlFor={props.id}>{label}</label>
      {name === 'message' ? <textarea rows={6} maxLength={4000} {...props} /> : <input type={name === 'email' ? 'email' : 'text'} autoComplete={name} maxLength={200} {...props} />}
      {errors[name] && <motion.p id={`error-${name}`} className="field-error mt-1.5 text-base text-amber" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }}>{errors[name]}</motion.p>}
    </div>;
  };

  return <form onSubmit={submit} noValidate>
    {field('name', 'Your name')}
    {field('email', 'Your email')}
    {field('message', 'Your message')}
    <div className="absolute -left-[9999px]" aria-hidden="true"><label>Website<input tabIndex={-1} autoComplete="off" value={trap} onChange={e => setTrap(e.target.value)} /></label></div>
    <motion.button whileTap={{ scale: 0.97 }} className={btnSolid} type="submit" disabled={sending}>
      {sending && <motion.span aria-hidden="true" className="size-4 rounded-full border-2 border-current border-r-transparent" animate={{ rotate: 360 }} transition={{ duration: 0.7, ease: 'linear', repeat: Infinity }} />}
      {sending ? 'Sending message' : endpoint ? 'Send message' : 'Write email'}
    </motion.button>
    <p role="status" className={`form-status my-4 wrap-anywhere ${status.kind === 'error' ? 'text-amber' : 'text-glow'}`}>{status.text}</p>
    <p className="text-base">Please don't include passwords or other sensitive data.</p>
  </form>;
}
