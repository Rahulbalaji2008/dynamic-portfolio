import { Eye, ImageUp, LogOut, Plus, Save, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import ResumeDownload from '../components/ResumeDownload.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { api } from '../services/api.js';

const blankProject = { title: '', description: '', image: '', technologies: '', githubUrl: '', liveUrl: '', category: '', featured: false, date: '' };
const blankSkill = { name: '', icon: 'Code', category: 'Frontend', percentage: 70 };

export default function Admin({ dashboard = false }) {
  const { token, login, logout, user } = useAuth();
  const [credentials, setCredentials] = useState({ email: '', password: '' });

  if (!token && !dashboard) {
    return (
      <section className="section grid min-h-[70vh] place-items-center">
        <form className="glass w-full max-w-md rounded-lg p-6" onSubmit={async (e) => {
          e.preventDefault();
          try {
            await login({ email: credentials.email.trim(), password: credentials.password });
            toast.success('Welcome back');
          } catch (error) {
            toast.error(error.message || 'Login failed');
          }
        }}>
          <h1 className="text-2xl font-bold">Admin Login</h1>
          <input className="input mt-5" type="email" required placeholder="Email" value={credentials.email} onChange={(e) => setCredentials({ ...credentials, email: e.target.value })} />
          <input className="input mt-3" type="password" required placeholder="Password" value={credentials.password} onChange={(e) => setCredentials({ ...credentials, password: e.target.value })} />
          <button className="btn-primary mt-5 w-full" type="submit">Login</button>
        </form>
      </section>
    );
  }

  return <Dashboard user={user} logout={logout} />;
}

function Dashboard({ user, logout }) {
  const [tab, setTab] = useState('Profile');
  const [profile, setProfile] = useState({});
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [messages, setMessages] = useState([]);
  const [settings, setSettings] = useState({});
  const [project, setProject] = useState(blankProject);
  const [skill, setSkill] = useState(blankSkill);

  const load = async () => {
    const [profileData, projectData, skillData, messageData, settingData] = await Promise.all([
      api.getProfile(), api.getProjects('?limit=100'), api.getSkills(), api.getMessages(), api.getSettings()
    ]);
    setProfile(profileData || {});
    setProjects(projectData.items || []);
    setSkills(skillData || []);
    setMessages(messageData || []);
    setSettings(settingData || {});
  };

  useEffect(() => { load().catch((err) => toast.error(err.message)); }, []);

  const saveProfile = async () => {
    const normalized = {
      ...profile,
      achievements: toArray(profile.achievements),
      languages: toArray(profile.languages),
      interests: toArray(profile.interests)
    };
    setProfile(await api.updateProfile(normalized));
    toast.success('Profile saved');
  };

  const saveProject = async () => {
    await api.createProject({ ...project, technologies: toArray(project.technologies), date: project.date || new Date() });
    setProject(blankProject);
    toast.success('Project added');
    load();
  };

  const removeProject = async (id) => {
    await api.deleteProject(id);
    toast.success('Project deleted');
    load();
  };

  const saveSkill = async () => {
    await api.createSkill(skill);
    setSkill(blankSkill);
    toast.success('Skill added');
    load();
  };

  const removeSkill = async (id) => {
    await api.deleteSkill(id);
    toast.success('Skill deleted');
    load();
  };

  const saveSettings = async () => {
    setSettings(await api.updateSettings(settings));
    toast.success('Settings saved');
  };

  const tabs = ['Profile', 'Projects', 'Skills', 'Contact', 'Resume', 'Messages', 'Settings'];

  return (
    <section className="section">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div><p className="text-sm text-teal-200">Signed in as {user?.email}</p><h1 className="text-3xl font-bold">Admin Dashboard</h1></div>
        <button className="btn-secondary" onClick={logout}><LogOut size={18} /> Logout</button>
      </div>
      <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
        {tabs.map((item) => <button key={item} className={`rounded-md px-4 py-2 text-sm font-semibold ${tab === item ? 'bg-teal-300 text-slate-950' : 'glass'}`} onClick={() => setTab(item)}>{item}</button>)}
      </div>

      {tab === 'Profile' && <Panel title="Profile Management" action={<button className="btn-primary" onClick={saveProfile}><Save size={18} /> Save</button>}><ProfileForm profile={profile} setProfile={setProfile} /></Panel>}
      {tab === 'Contact' && <Panel title="Contact Management" action={<button className="btn-primary" onClick={saveProfile}><Save size={18} /> Save</button>}><ContactForm profile={profile} setProfile={setProfile} /></Panel>}
      {tab === 'Projects' && <Panel title="Projects Management" action={<button className="btn-primary" onClick={saveProject}><Plus size={18} /> Add</button>}><ProjectForm project={project} setProject={setProject} /><List items={projects} primary="title" secondary="category" onDelete={removeProject} /></Panel>}
      {tab === 'Skills' && <Panel title="Skills Management" action={<button className="btn-primary" onClick={saveSkill}><Plus size={18} /> Add</button>}><SkillForm skill={skill} setSkill={setSkill} /><List items={skills} primary="name" secondary="category" onDelete={removeSkill} /></Panel>}
      {tab === 'Resume' && <Panel title="Resume Preview"><p className="mb-4 text-slate-300 light:text-slate-700">Resume is generated from the same profile, skills, and projects stored in MongoDB. Featured projects appear first.</p><ResumeDownload /></Panel>}
      {tab === 'Messages' && <Panel title="Messages"><div className="space-y-3">{messages.map((m) => <div className="glass rounded-lg p-4" key={m._id}><div className="flex justify-between gap-3"><strong>{m.subject}</strong><div className="flex gap-2"><button className="rounded-md border border-white/10 p-2" onClick={() => api.readMessage(m._id).then(load)}><Eye size={16} /></button><button className="rounded-md border border-white/10 p-2" onClick={() => api.deleteMessage(m._id).then(load)}><Trash2 size={16} /></button></div></div><p className="text-sm text-slate-400">{m.name} · {m.email} · {m.read ? 'Read' : 'Unread'}</p><p className="mt-2">{m.message}</p></div>)}</div></Panel>}
      {tab === 'Settings' && <Panel title="Settings" action={<button className="btn-primary" onClick={saveSettings}><Save size={18} /> Save</button>}><SettingsForm settings={settings} setSettings={setSettings} /></Panel>}
    </section>
  );
}

function Panel({ title, action, children }) {
  return <div className="glass rounded-lg p-5"><div className="mb-5 flex items-center justify-between gap-4"><h2 className="text-xl font-semibold">{title}</h2>{action}</div>{children}</div>;
}

function Field({ label, value, onChange, textarea = false, type = 'text' }) {
  const Comp = textarea ? 'textarea' : 'input';
  return <label className="block"><span className="mb-1 block text-sm text-slate-400">{label}</span><Comp className={`input ${textarea ? 'min-h-28' : ''}`} type={type} value={value || ''} onChange={(e) => onChange(e.target.value)} /></label>;
}

function ImageField({ label, value, onChange }) {
  const upload = async (file) => {
    if (!file) return;
    try {
      const data = await api.uploadImage(file);
      const base = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000';
      onChange(`${base}${data.url}`);
      toast.success('Image uploaded');
    } catch (error) {
      toast.error(error.message || 'Upload failed');
    }
  };

  return (
    <div className="block">
      <span className="mb-1 block text-sm text-slate-400">{label}</span>
      <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
        <input className="input" placeholder="Image URL" value={value || ''} onChange={(e) => onChange(e.target.value)} />
        <label className="btn-secondary cursor-pointer">
          <ImageUp size={18} /> Upload
          <input className="hidden" type="file" accept="image/png,image/jpeg,image/jpg,image/webp" onChange={(e) => upload(e.target.files?.[0])} />
        </label>
      </div>
      {value && <img className="mt-3 h-24 w-24 rounded-md object-cover" src={value} alt={label} />}
    </div>
  );
}

function ProfileForm({ profile, setProfile }) {
  const set = (key, value) => setProfile({ ...profile, [key]: value });
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <ImageField label="Photo" value={profile.photo} onChange={(v) => set('photo', v)} />
      {['name', 'title', 'degree', 'college', 'department', 'cgpa', 'github', 'linkedin', 'email', 'phone', 'address', 'portfolioUrl'].map((key) => <Field key={key} label={label(key)} value={profile[key]} onChange={(v) => set(key, v)} />)}
      <Field label="Short Introduction" value={profile.shortIntro} onChange={(v) => set('shortIntro', v)} textarea />
      <Field label="About" value={profile.about} onChange={(v) => set('about', v)} textarea />
      <Field label="Career Objective" value={profile.careerObjective} onChange={(v) => set('careerObjective', v)} textarea />
      <EducationEditor profile={profile} setProfile={setProfile} />
      <ExperienceEditor profile={profile} setProfile={setProfile} />
      <Field label="Achievements (comma separated)" value={arrayText(profile.achievements)} onChange={(v) => set('achievements', v)} />
      <Field label="Languages (comma separated)" value={arrayText(profile.languages)} onChange={(v) => set('languages', v)} />
      <Field label="Interests (comma separated)" value={arrayText(profile.interests)} onChange={(v) => set('interests', v)} />
    </div>
  );
}

function EducationEditor({ profile, setProfile }) {
  const education = profile.education?.[0] || {};
  const setEducation = (key, value) => {
    const next = [{ ...education, key: undefined, [key]: value }];
    setProfile({ ...profile, education: next });
  };

  return (
    <div className="glass rounded-lg p-4 md:col-span-2">
      <h3 className="mb-4 text-lg font-semibold text-teal-100">Education / Batch Year</h3>
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Degree" value={education.degree} onChange={(v) => setEducation('degree', v)} />
        <Field label="Institution / College" value={education.institution} onChange={(v) => setEducation('institution', v)} />
        <Field label="Batch / Period" value={education.period} onChange={(v) => setEducation('period', v)} />
        <Field label="Score / CGPA" value={education.score} onChange={(v) => setEducation('score', v)} />
      </div>
    </div>
  );
}

function ExperienceEditor({ profile, setProfile }) {
  const experience = profile.experience?.[0] || {};
  const setExperience = (key, value) => {
    const next = [{ ...experience, key: undefined, [key]: value }];
    setProfile({ ...profile, experience: next });
  };

  return (
    <div className="glass rounded-lg p-4 md:col-span-2">
      <h3 className="mb-4 text-lg font-semibold text-teal-100">Experience</h3>
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Role" value={experience.role} onChange={(v) => setExperience('role', v)} />
        <Field label="Organization" value={experience.organization} onChange={(v) => setExperience('organization', v)} />
        <Field label="Period" value={experience.period} onChange={(v) => setExperience('period', v)} />
        <Field label="Description" value={experience.description} onChange={(v) => setExperience('description', v)} textarea />
      </div>
    </div>
  );
}

function ContactForm({ profile, setProfile }) {
  const set = (key, value) => setProfile({ ...profile, [key]: value });
  return <div className="grid gap-4 md:grid-cols-2">{['phone', 'email', 'address', 'linkedin', 'github', 'portfolioUrl'].map((key) => <Field key={key} label={label(key)} value={profile[key]} onChange={(v) => set(key, v)} />)}</div>;
}

function ProjectForm({ project, setProject }) {
  const set = (key, value) => setProject({ ...project, [key]: value });
  return <div className="mb-6 grid gap-4 md:grid-cols-2"><Field label="Title" value={project.title} onChange={(v) => set('title', v)} /><ImageField label="Image" value={project.image} onChange={(v) => set('image', v)} />{['category', 'githubUrl', 'liveUrl', 'date'].map((key) => <Field key={key} label={label(key)} value={project[key]} onChange={(v) => set(key, v)} type={key === 'date' ? 'date' : 'text'} />)}<Field label="Technologies (comma separated)" value={project.technologies} onChange={(v) => set('technologies', v)} /><label className="flex items-center gap-2 pt-7"><input type="checkbox" checked={project.featured} onChange={(e) => set('featured', e.target.checked)} /> Featured</label><Field label="Description" value={project.description} onChange={(v) => set('description', v)} textarea /></div>;
}

function SkillForm({ skill, setSkill }) {
  const set = (key, value) => setSkill({ ...skill, [key]: value });
  return <div className="mb-6 grid gap-4 md:grid-cols-4"><Field label="Name" value={skill.name} onChange={(v) => set('name', v)} /><Field label="Icon" value={skill.icon} onChange={(v) => set('icon', v)} /><Field label="Category" value={skill.category} onChange={(v) => set('category', v)} /><Field label="Percentage" type="number" value={skill.percentage} onChange={(v) => set('percentage', Number(v))} /></div>;
}

function SettingsForm({ settings, setSettings }) {
  const set = (key, value) => setSettings({ ...settings, [key]: value });
  return <div className="grid gap-4 md:grid-cols-2"><Field label="Site Title" value={settings.siteTitle} onChange={(v) => set('siteTitle', v)} /><Field label="Theme" value={settings.theme} onChange={(v) => set('theme', v)} /><Field label="SEO Description" value={settings.seoDescription} onChange={(v) => set('seoDescription', v)} textarea /><Field label="Open Graph Image" value={settings.openGraphImage} onChange={(v) => set('openGraphImage', v)} /></div>;
}

function List({ items, primary, secondary, onDelete }) {
  return <div className="space-y-2">{items.map((item) => <div className="flex items-center justify-between rounded-md border border-white/10 p-3" key={item._id}><div><strong>{item[primary]}</strong><p className="text-sm text-slate-400">{item[secondary]}</p></div><button className="rounded-md border border-white/10 p-2" onClick={() => onDelete(item._id)}><Trash2 size={16} /></button></div>)}</div>;
}

const toArray = (value) => Array.isArray(value) ? value : String(value || '').split(',').map((v) => v.trim()).filter(Boolean);
const arrayText = (value) => Array.isArray(value) ? value.join(', ') : value || '';
const label = (key) => key.replace(/([A-Z])/g, ' $1').replace(/^./, (s) => s.toUpperCase());
