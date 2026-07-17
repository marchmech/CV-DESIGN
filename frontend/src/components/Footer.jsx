import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Linkedin, Twitter, Dribbble, Github } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-neutral-950 text-neutral-300 mt-24">
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-14 items-start">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <span className="text-3xl font-extrabold text-white">C</span>
              <span className="text-3xl font-extrabold" style={{ background: 'linear-gradient(90deg,#7C5CE6,#F0995C)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>V.</span>
            </div>
            <p className="text-neutral-400 max-w-sm">Designing digital experiences that create impact.</p>
            <p className="text-neutral-500 mt-8 text-sm">© 2025 Collins Victor. All rights reserved.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 text-sm">
            <div>
              <p className="uppercase tracking-widest text-neutral-500 text-xs mb-4">Sitemap</p>
              <ul className="space-y-3">
                <li><Link to="/work" className="hover:text-white">Work</Link></li>
                <li><Link to="/case-studies" className="hover:text-white">Case Studies</Link></li>
                <li><Link to="/about" className="hover:text-white">About</Link></li>
                <li><Link to="/journal" className="hover:text-white">Journal</Link></li>
                <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
              </ul>
            </div>
            <div>
              <p className="uppercase tracking-widest text-neutral-500 text-xs mb-4">Services</p>
              <ul className="space-y-3">
                <li>Product Design</li>
                <li>UI/UX Design</li>
                <li>Design Systems</li>
                <li>Data Analysis</li>
                <li>Prototyping</li>
              </ul>
            </div>
            <div>
              <p className="uppercase tracking-widest text-neutral-500 text-xs mb-4">Resources</p>
              <ul className="space-y-3">
                <li>Articles</li>
                <li>Case Studies</li>
                <li>Design Process</li>
                <li>Style Guide</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-neutral-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="text-2xl md:text-3xl font-bold text-white leading-tight">Let&rsquo;s create something<br />great together.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <a href="#" className="w-9 h-9 rounded-full border border-neutral-700 flex items-center justify-center hover:bg-neutral-800"><Linkedin size={15} /></a>
              <a href="#" className="w-9 h-9 rounded-full border border-neutral-700 flex items-center justify-center hover:bg-neutral-800"><Twitter size={15} /></a>
              <a href="#" className="w-9 h-9 rounded-full border border-neutral-700 flex items-center justify-center hover:bg-neutral-800"><Dribbble size={15} /></a>
              <a href="#" className="w-9 h-9 rounded-full border border-neutral-700 flex items-center justify-center hover:bg-neutral-800"><Github size={15} /></a>
            </div>
            <Link to="/contact" className="gradient-btn inline-flex items-center gap-2 pl-5 pr-2 py-2 rounded-full text-sm font-semibold">
              Let&rsquo;s talk
              <span className="w-7 h-7 rounded-full bg-white/25 flex items-center justify-center"><ArrowUpRight size={14} /></span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
