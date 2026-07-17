import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock } from 'lucide-react';
import { JOURNAL } from '../mock/mock';

const Journal = () => {
  const featured = JOURNAL[0];
  const rest = JOURNAL.slice(1);
  return (
    <main className="cream-bg relative pt-32 md:pt-40">
      <section className="max-w-[1400px] mx-auto px-5 md:px-8 pb-10">
        <p className="eyebrow">Journal — Field notes</p>
        <h1 className="serif text-[14vw] md:text-[8vw] leading-[0.86] mt-4">
          Notes from <span className="italic-serif text-[#C24B1B]">the studio.</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-neutral-700">Short essays on cinema, colour, code and everything the studio is thinking about this month.</p>
      </section>

      <section className="max-w-[1400px] mx-auto px-5 md:px-8 py-10">
        <Link to="#" className="group grid md:grid-cols-2 gap-8 items-center">
          <div className="aspect-[4/3] overflow-hidden">
            <img src={featured.image} alt={featured.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
          </div>
          <div>
            <p className="eyebrow">Featured essay</p>
            <h2 className="serif text-4xl md:text-6xl leading-[0.95] mt-4">{featured.title}</h2>
            <p className="mt-4 text-neutral-700 text-lg max-w-md">{featured.excerpt}</p>
            <div className="mt-6 flex items-center gap-4 mono text-[10px] uppercase tracking-widest text-neutral-500">
              <span>{featured.date}</span><span>•</span><span className="inline-flex items-center gap-1"><Clock size={12} /> {featured.read}</span>
            </div>
            <div className="mt-6 inline-flex items-center gap-2 text-sm">Read essay <ArrowUpRight size={14} /></div>
          </div>
        </Link>
      </section>

      <section className="max-w-[1400px] mx-auto px-5 md:px-8 py-10 border-t border-neutral-900/10">
        <div className="grid md:grid-cols-2 gap-8">
          {rest.map((p) => (
            <Link to="#" key={p.slug} className="group grid grid-cols-[140px_1fr] gap-5 py-6 border-b border-neutral-900/10">
              <div className="h-24 w-[140px] overflow-hidden">
                <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div>
                <div className="flex items-center gap-3 mono text-[10px] uppercase tracking-widest text-neutral-500">
                  <span>{p.date}</span><span>•</span><span>{p.read}</span>
                </div>
                <h3 className="serif text-2xl md:text-3xl mt-2 leading-tight">{p.title}</h3>
                <p className="text-sm text-neutral-600 mt-2">{p.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Journal;
