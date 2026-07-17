import React, { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS, IDENTITY } from '../mock/mock';

const Logo = () => (
  <Link to="/" className="flex items-center gap-2 group">
    <svg width="32" height="32" viewBox="0 0 32 32" className="transition-transform duration-500 group-hover:rotate-90">
      <circle cx="16" cy="16" r="15" fill="none" stroke="currentColor" strokeWidth="1" />
      <circle cx="16" cy="16" r="4" fill="currentColor" />
    </svg>
    <div className="leading-none">
      <p className="serif text-xl leading-none">Collins Victor</p>
      <p className="mono text-[9px] uppercase tracking-[0.2em] text-neutral-500 mt-0.5">Studio — Est. 2016</p>
    </div>
  </Link>
);

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [time, setTime] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const tick = () => {
      const d = new Date();
      const options = { timeZone: 'Africa/Lagos', hour: '2-digit', minute: '2-digit', hour12: false };
      setTime(new Intl.DateTimeFormat('en-GB', options).format(d));
    };
    tick();
    const int = setInterval(tick, 30000);
    return () => clearInterval(int);
  }, []);

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'pt-3' : 'pt-6'}`}>
        <div className="max-w-[1400px] mx-auto px-5 md:px-8">
          <div className={`nav-pill rounded-full flex items-center justify-between px-4 md:px-6 py-3 transition-all ${scrolled ? 'shadow-[0_10px_40px_-20px_rgba(0,0,0,0.2)]' : ''}`}>
            <Logo />

            <nav className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.to === '/'}
                  className={({ isActive }) =>
                    `px-4 py-2 rounded-full text-[13px] font-medium transition-all ${
                      isActive
                        ? 'bg-neutral-900 text-[#F3EEE4]'
                        : 'text-neutral-800 hover:bg-neutral-900/5'
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <div className="hidden md:flex items-center gap-2 mono text-[10px] uppercase tracking-widest text-neutral-500">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Lagos {time}
              </div>
              <Link to="/contact" className="btn-ink !py-2 !px-4 text-xs hidden sm:inline-flex">
                Let&rsquo;s talk <ArrowUpRight size={14} />
              </Link>
              <button onClick={() => setOpen(true)} className="lg:hidden w-10 h-10 rounded-full bg-neutral-900 text-[#F3EEE4] flex items-center justify-center" aria-label="Menu">
                <Menu size={16} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-[60] bg-[#0D0D0D]">
          <div className="max-w-[1400px] mx-auto px-5 md:px-8 pt-6">
            <div className="flex items-center justify-between text-[#F3EEE4]">
              <div className="flex items-center gap-2">
                <svg width="32" height="32" viewBox="0 0 32 32">
                  <circle cx="16" cy="16" r="15" fill="none" stroke="currentColor" strokeWidth="1" />
                  <circle cx="16" cy="16" r="4" fill="currentColor" />
                </svg>
                <p className="serif text-xl">Collins Victor</p>
              </div>
              <button onClick={() => setOpen(false)} className="w-10 h-10 rounded-full border border-[#F3EEE4]/20 flex items-center justify-center"><X size={16} /></button>
            </div>
          </div>
          <nav className="max-w-[1400px] mx-auto px-5 md:px-8 mt-16 space-y-2">
            {NAV_LINKS.map((l, i) => (
              <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="block serif text-[#F3EEE4] text-6xl md:text-8xl link-underline">
                <span className="mono text-xs text-neutral-500 mr-4">0{i+1}</span>{l.label}
              </Link>
            ))}
          </nav>
          <div className="max-w-[1400px] mx-auto px-5 md:px-8 mt-16 pt-8 border-t border-[#F3EEE4]/10 grid md:grid-cols-3 gap-6 text-[#F3EEE4]">
            <div>
              <p className="mono text-[10px] uppercase tracking-widest text-neutral-500">Contact</p>
              <a href={`mailto:${IDENTITY.email}`} className="serif text-2xl italic-serif mt-2 inline-block">{IDENTITY.email}</a>
            </div>
            <div>
              <p className="mono text-[10px] uppercase tracking-widest text-neutral-500">Based</p>
              <p className="serif text-2xl mt-2">{IDENTITY.location}</p>
            </div>
            <div>
              <p className="mono text-[10px] uppercase tracking-widest text-neutral-500">Status</p>
              <p className="serif text-2xl mt-2">{IDENTITY.status}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
