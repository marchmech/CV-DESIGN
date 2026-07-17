import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Zap, Tv, Wifi, LineChart } from 'lucide-react';
import { CASE_STUDIES } from '../mock/mock';
import { MiniLineChart } from '../components/HeroCards';

const CaseStudyDetail = () => {
  const { slug } = useParams();
  const cs = CASE_STUDIES.find((c) => c.slug === slug) || CASE_STUDIES[0];
  const idx = CASE_STUDIES.findIndex((c) => c.slug === cs.slug);
  const next = CASE_STUDIES[(idx + 1) % CASE_STUDIES.length];

  return (
    <main className="aura-bg">
      <section className="max-w-7xl mx-auto px-5 md:px-8 pt-10 pb-6">
        <Link to="/case-studies" className="inline-flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400 hover:text-neutral-900">
          <ArrowLeft size={14} /> Back to all work
        </Link>
      </section>

      <section className="max-w-7xl mx-auto px-5 md:px-8 pb-10 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <span className="text-xs font-bold text-neutral-500">{cs.number}</span>
            <span className="text-[10px] tracking-[0.25em] text-violet-600 font-semibold">{cs.tag}</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold leading-[0.95] text-neutral-900 dark:text-white">
            {cs.name}<br />{cs.subtitle.split(' ')[0]}<br /><span className="gradient-text">{cs.subtitle.split(' ').slice(1).join(' ') || 'Redefined.'}</span>
          </h1>
          <p className="mt-5 text-neutral-600 dark:text-neutral-300 max-w-lg leading-relaxed">
            {cs.name} is a {cs.subtitle.toLowerCase()}. {cs.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-10">
            {cs.metrics.map((m) => (
              <div key={m.label}>
                <p className="text-3xl font-extrabold" style={{ color: cs.accent }}>{m.value}</p>
                <p className="text-xs text-neutral-500 max-w-[200px]">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className={`rounded-3xl p-8 flex items-center justify-center ${cs.dark ? 'bg-neutral-950' : 'bg-gradient-to-br from-violet-50 to-orange-50'}`}>
          <img src={cs.image} alt={cs.name} className="max-h-[440px] object-contain rounded-2xl" />
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 md:px-8 py-14 grid md:grid-cols-2 gap-10">
        <div>
          <p className="text-xs tracking-[0.25em] text-violet-600 font-semibold mb-3">THE PROBLEM</p>
          <h3 className="text-2xl md:text-3xl font-extrabold text-neutral-900 dark:text-white">Users struggled with complex banking flows, hidden fees, and a confusing interface that made financial tasks frustrating and time-consuming.</h3>
        </div>
        <div>
          <p className="text-xs tracking-[0.25em] text-violet-600 font-semibold mb-3">THE SOLUTION</p>
          <h3 className="text-2xl md:text-3xl font-extrabold text-neutral-900 dark:text-white">We simplified the experience, created clear financial visibility, and introduced smart features that help users make better financial decisions.</h3>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 md:px-8 py-6 grid md:grid-cols-2 gap-6">
        <div className="card-soft rounded-3xl p-8">
          <p className="text-xs tracking-[0.25em] text-neutral-500 font-semibold mb-4">PAY BILLS</p>
          <div className="space-y-3">
            {[{i:Zap,label:'Electricity'},{i:Wifi,label:'Internet'},{i:Tv,label:'TV Subscription'}].map((r,i)=>(
              <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800">
                <span className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: '#7C5CE622', color: '#7C5CE6' }}><r.i size={16} /></span>
                <span className="font-semibold text-neutral-800 dark:text-neutral-200">{r.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="card-soft rounded-3xl p-8">
          <p className="text-xs tracking-[0.25em] text-neutral-500 font-semibold mb-4">ANALYTICS</p>
          <div className="flex items-center gap-2 mb-2 text-neutral-700 dark:text-neutral-300">
            <LineChart size={16} /> <span className="text-sm">Spending trends</span>
          </div>
          <MiniLineChart />
          <p className="text-xs text-neutral-500 mt-2">Personalised insights that help users spend smarter and save more.</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 md:px-8 py-16">
        <div className="card-soft rounded-3xl p-8 md:p-12 flex items-center justify-between flex-wrap gap-6">
          <div>
            <p className="text-xs tracking-[0.25em] text-violet-600 font-semibold mb-2">NEXT PROJECT</p>
            <h3 className="text-3xl md:text-4xl font-extrabold text-neutral-900 dark:text-white">{next.name} — {next.subtitle}</h3>
          </div>
          <Link to={`/case-studies/${next.slug}`} className="gradient-btn inline-flex items-center gap-2 pl-5 pr-2 py-3 rounded-full text-sm font-semibold">
            View next <span className="w-7 h-7 rounded-full bg-white/25 flex items-center justify-center"><ArrowRight size={14} /></span>
          </Link>
        </div>
      </section>
    </main>
  );
};

export default CaseStudyDetail;
