import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { ABOUT_PORTRAIT, EXPERTISE, TOOLS, EXPERIENCE } from '../mock/mock';

const About = () => {
  return (
    <main className="aura-bg">
      <section className="max-w-7xl mx-auto px-5 md:px-8 pt-14 pb-16">
        <div className="flex items-center gap-2 text-xs tracking-[0.25em] text-violet-600 dark:text-violet-400 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-violet-500" /> ABOUT ME
        </div>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-7xl font-extrabold leading-[0.95] text-neutral-900 dark:text-white">
              Designing with <span className="gradient-text">purpose.</span><br />
              Building with <span className="gradient-text">intention.</span>
            </h1>
            <p className="mt-6 text-lg text-neutral-600 dark:text-neutral-300 max-w-xl leading-relaxed">
              I&rsquo;m Collins Victor — a Product Designer and data enthusiast passionate about building products that are not only beautiful, but effective and impactful for the businesses that use them.
            </p>
            <ul className="mt-6 space-y-2 text-neutral-700 dark:text-neutral-300">
              <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-violet-600" /> 3+ Years of Experience</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-violet-600" /> 15+ Projects Completed</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-violet-600" /> 5+ Industries Served</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-violet-600" /> 100% Client Satisfaction</li>
            </ul>
            <div className="mt-8 flex gap-3">
              <Link to="/contact" className="gradient-btn inline-flex items-center gap-2 pl-5 pr-2 py-2 rounded-full text-sm font-semibold">
                Let&rsquo;s talk
                <span className="w-7 h-7 rounded-full bg-white/25 flex items-center justify-center"><ArrowRight size={14} /></span>
              </Link>
              <a href="#" className="inline-flex items-center gap-2 pl-5 pr-2 py-2 rounded-full text-sm font-semibold bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
                Download resume
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem]" style={{ background: 'radial-gradient(60% 60% at 50% 30%, rgba(196,148,255,0.35) 0%, rgba(240,153,92,0.15) 60%, transparent 100%)' }} />
            <img src={ABOUT_PORTRAIT} alt="Collins Victor" className="relative rounded-[2rem] w-full max-w-md mx-auto object-cover aspect-[4/5] shadow-2xl" />
          </div>
        </div>
      </section>

      {/* EXPERTISE */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-16 grid md:grid-cols-2 gap-14">
        <div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-neutral-900 dark:text-white mb-8">Expertise</h2>
          <div className="space-y-5">
            {EXPERTISE.map((e) => (
              <div key={e.label}>
                <div className="flex justify-between text-sm font-semibold">
                  <span className="text-neutral-800 dark:text-neutral-200">{e.label}</span>
                  <span className="text-neutral-500">{e.value}%</span>
                </div>
                <div className="mt-2 h-1.5 rounded-full bg-neutral-200 dark:bg-neutral-800 overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${e.value}%`, background: 'linear-gradient(90deg,#7C5CE6,#F0995C)' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-neutral-900 dark:text-white mb-8">Tools I Use</h2>
          <div className="grid grid-cols-4 sm:grid-cols-6 gap-4">
            {TOOLS.map((t) => (
              <div key={t.name} title={t.name} className="aspect-square rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex items-center justify-center hover-lift">
                <span className="text-lg font-bold" style={{ color: t.color }}>{t.letter}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-16">
        <h2 className="text-3xl md:text-4xl font-extrabold text-neutral-900 dark:text-white mb-10">Experience</h2>
        <div className="space-y-4">
          {EXPERIENCE.map((e, i) => (
            <div key={i} className="card-soft rounded-2xl p-6 grid md:grid-cols-3 gap-4 hover-lift">
              <p className="text-sm font-semibold text-violet-600">{e.period}</p>
              <div>
                <p className="font-bold text-neutral-900 dark:text-white">{e.title}</p>
                <p className="text-sm text-neutral-500">{e.company}</p>
              </div>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">{e.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default About;
