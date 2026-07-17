import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, Moon, Sun } from 'lucide-react';
import { NAV_LINKS } from '../mock/mock';
import { useTheme } from '../context/ThemeContext';

const Logo = () => (
  <Link to="/" className="flex items-center gap-2 group">
    <div className="relative w-9 h-9 flex items-center justify-center">
      <span className="text-2xl font-extrabold tracking-tight" style={{ color: '#0A0A0A' }}>C</span>
      <span className="text-2xl font-extrabold tracking-tight -ml-1" style={{ background: 'linear-gradient(90deg,#7C5CE6,#F0995C)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>V</span>
      <span className="absolute -right-1 top-1 w-1.5 h-1.5 rounded-full" style={{ background: '#F0995C' }} />
    </div>
    <span className="hidden md:inline text-sm font-semibold text-neutral-800 dark:text-neutral-200">
      Collins Victor
    </span>
    <span className="hidden md:inline w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
  </Link>
);

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { theme, toggle } = useTheme();
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="backdrop-blur-md bg-white/60 dark:bg-black/40 border-b border-neutral-200/60 dark:border-neutral-800/60">
        <div className="max-w-7xl mx-auto px-5 md:px-8 h-16 md:h-20 flex items-center justify-between">
          <Logo />

          <nav className="hidden lg:flex items-center gap-9">
            {NAV_LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `text-[15px] font-medium transition-colors ${
                    isActive
                      ? 'text-neutral-900 dark:text-white'
                      : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="gradient-btn inline-flex items-center gap-2 pl-5 pr-2 py-2 rounded-full text-sm font-semibold"
            >
              Let&rsquo;s talk
              <span className="w-7 h-7 rounded-full bg-white/25 flex items-center justify-center">
                <ArrowUpRight size={14} />
              </span>
            </Link>
            <button
              onClick={toggle}
              aria-label="Toggle theme"
              className="w-10 h-10 rounded-full border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 flex items-center justify-center hover:shadow-md transition"
            >
              {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
            </button>
            <button
              onClick={() => setOpen(true)}
              aria-label="Menu"
              className="lg:hidden w-10 h-10 rounded-full border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 flex items-center justify-center"
            >
              <Menu size={18} />
            </button>
            <button
              onClick={() => setOpen(true)}
              aria-label="Menu"
              className="hidden lg:flex w-10 h-10 rounded-full border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 items-center justify-center hover:shadow-md transition"
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm" onClick={() => setOpen(false)}>
          <div
            className="absolute right-0 top-0 h-full w-full max-w-sm bg-white dark:bg-neutral-950 p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-10">
              <Logo />
              <button onClick={() => setOpen(false)} className="w-10 h-10 rounded-full border border-neutral-200 dark:border-neutral-800 flex items-center justify-center">
                <X size={18} />
              </button>
            </div>
            <nav className="flex flex-col gap-5">
              {NAV_LINKS.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className={`text-3xl font-bold ${
                    location.pathname === l.to ? 'gradient-text' : 'text-neutral-900 dark:text-white'
                  }`}
                >
                  {l.label}
                </Link>
              ))}
              <Link to="/services" onClick={() => setOpen(false)} className="text-3xl font-bold text-neutral-900 dark:text-white">
                Services
              </Link>
            </nav>
            <div className="mt-12 pt-8 border-t border-neutral-200 dark:border-neutral-800">
              <p className="text-xs uppercase tracking-widest text-neutral-500 mb-3">Get in touch</p>
              <a href="mailto:hello@collinsvictor.com" className="text-lg font-semibold">hello@collinsvictor.com</a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
