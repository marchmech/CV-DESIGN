import React, { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS, IDENTITY } from '../mock/mock';

const Mark = () => (
  <svg width="28" height="28" viewBox="0 0 40 40" className="transition-transform duration-700 group-hover:rotate-180">
    <defs>
      <linearGradient id="cvGrad" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stopColor="#6C4CF1" />
        <stop offset="1" stopColor="#F7A13B" />
      </linearGradient>
    </defs>
    <rect x="2" y="2" width="36" height="36" rx="12" fill="url(#cvGrad)" />
    <path d="M14 26 L14 14 L22 14 L22 20 L18 20 L18 26 Z M26 26 L26 14 L30 14 L30 26 Z" fill="white" />
  </svg>
);

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleAnchor = (to) => (e) => {
    if (to.startsWith('/#')) {
      e.preventDefault();
      const id = to.replace('/#', '');
      if (window.location.pathname !== '/') {
        window.location.href = to;
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'pt-3' : 'pt-5'}`}>
        <div className="max-w-[1280px] mx-auto px-4 md:px-6">
          <div className={`glass rounded-full flex items-center justify-between pl-3 pr-2 py-2 transition-all ${scrolled ? 'shadow-[0_10px_40px_-20px_rgba(0,0,0,0.15)]' : ''}`}>
            <Link to="/" className="group flex items-center gap-2.5 pr-4">
              <Mark />
              <span className="font-semibold text-[15px] tracking-tight">Collins Victor</span>
            </Link>

            <nav className="hidden lg:flex items-center gap-0.5">
              {NAV_LINKS.map((l) => (
                l.to.startsWith('/#') ? (
                  <a key={l.to} href={l.to} onClick={handleAnchor(l.to)} className="px-4 py-2 rounded-full text-[13.5px] text-neutral-700 hover:text-neutral-900 hover:bg-neutral-100 transition">{l.label}</a>
                ) : (
                  <NavLink key={l.to} to={l.to} className={({ isActive }) => `px-4 py-2 rounded-full text-[13.5px] transition ${isActive ? 'bg-neutral-900 text-white' : 'text-neutral-700 hover:text-neutral-900 hover:bg-neutral-100'}`}>
                    {l.label}
                  </NavLink>
                )
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <div className="hidden md:flex items-center gap-2 pl-3 pr-2 text-xs text-neutral-500">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Available
              </div>
              <Link to="/contact" className="btn-primary !py-2 !px-4 text-xs sm:text-sm">
                Contact <ArrowUpRight size={14} />
              </Link>
              <button onClick={() => setOpen(true)} className="lg:hidden w-10 h-10 rounded-full bg-neutral-900 text-white flex items-center justify-center"><Menu size={16} /></button>
            </div>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-[60] bg-white">
          <div className="max-w-[1280px] mx-auto px-4 md:px-6 pt-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5"><Mark /><span className="font-semibold">Collins Victor</span></div>
              <button onClick={() => setOpen(false)} className="w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center"><X size={16} /></button>
            </div>
          </div>
          <nav className="max-w-[1280px] mx-auto px-4 md:px-6 mt-16 space-y-3">
            {NAV_LINKS.map((l, i) => (
              <Link to={l.to.startsWith('/#') ? '/' : l.to} onClick={() => setOpen(false)} key={l.label} className="block display text-6xl md:text-8xl tracking-tight">
                <span className="text-sm align-top mr-3 text-neutral-400">0{i+1}</span>{l.label}
              </Link>
            ))}
            <Link to="/contact" onClick={() => setOpen(false)} className="block display text-6xl md:text-8xl text-grad tracking-tight"><span className="text-sm align-top mr-3 text-neutral-400">06</span>Contact</Link>
          </nav>
          <div className="max-w-[1280px] mx-auto px-4 md:px-6 mt-14 pt-8 border-t border-neutral-200 text-sm">
            <p className="text-neutral-500">Get in touch</p>
            <a href={`mailto:${IDENTITY.email}`} className="text-2xl mt-2 inline-block link-line font-medium">{IDENTITY.email}</a>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
