import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import { JOURNAL_POSTS } from '../mock/mock';

const Journal = () => {
  const featured = JOURNAL_POSTS[0];
  const rest = JOURNAL_POSTS.slice(1);
  return (
    <main className="aura-bg">
      <section className="max-w-7xl mx-auto px-5 md:px-8 pt-14 pb-8">
        <div className="flex items-center gap-2 text-xs tracking-[0.25em] text-violet-600 dark:text-violet-400 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-violet-500" /> FROM THE JOURNAL
        </div>
        <div className="flex items-end justify-between flex-wrap gap-4">
          <h1 className="text-5xl md:text-7xl font-extrabold text-neutral-900 dark:text-white leading-none">Articles &amp; Insights</h1>
          <Link to="#" className="gradient-text font-semibold inline-flex items-center gap-2">View all articles <ArrowRight size={16} /></Link>
        </div>
        <p className="mt-4 text-neutral-600 dark:text-neutral-400">Thoughts on design, data and building great products.</p>
      </section>

      <section className="max-w-7xl mx-auto px-5 md:px-8 pb-8">
        <div className="card-soft rounded-3xl overflow-hidden grid md:grid-cols-2 hover-lift">
          <div className="h-64 md:h-auto" style={{ background: `url(${featured.image}) center/cover` }} />
          <div className="p-8 md:p-10 flex flex-col justify-center">
            <p className="text-xs tracking-[0.25em] text-violet-600 font-semibold">FEATURED ARTICLE</p>
            <h2 className="mt-3 text-2xl md:text-3xl font-extrabold text-neutral-900 dark:text-white">{featured.title}</h2>
            <p className="mt-3 text-neutral-600 dark:text-neutral-400">{featured.excerpt}</p>
            <div className="mt-5 flex items-center gap-4 text-xs text-neutral-500">
              <span>{featured.date}</span>
              <span className="inline-flex items-center gap-1"><Clock size={12} /> {featured.read}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 md:px-8 py-8 space-y-4">
        {rest.map((p) => (
          <div key={p.slug} className="card-soft rounded-2xl p-4 grid md:grid-cols-[120px_1fr_auto] items-center gap-5 hover-lift">
            <div className="w-full md:w-[120px] h-20 rounded-xl" style={{ background: `url(${p.image}) center/cover` }} />
            <div>
              <h3 className="font-bold text-neutral-900 dark:text-white">{p.title}</h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">{p.excerpt}</p>
            </div>
            <div className="text-right text-xs text-neutral-500">
              <p>{p.date}</p>
              <p className="inline-flex items-center gap-1 mt-1"><Clock size={12} /> {p.read}</p>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
};

export default Journal;
