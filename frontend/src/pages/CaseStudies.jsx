import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CASE_STUDIES } from '../mock/mock';

const CaseStudies = () => {
  return (
    <main className="aura-bg">
      <section className="max-w-7xl mx-auto px-5 md:px-8 pt-14 pb-8">
        <div className="flex items-center gap-2 text-xs tracking-[0.25em] text-violet-600 dark:text-violet-400 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-violet-500" /> FEATURED WORK
        </div>
        <div className="flex items-end justify-between flex-wrap gap-6 mb-6">
          <div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-neutral-900 dark:text-white leading-none">Case Studies</h1>
            <p className="mt-4 text-neutral-600 dark:text-neutral-400">Design. Strategy. Data. Impact.</p>
          </div>
          <Link to="/work" className="gradient-text font-semibold inline-flex items-center gap-2">View all work <ArrowRight size={16} /></Link>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 md:px-8 pb-16 space-y-6">
        {CASE_STUDIES.map((cs) => (
          <Link key={cs.slug} to={`/case-studies/${cs.slug}`} className="block">
            <div className="card-soft rounded-3xl overflow-hidden grid md:grid-cols-2 hover-lift">
              <div className={`relative flex items-center justify-center min-h-[260px] p-8 ${cs.dark ? 'bg-neutral-950' : 'bg-gradient-to-br from-violet-50 to-orange-50 dark:from-violet-900/20 dark:to-orange-900/10'}`}>
                <img src={cs.image} alt={cs.name} className="max-h-64 object-contain rounded-2xl" />
              </div>
              <div className="p-8 md:p-10 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs font-bold text-neutral-500">{cs.number}</span>
                  <span className="text-[10px] tracking-[0.25em] text-violet-600 font-semibold">{cs.tag}</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-extrabold text-neutral-900 dark:text-white">{cs.name}</h3>
                <p className="text-lg font-semibold text-neutral-600 dark:text-neutral-400">{cs.subtitle}</p>
                <p className="mt-3 text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-md">{cs.description}</p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {cs.chips.map((c) => (
                    <span key={c} className="text-xs px-3 py-1 rounded-full border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900">{c}</span>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-8 items-end">
                  {cs.metrics.map((m) => (
                    <div key={m.label}>
                      <p className="text-2xl font-extrabold" style={{ color: cs.accent }}>{m.value}</p>
                      <p className="text-xs text-neutral-500 max-w-[180px]">{m.label}</p>
                    </div>
                  ))}
                  <div className="ml-auto">
                    <span className="w-12 h-12 rounded-full gradient-btn inline-flex items-center justify-center"><ArrowRight size={16} /></span>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </section>
    </main>
  );
};

export default CaseStudies;
