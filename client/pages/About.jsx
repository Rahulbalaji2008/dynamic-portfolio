import { motion } from 'framer-motion';
import Loader from '../components/Loader.jsx';
import { api } from '../services/api.js';
import { useApi } from '../hooks/useApi.js';
import { assetUrl } from '../utils/assetUrl.js';

const MotionImg = motion.img;

export default function About() {
  const { data: profile, loading } = useApi(api.getProfile, []);
  if (loading) return <Loader />;

  return (
    <section className="section">
      <div className="grid gap-8 lg:grid-cols-[.75fr_1.25fr]">
        <MotionImg initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-full max-h-[620px] w-full rounded-lg object-cover" src={assetUrl(profile?.photo)} alt={profile?.name} />
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-teal-200">About Me</p>
          <h1 className="mt-3 text-4xl font-bold">{profile?.name}</h1>
          <p className="mt-5 leading-8 text-slate-300 light:text-slate-700">{profile?.about}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <Info title="Career Objective" value={profile?.careerObjective} />
            <Info title="Department" value={profile?.department} />
            <Info title="CGPA" value={profile?.cgpa} />
            <Info title="College" value={profile?.college} />
          </div>
        </div>
      </div>
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        <Panel title="Education">{profile?.education?.map((item, i) => <p key={i} className="mb-3">{item.degree}<br /><span className="text-slate-400">{item.institution} · {item.period} · {item.score}</span></p>)}</Panel>
        <Panel title="Experience">{profile?.experience?.map((item, i) => <p key={i} className="mb-3">{item.role}<br /><span className="text-slate-400">{item.organization} · {item.period}</span><br />{item.description}</p>)}</Panel>
        <Panel title="Achievements">{profile?.achievements?.map((item) => <p key={item} className="mb-2">• {item}</p>)}</Panel>
        <Panel title="Languages">{profile?.languages?.join(', ')}</Panel>
        <Panel title="Interests">{profile?.interests?.join(', ')}</Panel>
      </div>
    </section>
  );
}

function Info({ title, value }) {
  return <div className="glass rounded-lg p-4"><p className="text-sm text-slate-400">{title}</p><p className="mt-1 font-semibold">{value}</p></div>;
}

function Panel({ title, children }) {
  return <div className="glass rounded-lg p-5"><h2 className="mb-4 text-xl font-semibold text-teal-200">{title}</h2><div className="text-sm leading-7 text-slate-300 light:text-slate-700">{children}</div></div>;
}
