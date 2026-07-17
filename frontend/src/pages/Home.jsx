import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, DollarSign, FlaskConical, UserRound, ChevronDown } from 'lucide-react';
import TrustedBy from '../components/TrustedBy';
import HeroCards from '../components/HeroCards';
import { STATS, CASE_STUDIES } from '../mock/mock';
import { MiniLineChart, Donut, MiniBarChart } from '../components/HeroCards';

const StatIcon = ({ name, color }) => {
  const map = { dollar: DollarSign, flask: FlaskConical, user: UserRound };
  const Icon = map[name] || DollarSign;
  return (
    <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: `${color}22`, color }}>
      <Icon size={22} />
    </div>
  );
};

const Home = () => {
  return (
    <main className="aura-bg">
      {/* HERO */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 pt-10 md:pt-16 pb-16 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <p className="text-sm font-medium text-neutral-500 tracking-wider mb-4">HELLO, I&rsquo;M</p>
          <h1 className="text-[64px] md:text-[104px] leading-[0.95] font-extrabold tracking-tight">
            <span className="text-neutral-900 dark:text-white">Collins</span><br />
            <span className="gradient-text">Victor.</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-neutral-600 dark:text-neutral-300 max-w-xl leading-relaxed">
            Product Designer crafting digital experiences that solve <span className="gradient-text font-semibold">real problems</span>, drive <span className="gradient-text font-semibold">growth</span>, and create <span className="gradient-text font-semibold">meaningful impact</span>.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link to="/work" className="gradient-btn inline-flex items-center gap-2 pl-6 pr-2 py-3 rounded-full text-[15px] font-semibold">
              Explore my work
              <span className="w-8 h-8 rounded-full bg-white/25 flex items-center justify-center"><ArrowRight size={15} /></span>
            </Link>
            <Link to="/about" className="inline-flex items-center gap-2 pl-6 pr-2 py-3 rounded-full text-[15px] font-semibold bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:shadow-md transition">
              About me
              <span className="w-8 h-8 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center"><ArrowRight size={15} /></span>
            </Link>
          </div>

          <div className="mt-12"><TrustedBy /></div>
        </div>

        <div className="relative">
          <HeroCards />
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center scroll-arrow">
            <span className="text-[10px] tracking-[0.3em] text-neutral-500">SCROLL</span>
            <div className="mt-2 w-9 h-9 rounded-full border border-neutral-300 dark:border-neutral-700 flex items-center justify-center">
              <ChevronDown size={14} />
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 pb-16">
        <div className="card-soft rounded-3xl p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
          {STATS.map((s, i) => (
            <div key={i} className="flex items-center gap-4">
              <StatIcon name={s.icon} color={s.color} />
              <div>
                <p className="text-2xl md:text-3xl font-extrabold text-neutral-900 dark:text-white">{s.value}</p>
                <p className="text-sm font-semibold text-neutral-800 dark:text-neutral-200">{s.label}</p>
                <p className="text-xs text-neutral-500">{s.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SELECTED CASE STUDIES */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-16">
        <div className="flex items-center gap-2 text-xs tracking-[0.25em] text-violet-600 dark:text-violet-400 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-violet-500" /> FEATURED WORK
        </div>
        <div className="flex items-end justify-between flex-wrap gap-6 mb-10">
          <div>
            <h2 className="text-4xl md:text-6xl font-extrabold text-neutral-900 dark:text-white leading-none">Selected Case<br />Studies</h2>
            <p className="mt-4 text-neutral-600 dark:text-neutral-400 max-w-md">A selection of projects where design, strategy and data came together to create real results.</p>
          </div>
          <Link to="/case-studies" className="gradient-text font-semibold inline-flex items-center gap-2">
            View all work <ArrowRight size={16} />
          </Link>
        </div>

        <div className="space-y-6">
          {CASE_STUDIES.map((cs) => (
            <Link key={cs.slug} to={`/case-studies/${cs.slug}`} className="block">
              <div className={`card-soft rounded-3xl overflow-hidden grid md:grid-cols-2 hover-lift ${cs.dark ? '' : ''}`}>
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
                      <span key={c} className="text-xs px-3 py-1 rounded-full border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300">{c}</span>
                    ))}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-8">
                    {cs.metrics.map((m) => (
                      <div key={m.label}>
                        <p className="text-2xl font-extrabold" style={{ color: cs.accent }}>{m.value}</p>
                        <p className="text-xs text-neutral-500 max-w-[180px]">{m.label}</p>
                      </div>
                    ))}
                    <div className="ml-auto self-end">
                      <span className="w-12 h-12 rounded-full gradient-btn inline-flex items-center justify-center"><ArrowRight size={16} /></span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* DATA SECTION */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-16 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-neutral-900 dark:text-white leading-tight">Turning raw data<br />into real decisions.</h2>
          <p className="mt-4 text-neutral-600 dark:text-neutral-400 max-w-md">I help teams make sense of complex data and turn insights into strategies that drive growth and performance.</p>
          <Link to="/work" className="mt-6 inline-flex items-center gap-2 pl-5 pr-2 py-2 rounded-full text-sm font-semibold gradient-btn">
            Explore data projects
            <span className="w-7 h-7 rounded-full bg-white/25 flex items-center justify-center"><ArrowRight size={14} /></span>
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="card-soft rounded-2xl p-5">
            <p className="text-xs text-neutral-500">Total Revenue</p>
            <p className="text-xl font-bold">$212,430 <span className="text-emerald-600 text-xs">+23.5%</span></p>
            <MiniLineChart />
          </div>
          <div className="card-soft rounded-2xl p-5">
            <p className="text-xs text-neutral-500 mb-2">Channels</p>
            <div className="flex items-center gap-3">
              <Donut />
              <ul className="text-[11px] space-y-1">
                <li className="flex gap-2"><span className="w-2 h-2 rounded-full bg-violet-500" /> Paid Search 48%</li>
                <li className="flex gap-2"><span className="w-2 h-2 rounded-full bg-orange-400" /> Social 26%</li>
                <li className="flex gap-2"><span className="w-2 h-2 rounded-full bg-violet-300" /> Email 16%</li>
              </ul>
            </div>
          </div>
          <div className="card-soft rounded-2xl p-5">
            <p className="text-xs text-neutral-500">Conversions</p>
            <p className="text-xl font-bold">12,875 <span className="text-emerald-600 text-xs">+19.2%</span></p>
            <MiniBarChart />
          </div>
          <div className="card-soft rounded-2xl p-5">
            <p className="text-xs text-neutral-500">Churn Risk</p>
            <p className="text-xl font-bold">31% <span className="text-rose-500 text-xs">-12.4%</span></p>
            <MiniLineChart />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-16">
        <div className="rounded-3xl p-10 md:p-14 relative overflow-hidden" style={{ background: 'linear-gradient(135deg,#1F1B3A 0%,#2A1F4B 100%)' }}>
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight">Have an idea?<br />Let&rsquo;s build something<br />people remember.</h2>
            <Link to="/contact" className="gradient-btn inline-flex items-center gap-2 pl-6 pr-2 py-3 rounded-full text-[15px] font-semibold">
              Let&rsquo;s create together
              <span className="w-8 h-8 rounded-full bg-white/25 flex items-center justify-center"><ArrowRight size={15} /></span>
            </Link>
          </div>
          <div className="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-violet-500/20 blur-3xl" />
          <div className="absolute -left-20 -bottom-20 w-72 h-72 rounded-full bg-orange-500/20 blur-3xl" />
        </div>
      </section>
    </main>
  );
};

export default Home;
