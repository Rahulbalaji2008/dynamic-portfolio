import { Link, NavLink } from 'react-router-dom';
import { BriefcaseBusiness, Menu, Moon, Sun, X } from 'lucide-react';
import { useState } from 'react';
import { useTheme } from '../context/ThemeContext.jsx';

const links = ['about', 'projects', 'skills', 'contact'];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { theme, toggle } = useTheme();

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/60 backdrop-blur-xl light:bg-white/80">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2 font-bold">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-teal-400 text-slate-950">
            <BriefcaseBusiness size={19} />
          </span>
          Portfolio
        </Link>
        <div className="hidden items-center gap-2 md:flex">
          {links.map((link) => (
            <NavLink key={link} to={`/${link}`} className={({ isActive }) => `rounded-md px-3 py-2 text-sm font-medium ${isActive ? 'bg-white/10 text-teal-200 light:bg-slate-900 light:text-white' : 'text-slate-300 hover:text-white light:text-slate-700'}`}>
              {link[0].toUpperCase() + link.slice(1)}
            </NavLink>
          ))}
          <NavLink to="/admin" className="btn-secondary py-2 text-sm">Admin</NavLink>
          <button className="rounded-md border border-white/10 p-2" onClick={toggle} aria-label="Toggle theme">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
        <button className="rounded-md border border-white/10 p-2 md:hidden" onClick={() => setOpen((v) => !v)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <div className="border-t border-white/10 px-4 py-3 md:hidden">
          {[...links, 'admin'].map((link) => (
            <NavLink key={link} to={`/${link}`} onClick={() => setOpen(false)} className="block rounded-md px-3 py-2">
              {link[0].toUpperCase() + link.slice(1)}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
}
