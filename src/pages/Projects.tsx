import { useState } from 'react';
import { Filters } from '../components/Filters';
import { PageHeader } from '../components/PageHeader';
import { ProjectList } from '../components/ProjectList';
import { portfolio } from '../content/portfolio';
import { page } from '../lib/ui';

export function Projects() {
  const { projects } = portfolio;
  const [filter, setFilter] = useState('All');
  const list = projects.filter(p => filter === 'All' || p.category === filter);
  return <div className={page}>
    <PageHeader title="Projects" intro="Software, embedded security and web projects. Open a case file to see what went into each one." />
    <Filters values={projects.map(p => p.category)} value={filter} onChange={setFilter} />
    <p className="sr-only" role="status">{list.length} projects shown</p>
    {list.length ? <ProjectList projects={list} /> : <p>Case files will appear here once projects are added.</p>}
  </div>;
}
