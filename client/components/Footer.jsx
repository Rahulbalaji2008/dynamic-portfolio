import { Github, Linkedin, Mail } from 'lucide-react';
import { api } from '../services/api.js';
import { useApi } from '../hooks/useApi.js';

export default function Footer() {
  const { data: profile } = useApi(api.getProfile, []);
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p className="text-sm text-slate-400">© {new Date().getFullYear()} {profile?.name || 'Dynamic Portfolio'}. All rights reserved.</p>
        <div className="flex gap-3">
          {profile?.github && <a className="rounded-md border border-white/10 p-2" href={profile.github} aria-label="GitHub"><Github size={18} /></a>}
          {profile?.linkedin && <a className="rounded-md border border-white/10 p-2" href={profile.linkedin} aria-label="LinkedIn"><Linkedin size={18} /></a>}
          {profile?.email && <a className="rounded-md border border-white/10 p-2" href={`mailto:${profile.email}`} aria-label="Email"><Mail size={18} /></a>}
        </div>
      </div>
    </footer>
  );
}
