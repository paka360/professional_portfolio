import { portfolio } from '../content/portfolio';
import { href } from '../lib/router';
import { safeUrl } from '../lib/utils';
import { wrap } from '../lib/ui';
import { Flow } from './Flow';
import { navItems } from './Header';

export function Footer({ afterBright }: { afterBright: boolean }) {
  const { identity, contact } = portfolio;
  const link = 'inline-block py-1.5 hover:text-phosphor hover:underline';
  return <footer>
    <Flow from={afterBright ? 'phosphor' : 'canvas'} to="deep" />
    <div className="bg-deep pt-8 pb-6">
      <div className={`${wrap} grid grid-cols-2 gap-8 nav:grid-cols-[2fr_1fr_1fr]`}>
        <div className="col-span-2 nav:col-span-1">
          <p className="mb-2 font-display text-3xl text-glow">{identity.name}</p>
          <p>{identity.role}</p>
          <p>{identity.location}</p>
        </div>
        <nav aria-label="Footer"><ul>{navItems.map(n => <li key={n.path}><a className={link} href={href(n.path)}>{n.label}</a></li>)}</ul></nav>
        <ul>{contact.socials.map(s => {
          const url = safeUrl(s.url);
          return url && <li key={s.label}><a className={link} href={url} target="_blank" rel="noopener noreferrer">{s.label}<span className="sr-only"> (opens in a new tab)</span></a></li>;
        })}</ul>
      </div>
      <div className={`${wrap} mt-12 flex flex-wrap justify-between gap-4 border-t border-line pt-5 text-[0.95rem]`}>
        <p>© {new Date().getFullYear()} {identity.name}</p>
        <button type="button" className="py-1 text-phosphor" onClick={() => { window.scrollTo({ top: 0 }); document.getElementById('main')?.focus({ preventScroll: true }); }}>Back to top</button>
      </div>
    </div>
  </footer>;
}
