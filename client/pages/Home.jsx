import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, MapPin, Send, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import ResumeDownload from '../components/ResumeDownload.jsx';
import Loader from '../components/Loader.jsx';
import { api } from '../services/api.js';
import { useApi } from '../hooks/useApi.js';
import { assetUrl } from '../utils/assetUrl.js';

const MotionDiv = motion.div;

export default function Home() {
  const { data: profile, loading } = useApi(api.getProfile, []);
  if (loading) return <Loader />;

  return (
    <section className="section relative grid min-h-[calc(100vh-72px)] items-center gap-10 overflow-hidden lg:grid-cols-[1.08fr_.92fr]">
      <div className="pointer-events-none absolute inset-x-4 top-12 h-px bg-gradient-to-r from-transparent via-teal-200/40 to-transparent" />
      <MotionDiv initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <p className="mb-5 inline-flex items-center gap-2 rounded-md border border-teal-300/30 bg-teal-300/10 px-3 py-1.5 text-sm font-semibold text-teal-100">
          <Sparkles size={16} /> {profile?.degree} - {profile?.college}
        </p>
        <h1 className="max-w-3xl text-5xl font-extrabold leading-tight sm:text-7xl">{profile?.name || 'Dynamic Portfolio'}</h1>
        <h2 className="mt-4 text-2xl font-bold text-teal-200 sm:text-3xl">{profile?.title}</h2>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200 light:text-slate-700">{profile?.shortIntro || profile?.about}</p>
        <div className="mt-7 grid max-w-xl grid-cols-[minmax(0,1.6fr)_minmax(120px,.8fr)] gap-3">
          <HeroStat label="Department" value={profile?.department || 'Engineering'} />
          <HeroStat label="CGPA" value={profile?.cgpa || '8.7'} />
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <ResumeDownload />
          <Link className="btn-secondary" to="/contact"><Send size={18} /> Contact</Link>
        </div>
        <div className="mt-8 flex gap-3">
          {profile?.github && <a className="rounded-md border border-white/10 bg-white/5 p-3 transition hover:border-teal-300 hover:text-teal-200" href={profile.github}><Github /></a>}
          {profile?.linkedin && <a className="rounded-md border border-white/10 bg-white/5 p-3 transition hover:border-teal-300 hover:text-teal-200" href={profile.linkedin}><Linkedin /></a>}
          {profile?.email && <a className="rounded-md border border-white/10 bg-white/5 p-3 transition hover:border-teal-300 hover:text-teal-200" href={`mailto:${profile.email}`}><Mail /></a>}
        </div>
      </MotionDiv>
      <MotionDiv className="relative mx-auto w-full max-w-md lg:mr-0" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }}>
        <div className="absolute -left-5 top-10 h-24 w-24 rounded-md border border-teal-200/20 bg-teal-300/10 blur-sm" />
        <div className="absolute -right-4 bottom-16 h-28 w-28 rounded-md border border-amber-200/20 bg-amber-200/10 blur-sm" />
        <div className="glass relative overflow-hidden rounded-lg p-3 shadow-glow">
          <div className="rounded-md bg-gradient-to-br from-teal-300/30 via-white/10 to-amber-200/20 p-2">
            <img className="mx-auto aspect-[3/4] max-h-[520px] w-full rounded-md object-cover object-top shadow-2xl" src={assetUrl(profile?.photo)} alt={profile?.name} />
          </div>
          <div className="mt-3 flex items-center justify-between rounded-md border border-white/10 bg-slate-950/45 px-4 py-3">
            <div>
              <p className="text-sm text-slate-400">Available for</p>
              <p className="font-semibold text-teal-100">Projects and internships</p>
            </div>
            <span className="inline-flex items-center gap-1 text-sm text-slate-300"><MapPin size={15} /> {profile?.address || 'India'}</span>
          </div>
        </div>
      </MotionDiv>
    </section>
  );
}

function HeroStat({ label, value }) {
  return (
    <div className="glass rounded-lg p-3">
      <p className="text-xs text-slate-400">{label}</p>
      <p className="mt-1 font-bold leading-snug text-teal-100">{value}</p>
    </div>
  );
}
