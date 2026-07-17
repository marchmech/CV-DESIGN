import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CASE_STUDIES } from '../mock/mock';

const Work = () => {
  return (
    <main className="aura-bg">
      <section className="max-w-7xl mx-auto px-5 md:px-8 pt-14 pb-8">
        <div className="flex items-center gap-2 text-xs tracking-[0.25em] text-violet-600 dark:text-violet-400 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-violet-500" /> SELECTED WORK
        </div>
        <div className="flex items-end justify-between flex-wrap gap-6">
          <h1 className="text-5xl md:text-7xl font-extrabold text-neutral-900 dark:text-white leading-none">My Work.</h1>
          <p className="text-neutral-600 dark:text-neutral-400 max-w-md">A collection of products, experiments and stories that helped businesses grow.</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 md:px-8 pb-16">
        <div className="grid md:grid-cols-2 gap-6">
          {CASE_STUDIES.map((cs) => (
            <Link key={cs.slug} to={`/case-studies/${cs.slug}`} className="card-soft rounded-3xl overflow-hidden hover-lift block">
              <div className={`h-56 flex items-center justify-center ${cs.dark ? 'bg-neutral-950' : 'bg-gradient-to-br from-violet-50 to-orange-50'}`}>
                <img src={cs.image} alt={cs.name} className="max-h-52 object-contain rounded-xl" />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xs font-bold text-neutral-500">{cs.number}</span>
                  <span className="text-[10px] tracking-[0.25em] text-violet-600 font-semibold">{cs.tag}</span>
                </div>
                <h3 className="text-2xl font-extrabold text-neutral-900 dark:text-white">{cs.name}</h3>
                <p className="text-neutral-500 font-medium">{cs.subtitle}</p>
                <p className="mt-3 text-sm text-neutral-600 dark:text-neutral-400">{cs.description}</p>
                <div className="mt-4 flex justify-between items-center">
                  <div className="flex flex-wrap gap-2">
                    {cs.chips.slice(0,2).map((c) => (
                      <span key={c} className="text-xs px-3 py-1 rounded-full border border-neutral-200 dark:border-neutral-700">{c}</span>
                    ))}
                  </div>
                  <span className="w-10 h-10 rounded-full gradient-btn inline-flex items-center justify-center"><ArrowRight size={14} /></span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Work;
