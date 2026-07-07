import { useMemo, useState } from 'react';
import { ExternalLink, Github, Search } from 'lucide-react';
import EmptyState from '../components/EmptyState.jsx';
import Loader from '../components/Loader.jsx';
import { api } from '../services/api.js';
import { useApi } from '../hooks/useApi.js';
import { assetUrl } from '../utils/assetUrl.js';

export default function Projects() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [technology, setTechnology] = useState('');
  const [page, setPage] = useState(1);
  const params = `?search=${encodeURIComponent(query)}&category=${encodeURIComponent(category)}&technology=${encodeURIComponent(technology)}&page=${page}&limit=6`;
  const { data, loading } = useApi(() => api.getProjects(params), [query, category, technology, page]);
  const projects = useMemo(() => data?.items || [], [data]);
  const categories = useMemo(() => [...new Set(projects.map((p) => p.category).filter(Boolean))], [projects]);
  const tech = useMemo(() => [...new Set(projects.flatMap((p) => p.technologies || []))], [projects]);

  if (loading) return <Loader />;
  return (
    <section className="section">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div><p className="text-sm font-semibold uppercase tracking-wide text-teal-200">Selected Work</p><h1 className="mt-2 text-4xl font-bold">Projects</h1></div>
        <div className="grid gap-3 sm:grid-cols-3">
          <label className="relative"><Search className="absolute left-3 top-2.5" size={17} /><input className="input pl-9" placeholder="Search" value={query} onChange={(e) => setQuery(e.target.value)} /></label>
          <select className="input" value={category} onChange={(e) => setCategory(e.target.value)}><option value="">All Categories</option>{categories.map((item) => <option key={item}>{item}</option>)}</select>
          <select className="input" value={technology} onChange={(e) => setTechnology(e.target.value)}><option value="">All Tech</option>{tech.map((item) => <option key={item}>{item}</option>)}</select>
        </div>
      </div>
      {!projects.length ? <EmptyState /> : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => <ProjectCard key={project._id} project={project} />)}
        </div>
      )}
      <div className="mt-8 flex justify-center gap-3">
        <button className="btn-secondary" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>Previous</button>
        <span className="grid place-items-center text-sm text-slate-400">Page {data?.page || 1} of {data?.pages || 1}</span>
        <button className="btn-secondary" disabled={page >= (data?.pages || 1)} onClick={() => setPage((p) => p + 1)}>Next</button>
      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="glass overflow-hidden rounded-lg">
      <img className="h-52 w-full object-cover" src={assetUrl(project.image)} alt={project.title} loading="lazy" />
      <div className="p-5">
        <div className="flex items-center justify-between gap-3"><h2 className="text-xl font-semibold">{project.title}</h2>{project.featured && <span className="rounded-md bg-amber-300 px-2 py-1 text-xs font-bold text-slate-950">Featured</span>}</div>
        <p className="mt-3 min-h-20 text-sm leading-6 text-slate-300 light:text-slate-700">{project.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">{project.technologies?.map((t) => <span className="rounded-md bg-white/10 px-2 py-1 text-xs" key={t}>{t}</span>)}</div>
        <div className="mt-5 flex gap-3">{project.githubUrl && <a className="btn-secondary py-2 text-sm" href={project.githubUrl}><Github size={16} /> Code</a>}{project.liveUrl && <a className="btn-primary py-2 text-sm" href={project.liveUrl}><ExternalLink size={16} /> Live</a>}</div>
      </div>
    </article>
  );
}
