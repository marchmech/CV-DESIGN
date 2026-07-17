import React from 'react';
import { HERO_CARDS } from '../mock/mock';
import { ArrowRight, TrendingUp, PieChart, BarChart3 } from 'lucide-react';
import { Link } from 'react-router-dom';

const PhoneMock = () => (
  <div className="w-32 h-56 md:w-40 md:h-72 rounded-[22px] bg-neutral-900 p-1.5 shadow-xl">
    <div className="w-full h-full rounded-[18px] bg-gradient-to-b from-neutral-900 to-neutral-950 p-3 text-white text-[9px] flex flex-col">
      <div className="flex items-center justify-between text-[8px] text-neutral-400">
        <span>12:37</span>
        <span>•••</span>
      </div>
      <div className="mt-3">
        <div className="flex items-center gap-1.5">
          <div className="w-4 h-4 rounded-md" style={{ background: 'linear-gradient(135deg,#F0995C,#7C5CE6)' }} />
          <span className="font-semibold text-[10px]">LaguPay</span>
        </div>
        <p className="text-[8px] text-neutral-500 mt-3">Total Balance</p>
        <p className="text-white font-bold text-[13px]">₦1,250,000.00</p>
      </div>
      <div className="grid grid-cols-4 gap-1.5 mt-3">
        {['Send','Receive','Top up','More'].map((k) => (
          <div key={k} className="bg-neutral-800 rounded-md p-1 flex flex-col items-center gap-0.5">
            <div className="w-3 h-3 rounded-full" style={{ background: '#F0995C33' }} />
            <span className="text-[7px] text-neutral-400">{k}</span>
          </div>
        ))}
      </div>
      <div className="mt-3">
        <p className="text-[8px] text-neutral-500 mb-1">Recent Transactions</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <div className="w-4 h-4 rounded-full bg-violet-500" />
            <div>
              <p className="text-[8px] text-white">To John Doe</p>
              <p className="text-[7px] text-neutral-500">Today, 10:30 AM</p>
            </div>
          </div>
          <span className="text-[8px] text-white">-₦80,000</span>
        </div>
      </div>
    </div>
  </div>
);

const MiniLineChart = () => (
  <svg viewBox="0 0 120 50" className="w-full h-14">
    <defs>
      <linearGradient id="lg1" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0%" stopColor="#7C5CE6" stopOpacity="0.4" />
        <stop offset="100%" stopColor="#7C5CE6" stopOpacity="0" />
      </linearGradient>
    </defs>
    <path d="M0,40 L15,32 L30,36 L45,28 L60,30 L75,20 L90,22 L105,10 L120,5" fill="none" stroke="#7C5CE6" strokeWidth="2" />
    <path d="M0,40 L15,32 L30,36 L45,28 L60,30 L75,20 L90,22 L105,10 L120,5 L120,50 L0,50 Z" fill="url(#lg1)" />
  </svg>
);

const MiniBarChart = () => (
  <div className="flex items-end gap-1 h-14">
    {[30,55,40,70,60,85,75].map((h,i)=>(
      <div key={i} className="w-3 rounded-t" style={{ height: `${h}%`, background: i===5?'#7C5CE6':'#C4B5FD' }} />
    ))}
  </div>
);

const Donut = ({ color = '#7C5CE6' }) => (
  <div className="relative w-12 h-12">
    <svg viewBox="0 0 36 36" className="w-full h-full">
      <circle cx="18" cy="18" r="14" fill="none" stroke="#E5E7EB" strokeWidth="4" />
      <circle cx="18" cy="18" r="14" fill="none" stroke={color} strokeWidth="4" strokeDasharray="66 100" strokeLinecap="round" transform="rotate(-90 18 18)" />
    </svg>
  </div>
);

const HeroCard = ({ card, children }) => (
  <div className={`card-soft rounded-2xl p-5 floaty ${card.rotate} hover-lift`} style={{ animationDelay: `${Math.random()}s` }}>
    <div className="absolute -top-3 right-3 text-[10px] text-neutral-500">{card.id}</div>
    <div className="flex items-center gap-2 mb-3">
      {card.slug === 'lagupay' && (
        <div className="w-6 h-6 rounded-md flex items-center justify-center text-white text-[10px]" style={{ background: 'linear-gradient(135deg,#F0995C,#7C5CE6)' }}>Lp</div>
      )}
      {card.slug === 'halo-marketing' && (
        <div className="w-6 h-6 rounded-md bg-violet-100 flex items-center justify-center text-violet-700 text-[10px] font-bold">H</div>
      )}
      {card.slug === 'loopdesk' && (
        <div className="w-6 h-6 rounded-md bg-violet-100 flex items-center justify-center text-violet-700 text-[12px]">∞</div>
      )}
      <span className="text-sm font-semibold text-neutral-800 dark:text-neutral-200">{card.brand}</span>
    </div>
    <h3 className="text-xl md:text-2xl font-bold leading-tight text-neutral-900 dark:text-white">
      {card.title}<br />
      <span style={{ background: 'linear-gradient(90deg,#7C5CE6,#F0995C)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{card.highlight.replace('.','')}</span>.
    </h3>
    <div className="mt-4">{children}</div>
    <Link to={`/case-studies/${card.slug}`} className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-neutral-700 dark:text-neutral-300">
      View case study <ArrowRight size={12} />
    </Link>
  </div>
);

const HeroCards = () => {
  return (
    <div className="relative h-[700px] md:h-[760px] w-full">
      {/* orbs */}
      <div className="orb w-4 h-4 bg-violet-400 top-24 left-6" />
      <div className="orb w-3 h-3 bg-orange-400 top-40 left-14" />
      <div className="orb w-3 h-3 bg-violet-500 bottom-40 left-4" />

      <div className="absolute top-0 right-0 w-[62%] z-30">
        <HeroCard card={HERO_CARDS[0]}>
          <div className="flex justify-end"><PhoneMock /></div>
        </HeroCard>
      </div>

      <div className="absolute top-[320px] left-0 w-[75%] z-20">
        <HeroCard card={HERO_CARDS[1]}>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <p className="text-[10px] text-neutral-500">Total Revenue</p>
              <p className="text-lg font-bold text-neutral-900 dark:text-white">$212,430</p>
              <p className="text-[10px] text-emerald-600 font-semibold">+23.5% <span className="text-neutral-400">vs last month</span></p>
              <MiniLineChart />
            </div>
            <div className="pl-3">
              <p className="text-[10px] text-neutral-500 mb-1">Channels</p>
              <div className="space-y-1 text-[10px]">
                <div className="flex justify-between"><span className="text-neutral-600 dark:text-neutral-400">Paid Search</span><span className="font-semibold">48%</span></div>
                <div className="flex justify-between"><span className="text-neutral-600 dark:text-neutral-400">Social Media</span><span className="font-semibold">26%</span></div>
                <div className="flex justify-between"><span className="text-neutral-600 dark:text-neutral-400">Email</span><span className="font-semibold">16%</span></div>
                <div className="flex justify-between"><span className="text-neutral-600 dark:text-neutral-400">Direct</span><span className="font-semibold">10%</span></div>
              </div>
              <div className="mt-2 flex justify-end"><Donut /></div>
            </div>
          </div>
        </HeroCard>
      </div>

      <div className="absolute bottom-0 right-4 w-[62%] z-10">
        <HeroCard card={HERO_CARDS[2]}>
          <div className="grid grid-cols-2 gap-3 items-end">
            <div>
              <p className="text-[10px] text-neutral-500">MRR Overview</p>
              <p className="text-lg font-bold text-neutral-900 dark:text-white">$292K</p>
              <p className="text-[10px] text-emerald-600 font-semibold">+12.5% <span className="text-neutral-400">vs last month</span></p>
            </div>
            <MiniBarChart />
          </div>
        </HeroCard>
      </div>

      <div className="orb w-3 h-3 bg-orange-400 top-1/2 left-2" />
    </div>
  );
};

export default HeroCards;
export { Donut, MiniBarChart, MiniLineChart, PhoneMock };
