import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock } from 'lucide-react';
import { JOURNAL } from '../mock/mock';

const Journal = () => {
  const featured = JOURNAL[0];
  const rest = JOURNAL.slice(1);
  return (
    <main className="bg-white pt-32 md:pt-40">
      <section className="max-w-[1280px] mx-auto px-5 md:px-6 pb-14">
        <div className="eyebrow">Journal — Field notes</div>
        <h1 className="display text-[15vw] md:text-[9vw] mt-6 tracking-tight">Notes &amp; <span className="text-grad">essays.</span></h1>
        <p className="mt-6 text-lg text-neutral-500 max-w-xl">Short essays on UX research, data insight, marketing craft and creative production.</p>
      </section>

      <section className="max-w-[1280px] mx-auto px-5 md:px-6 py-8">
        <Link to="#" className="group card p-6 md:p-10 grid md:grid-cols-2 gap-8 items-center card-hover">
          <div className="aspect-[4/3] overflow-hidden rounded-2xl">
            <img src={featured.image} alt={featured.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
          </div>
          <div>
            <div className="eyebrow">Featured essay</div>
            <h2 className="section-title mt-4">{featured.title}</h2>
            <p className="mt-4 text-neutral-500 max-w-md">{featured.excerpt}</p>
            <div className="mt-6 flex items-center gap-4 text-xs text-neutral-500">
              <span className="font-medium text-neutral-700">{featured.tag}</span><span>•</span>
              <span>{featured.date}</span><span>•</span>
              <span className="inline-flex items-center gap-1"><Clock size={12} /> {featured.read}</span>
            </div>
            <div className="mt-6 inline-flex items-center gap-2 text-sm font-medium">Read essay <ArrowUpRight size={14} /></div>
          </div>
        </Link>
      </section>

      <section className="max-w-[1280px] mx-auto px-5 md:px-6 py-10">
        <div className="grid md:grid-cols-2 gap-6">
          {rest.map((p) => (
            <Link to="#" key={p.slug} className="group card p-6 flex gap-5 card-hover">
              <div className="w-32 h-24 rounded-xl overflow-hidden shrink-0">
                <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-widest text-neutral-500 flex items-center gap-3">
                  <span className="font-medium text-neutral-700">{p.tag}</span><span>•</span><span>{p.date}</span><span>•</span><span>{p.read}</span>
                </div>
                <h3 className="text-xl md:text-2xl font-semibold tracking-tight mt-2">{p.title}</h3>
                <p className="text-sm text-neutral-500 mt-2">{p.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-5 md:px-6 py-24">
        <div className="card p-10 md:p-14 flex flex-wrap items-center justify-between gap-6">
          <div>
            <div className="eyebrow">Newsletter</div>
            <h3 className="section-title mt-3">Fewer, better <span className="text-grad-p">dispatches.</span></h3>
            <p className="text-neutral-500 mt-2">One quiet email per month on design, data and creative work.</p>
          </div>
          <form onSubmit={(e)=>e.preventDefault()} className="flex items-center gap-2 min-w-[280px]">
            <input placeholder="you@studio.com" className="px-4 py-3 rounded-full border border-neutral-200 bg-white outline-none focus:border-neutral-900 transition text-sm" />
            <button className="btn-primary !py-3 !px-4 text-sm">Subscribe</button>
          </form>
        </div>
      </section>
    </main>
  );
};

export default Journal;
