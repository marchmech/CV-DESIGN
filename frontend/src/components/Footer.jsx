import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { IDENTITY } from '../mock/mock';

const Footer = () => {
  return (
    <footer className="bg-[#0D0D0D] text-[#F3EEE4] relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-5 md:px-8 pt-24 pb-10">
        <p className="eyebrow !text-neutral-500">Contact — Collaborate</p>
        <h2 className="serif text-[64px] md:text-[140px] leading-[0.9] mt-4">
          Have a story,<br />
          <span className="italic-serif text-[#E88A5A]">a signal</span>, an idea?
        </h2>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a href={`mailto:${IDENTITY.email}`} className="inline-flex items-center gap-3 border border-[#F3EEE4]/20 rounded-full px-6 py-3 hover:bg-[#F3EEE4] hover:text-[#0D0D0D] transition">
            <span className="mono text-xs">01</span>
            <span className="serif text-xl">{IDENTITY.email}</span>
            <ArrowUpRight size={16} />
          </a>
          <Link to="/contact" className="inline-flex items-center gap-3 bg-[#E88A5A] text-[#0D0D0D] rounded-full px-6 py-3 hover:bg-[#F3EEE4] transition">
            <span className="mono text-xs">02</span>
            <span className="serif text-xl">Start a project</span>
            <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="mt-24 grid md:grid-cols-4 gap-10 border-t border-[#F3EEE4]/10 pt-10">
          <div>
            <p className="mono text-[10px] uppercase tracking-widest text-neutral-500">Studio</p>
            <p className="serif text-lg mt-3">Lagos — Global</p>
            <p className="mono text-xs text-neutral-500 mt-1">GMT+1 — available worldwide</p>
          </div>
          <div>
            <p className="mono text-[10px] uppercase tracking-widest text-neutral-500">Sitemap</p>
            <ul className="mt-3 space-y-1 text-lg serif">
              <li><Link to="/" className="link-underline">Index</Link></li>
              <li><Link to="/work" className="link-underline">Work</Link></li>
              <li><Link to="/about" className="link-underline">About</Link></li>
              <li><Link to="/journal" className="link-underline">Journal</Link></li>
              <li><Link to="/contact" className="link-underline">Contact</Link></li>
            </ul>
          </div>
          <div>
            <p className="mono text-[10px] uppercase tracking-widest text-neutral-500">Elsewhere</p>
            <ul className="mt-3 space-y-1 text-lg serif">
              <li><a href="#" className="link-underline">LinkedIn</a></li>
              <li><a href="#" className="link-underline">Instagram</a></li>
              <li><a href="#" className="link-underline">Vimeo</a></li>
              <li><a href="#" className="link-underline">Behance</a></li>
              <li><a href="#" className="link-underline">Are.na</a></li>
            </ul>
          </div>
          <div>
            <p className="mono text-[10px] uppercase tracking-widest text-neutral-500">Newsletter</p>
            <p className="serif text-lg mt-3">Fewer, better dispatches.</p>
            <form onSubmit={(e)=>e.preventDefault()} className="mt-3 flex">
              <input placeholder="you@studio.com" className="flex-1 bg-transparent border-b border-[#F3EEE4]/20 py-2 outline-none text-sm placeholder:text-neutral-500" />
              <button className="ml-3 text-sm underline">Subscribe</button>
            </form>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="serif text-[18vw] md:text-[16vw] leading-[0.8] text-[#F3EEE4]/8 select-none" style={{ color: 'rgba(243,238,228,0.06)' }}>Collins V.</p>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-[#F3EEE4]/10 flex flex-wrap items-center justify-between gap-3 text-xs text-neutral-500 mono">
          <p>© 2016 — 2025 Collins Victor. All rights reserved.</p>
          <p>Designed &amp; directed in Lagos.</p>
          <p>v.2.5 — Cream/Ink Edition</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
