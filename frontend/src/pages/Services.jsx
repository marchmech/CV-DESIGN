import React from 'react';
import { Package, Monitor, Sparkles, BarChart3, LayoutDashboard, Wand2 } from 'lucide-react';
import { SERVICES } from '../mock/mock';

const iconMap = {
  package: Package,
  monitor: Monitor,
  sparkles: Sparkles,
  'bar-chart': BarChart3,
  'layout-dashboard': LayoutDashboard,
  wand: Wand2,
};

const Services = () => {
  return (
    <main className="aura-bg">
      <section className="max-w-7xl mx-auto px-5 md:px-8 pt-14 pb-8">
        <div className="flex items-center gap-2 text-xs tracking-[0.25em] text-violet-600 dark:text-violet-400 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-violet-500" /> WHAT I DO
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold text-neutral-900 dark:text-white leading-none">Services I Offer</h1>
        <p className="mt-4 text-neutral-600 dark:text-neutral-400 max-w-xl">End-to-end design and data services to help your business grow and scale.</p>
      </section>

      <section className="max-w-7xl mx-auto px-5 md:px-8 pb-16 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {SERVICES.map((s) => {
          const Icon = iconMap[s.icon] || Package;
          return (
            <div key={s.title} className="card-soft rounded-2xl p-7 hover-lift">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: 'linear-gradient(135deg, rgba(124,92,230,0.15), rgba(240,153,92,0.15))', color: '#7C5CE6' }}>
                <Icon size={22} />
              </div>
              <h3 className="text-lg font-extrabold text-neutral-900 dark:text-white">{s.title}</h3>
              <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">{s.desc}</p>
            </div>
          );
        })}
      </section>
    </main>
  );
};

export default Services;
