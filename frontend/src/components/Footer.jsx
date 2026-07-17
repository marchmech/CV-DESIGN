import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Linkedin, Twitter, Instagram, Github } from 'lucide-react';
import { IDENTITY } from '../mock/mock';

const Footer = () => {
  return (
    <footer className="relative bg-white border-t border-neutral-200">
      <div className="max-w-[1280px] mx-auto px-5 md:px-6 pt-20 pb-10">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6">
            <div className="eyebrow">Contact — 2025</div>
            <h2 className="section-title-lg mt-4">
              Let&rsquo;s build something <span className="text-grad">meaningful.</span>
            </h2>
            <p className="mt-5 text-neutral-500 max-w-md">Have a project, a collaboration or an opportunity in mind? Send a note — I reply within 48 hours.</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/contact" className="btn-grad">Start a project <ArrowUpRight size={15} /></Link>
              <a href={`mailto:${IDENTITY.email}`} className="btn-ghost">{IDENTITY.email} <ArrowUpRight size={15} /></a>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 md:grid-cols-3 gap-8 text-sm">
            <div>
              <p className="text-xs uppercase tracking-widest text-neutral-400 mb-4">Navigate</p>
              <ul className="space-y-2.5">
                <li><Link className="link-line" to="/">Home</Link></li>
                <li><Link className="link-line" to="/work">Work</Link></li>
                <li><Link className="link-line" to="/about">About</Link></li>
                <li><Link className="link-line" to="/journal">Journal</Link></li>
                <li><Link className="link-line" to="/contact">Contact</Link></li>
              </ul>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-neutral-400 mb-4">Services</p>
              <ul className="space-y-2.5 text-neutral-700">
                <li>UX / UI Design</li>
                <li>Data & Research</li>
                <li>Social & Marketing</li>
                <li>Cinematography</li>
              </ul>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-neutral-400 mb-4">Social</p>
              <ul className="space-y-2.5">
                <li><a href="#" className="link-line inline-flex items-center gap-2"><Linkedin size={14} /> LinkedIn</a></li>
                <li><a href="#" className="link-line inline-flex items-center gap-2"><Twitter size={14} /> Twitter</a></li>
                <li><a href="#" className="link-line inline-flex items-center gap-2"><Instagram size={14} /> Instagram</a></li>
                <li><a href="#" className="link-line inline-flex items-center gap-2"><Github size={14} /> GitHub</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex items-end justify-between">
          <p className="display text-[24vw] md:text-[16vw] leading-[0.8] text-neutral-100 select-none">collinsv.</p>
        </div>

        <div className="mt-6 pt-6 border-t border-neutral-100 flex flex-wrap items-center justify-between gap-3 text-xs text-neutral-400">
          <p>© 2016 — 2025 Collins Victor. All rights reserved.</p>
          <p>Designed &amp; directed from Lagos — v3.0</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
