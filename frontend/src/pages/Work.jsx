import React, { useState } from 'react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FEATURED_WORKS, AI_ART, PHOTO_SERIES, CINEMA_REEL } from '../mock/mock';

const FILTERS = ['All', 'Cinematography', 'AI Film', 'UX / UI', 'Data & Research', 'Photography', 'Social'];

const tagMap = {
  'Cinematography': 'CINEMATOGRAPHY',
  'AI Film': 'AI FILM',
  'UX / UI': 'UX / UI CASE STUDY',
  'Data & Research': 'DATA & RESEARCH',
  'Photography': 'PHOTOGRAPHY',
  'Social': 'SOCIAL & CONTENT',
};

const Work = () => {
  const [active, setActive] = useState('All');

  const cinemaExtras = CINEMA_REEL.map((c, i) => ({
    id: `c${i}`, slug: `cinema-${i}`,
    year: c.year, title: c.title, category: 'CINEMATOGRAPHY', subtitle: c.role, image: c.frame,
  }));
  const aiExtras = AI_ART.map((a, i) => ({
    id: `a${i}`, slug: `ai-${i}`,
    year: '2025', title: a.title, category: 'AI FILM', subtitle: 'Generative study', image: a.image,
  }));
  const photoExtras = PHOTO_SERIES.map((p, i) => ({
    id: `p${i}`, slug: `photo-${i}`,
    year: '2024', title: p.title, category: 'PHOTOGRAPHY', subtitle: `${p.tag} series`, image: p.image,
  }));

  const all = [...FEATURED_WORKS, ...cinemaExtras, ...aiExtras, ...photoExtras];
  const filtered = active === 'All' ? all : all.filter((w) => w.category === tagMap[active]);

  return (
    <main className="cream-bg relative pt-32 md:pt-40">
      <section className="max-w-[1400px] mx-auto px-5 md:px-8 pb-8">
        <p className="eyebrow">Archive — 2016 / 2025</p>
        <h1 className="serif text-[16vw] md:text-[10vw] leading-[0.86] mt-4">
          The <span className="italic-serif text-[#C24B1B]">index</span> of work.
        </h1>
        <p className="mt-6 max-w-xl text-lg text-neutral-700">A running catalogue of films, campaigns, products, portraits and research — filtered by discipline.</p>
      </section>

      <section className="max-w-[1400px] mx-auto px-5 md:px-8 py-8 border-y border-neutral-900/10 sticky top-24 bg-[#F3EEE4]/70 backdrop-blur z-30">
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`px-4 py-2 rounded-full text-sm border transition-all ${
                active === f
                  ? 'bg-[#0D0D0D] text-[#F3EEE4] border-[#0D0D0D]'
                  : 'bg-transparent text-neutral-800 border-neutral-900/20 hover:border-neutral-900'
              }`}
            >{f}</button>
          ))}
          <div className="ml-auto mono text-xs uppercase tracking-widest text-neutral-500 self-center">{filtered.length} projects</div>
        </div>
      </section>

      <section className="max-w-[1400px] mx-auto px-5 md:px-8 py-10">
        <div className="grid md:grid-cols-2 gap-6">
          {filtered.map((w) => (
            <Link to="#" key={w.id} className="group relative overflow-hidden aspect-[4/3] bg-neutral-200 block">
              <img src={w.image} alt={w.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute top-4 left-4 right-4 flex items-start justify-between text-[#F3EEE4]">
                <span className="mono text-[10px] uppercase tracking-widest">{w.category}</span>
                <span className="mono text-[10px] uppercase tracking-widest">{w.year}</span>
              </div>
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-[#F3EEE4]">
                <div>
                  <h3 className="serif text-2xl md:text-4xl leading-tight">{w.title}</h3>
                  <p className="text-xs md:text-sm mt-1 text-neutral-200/80">{w.subtitle}</p>
                </div>
                <span className="w-10 h-10 rounded-full bg-[#F3EEE4] text-[#0D0D0D] flex items-center justify-center transition-transform group-hover:rotate-45"><ArrowUpRight size={16} /></span>
              </div>
            </Link>
          ))}
        </div>
        {filtered.length === 0 && (
          <div className="py-24 text-center">
            <p className="serif italic-serif text-5xl text-neutral-400">nothing under this category yet.</p>
            <p className="mt-4 text-sm text-neutral-500">Try another filter or reach out for archive access.</p>
          </div>
        )}
      </section>

      <section className="max-w-[1400px] mx-auto px-5 md:px-8 pb-24">
        <div className="rounded-3xl bg-[#0D0D0D] text-[#F3EEE4] p-10 md:p-14 flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="eyebrow !text-neutral-500">Bespoke</p>
            <h3 className="serif text-3xl md:text-5xl mt-3">Need something not in the index?</h3>
          </div>
          <Link to="/contact" className="inline-flex items-center gap-2 bg-[#E88A5A] text-[#0D0D0D] rounded-full px-6 py-3 hover:bg-[#F3EEE4] transition">
            Commission a project <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Work;
