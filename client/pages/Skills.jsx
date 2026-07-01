import Loader from '../components/Loader.jsx';
import SkillIcon from '../components/SkillIcon.jsx';
import { api } from '../services/api.js';
import { useApi } from '../hooks/useApi.js';
import { groupBy } from '../utils/groupBy.js';

export default function Skills() {
  const { data, loading } = useApi(api.getSkills, []);
  if (loading) return <Loader />;
  const groups = groupBy(data || [], 'category');
  return (
    <section className="section">
      <p className="text-sm font-semibold uppercase tracking-wide text-teal-200">Capabilities</p>
      <h1 className="mt-2 text-4xl font-bold">Skills</h1>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {Object.entries(groups).map(([category, skills]) => (
          <div className="glass rounded-lg p-5" key={category}>
            <h2 className="mb-5 text-xl font-semibold">{category}</h2>
            <div className="space-y-4">
              {skills.map((skill) => (
                <div key={skill._id}>
                  <div className="mb-2 flex items-center justify-between text-sm"><span className="flex items-center gap-2"><SkillIcon name={skill.icon} /> {skill.name}</span><span>{skill.percentage}%</span></div>
                  <div className="h-2 rounded-full bg-white/10"><div className="h-full rounded-full bg-teal-300" style={{ width: `${skill.percentage}%` }} /></div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
