import { useState } from 'react';
import { Accordion } from '../components/Accordion';
import { Filters } from '../components/Filters';
import { PageHeader } from '../components/PageHeader';
import { portfolio } from '../content/portfolio';
import { page, textLink } from '../lib/ui';
import { safeUrl } from '../lib/utils';

export function Writeups() {
  const { writeups } = portfolio;
  const [filter, setFilter] = useState('All');
  const list = writeups.filter(w => filter === 'All' || w.type === filter);
  return <div className={page}>
    <PageHeader title="Write-ups" intro="Notes from labs, capture-the-flag challenges and research." />
    <Filters values={writeups.map(w => w.type)} value={filter} onChange={setFilter} />
    <p className="sr-only" role="status">{list.length} write-ups shown</p>
    <Accordion key={filter} items={list.map(w => {
      const url = safeUrl(w.url);
      return {
        key: String(writeups.indexOf(w)), title: w.title, meta: [w.type, w.date],
        body: <><p>{w.summary}</p>{url ? <a className={textLink} href={url} target="_blank" rel="noopener noreferrer">Read the full write-up</a> : <p>The full write-up is not linked yet.</p>}</>,
      };
    })} />
  </div>;
}
