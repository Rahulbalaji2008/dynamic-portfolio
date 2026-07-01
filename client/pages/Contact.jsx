import { Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';
import Loader from '../components/Loader.jsx';
import { api } from '../services/api.js';
import { useApi } from '../hooks/useApi.js';

export default function Contact() {
  const { data: profile, loading } = useApi(api.getProfile, []);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  if (loading) return <Loader />;

  const submit = async (event) => {
    event.preventDefault();
    await api.sendMessage(form);
    toast.success('Message sent');
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section className="section grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-teal-200">Contact</p>
        <h1 className="mt-2 text-4xl font-bold">Let’s build something useful</h1>
        <div className="mt-8 space-y-3 text-slate-300 light:text-slate-700">
          <p className="flex gap-3"><Phone /> {profile?.phone}</p>
          <p className="flex gap-3"><Mail /> {profile?.email}</p>
          <p className="flex gap-3"><MapPin /> {profile?.address}</p>
          <p className="flex gap-3"><Linkedin /> {profile?.linkedin}</p>
          <p className="flex gap-3"><Github /> {profile?.github}</p>
        </div>
      </div>
      <form className="glass rounded-lg p-5" onSubmit={submit}>
        <div className="grid gap-4 sm:grid-cols-2">
          <input className="input" required placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input className="input" required type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </div>
        <input className="input mt-4" required placeholder="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
        <textarea className="input mt-4 min-h-40" required placeholder="Message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
        <button className="btn-primary mt-4" type="submit">Send Message</button>
      </form>
    </section>
  );
}
