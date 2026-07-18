import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { FEATURED_WORK, LAGUPAY_SCREENS } from '../mock/mock';

const FILTERS = ['All', 'UX / UI', 'Data', 'Marketing', 'Creative'];
const mapFilter = { 'UX / UI': 'lagupay', 'Data': 'loopdesk', 'Marketing': 'halo', 'Creative': 'lens' };

const extraArt = [
  { id: 'photo-1', title: 'Studies in Stillness', category: 'Editorial — Photography', year: '2024', image: 'https://images.unsplash.com/photo-1571513722275-4b41940f54b8?w=1200&q=80', color: '#F7A13B' },
  { id: 'photo-2', title: 'Roadside Frames', category: 'Cinematography', year: '2023', image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1200&q=80', color: '#0A0A0A' },
  { id: 'photo-3', title: 'Colour Play', category: 'Retouching — Fashion', year: '2024', image: 'https://images.unsplash.com/photo-1601597565151-70c4020dc0e1?w=1200&q=80', color: '#6C4CF1' },
  { id: 'photo-4', title: 'Second Sky', category: 'AI — Visual Art', year: '2025', image: 'https://images.unsplash.com/photo-1636690581110-a512fed05fd3?w=1200&q=80', color: '#8B5CF6' },
];

const Work = () => {
  const [active, setActive] = useState('All');

  const filtered = active === 'All' ? FEATURED_WORK : FEATURED_WORK.filter(w => w.id === mapFilter[active]);

  return (
    <main className="bg-white pt-32 md:pt-40">
      <section className="max-w-[1280px] mx-auto px-5 md:px-6 pb-14">
        <div className="eyebrow">Archive — 2016 / 2025</div>
        <h1 className="display text-[15vw] md:text-[10vw] mt-6 tracking-tight">The <span className="text-grad">work.</span></h1>
        <p className="mt-6 text-neutral-500 max-w-xl">A running catalogue of products, campaigns, dashboards, portraits and films — filtered by discipline.</p>
      </section>

      <section className="max-w-[1280px] mx-auto px-5 md:px-6 pb-6">
        <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-neutral-100">
          {FILTERS.map((f) => (
            <button key={f} onClick={() => setActive(f)} className={`px-4 py-1.5 rounded-full text-sm border transition ${active===f ? 'bg-neutral-900 text-white border-neutral-900' : 'bg-white border-neutral-200 hover:border-neutral-900'}`}>{f}</button>
          ))}
          <span className="ml-auto text-xs text-neutral-500">{filtered.length} project{filtered.length !== 1 ? 's' : ''}</span>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-5 md:px-6 py-10">
        <div className="grid md:grid-cols-2 gap-6">
          {filtered.map((w) => (
            <Link to={`/work/${w.id}`} key={w.id} className="card p-6 md:p-8 card-hover overflow-hidden relative block" style={{ background: w.id==='quallo' ? '#0A0A0A' : '#fff', color: w.id==='quallo' ? '#fff' : '#0A0A0A' }}>
              <div className="flex items-center justify-between text-xs">
                <span className={`chip ${w.id==='quallo' ? '!bg-white/10 !text-neutral-300 !border-white/10' : ''}`}>{w.category}</span>
                <span className="uppercase tracking-widest opacity-60">{w.year}</span>
              </div>
              <h3 className="text-3xl md:text-4xl font-semibold tracking-tight mt-4">{w.title}<span className="text-grad-o">.</span></h3>
              <p className={`mt-1 ${w.id==='quallo' ? 'text-neutral-400' : 'text-neutral-500'}`}>{w.subtitle}</p>
              <div className="mt-6 aspect-[16/9] rounded-2xl overflow-hidden bg-neutral-50 border border-neutral-100 flex items-center justify-center">
                {w.id === 'lagupay' && <div className="flex gap-3 py-3"><img src={LAGUPAY_SCREENS.dashboard} className="w-24 rounded-2xl shadow-lg" alt="" /><img src={LAGUPAY_SCREENS.cards} className="w-24 rounded-2xl shadow-lg -mt-3" alt="" /><img src={LAGUPAY_SCREENS.password} className="w-24 rounded-2xl shadow-lg mt-3" alt="" /></div>}
                {w.id === 'loopdesk' && <div className="w-full p-5"><div className="h-24 flex items-end gap-1">{[30,45,50,65,55,72,68,85,90,78].map((h,i)=>(<div key={i} className="flex-1 rounded-t" style={{height:`${h}%`,background:i%3===0?'#6C4CF1':'#C7B8FB'}}/>))}</div></div>}
                {w.id === 'halo' && <div className="grid grid-cols-4 gap-2 p-5">{[0,1,2,3].map(i => <div key={i} className="aspect-square rounded-lg" style={{background:`linear-gradient(135deg, ${i%2? '#6C4CF1':'#F7A13B'}, ${i%2? '#8B5CF6':'#FBBF24'})`}} />)}</div>}
                {w.id === 'quallo' && <p className="display text-8xl text-grad-o">Q.</p>}
                {w.id === 'lens' && <div className="grid grid-cols-3 gap-1 w-full">{[0,1,2].map(i => <img key={i} src={extraArt[i].image} className="aspect-[3/4] object-cover" alt="" />)}</div>}
              </div>
              <div className="mt-6 flex flex-wrap gap-6 items-end justify-between">
                <p className={`text-sm max-w-md ${w.id==='quallo' ? 'text-neutral-400' : 'text-neutral-600'}`}>{w.result}</p>
                <span className="btn-primary !py-2 !px-4 text-sm">View <ArrowUpRight size={14} /></span>
              </div>
            </Link>
          ))}

          {active === 'All' || active === 'Creative' ? extraArt.map((a) => (
            <div key={a.id} className="card p-0 overflow-hidden card-hover group">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={a.image} alt={a.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <span className="chip">{a.category}</span>
                  <span className="text-xs text-neutral-500">{a.year}</span>
                </div>
                <h3 className="text-xl font-semibold mt-3 tracking-tight">{a.title}</h3>
              </div>
            </div>
          )) : null}
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-5 md:px-6 py-24">
        <div className="card p-10 md:p-14 flex flex-wrap items-center justify-between gap-6 relative overflow-hidden">
          <div className="glow-purple w-96 h-96 -top-20 -left-20" />
          <div className="glow-orange w-96 h-96 -bottom-20 -right-20" />
          <div className="relative">
            <div className="eyebrow">Bespoke</div>
            <h3 className="section-title mt-3">Not what you&rsquo;re looking for?</h3>
            <p className="text-neutral-500 mt-2 max-w-md">Every project is scoped from scratch — send a brief and I&rsquo;ll design a plan around it.</p>
          </div>
          <Link to="/contact" className="relative btn-grad">Commission a project <ArrowRight size={15} /></Link>
        </div>
      </section>
    </main>
  );
};

export default Work;
