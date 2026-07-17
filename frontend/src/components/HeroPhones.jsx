import React from 'react';
import { LAGUPAY_SCREENS } from '../mock/mock';
import { TrendingUp, Users, DollarSign, Sparkles } from 'lucide-react';

const Phone = ({ src, className = '', style = {} }) => (
  <div
    className={`relative rounded-[36px] bg-neutral-900 p-1.5 shadow-[0_50px_100px_-30px_rgba(10,10,10,0.4),0_25px_50px_-25px_rgba(108,76,241,0.25)] ${className}`}
    style={style}
  >
    <div className="absolute -top-px left-1/2 -translate-x-1/2 w-24 h-6 bg-neutral-900 rounded-b-2xl z-10" />
    <div className="rounded-[30px] overflow-hidden bg-black">
      <img src={src} alt="LaguPay screen" className="w-full h-full object-cover" draggable={false} />
    </div>
  </div>
);

const MiniLine = () => (
  <svg viewBox="0 0 120 40" className="w-full h-10">
    <defs>
      <linearGradient id="lg" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0%" stopColor="#6C4CF1" stopOpacity="0.35" />
        <stop offset="100%" stopColor="#6C4CF1" stopOpacity="0" />
      </linearGradient>
    </defs>
    <path d="M0,30 L15,25 L30,28 L45,20 L60,22 L75,14 L90,16 L105,8 L120,4" fill="none" stroke="#6C4CF1" strokeWidth="2" />
    <path d="M0,30 L15,25 L30,28 L45,20 L60,22 L75,14 L90,16 L105,8 L120,4 L120,40 L0,40 Z" fill="url(#lg)" />
  </svg>
);

const HeroPhones = () => {
  return (
    <div className="relative w-full h-[600px] md:h-[680px]">
      {/* Ambient glows */}
      <div className="glow-purple w-96 h-96 -top-10 -right-10" />
      <div className="glow-orange w-80 h-80 bottom-10 -left-10" />

      {/* Grid dots */}
      <div className="absolute inset-0 grid-lines opacity-60 rounded-[32px]" />

      {/* Back phone — Cards */}
      <div className="absolute top-6 right-6 w-[210px] md:w-[240px] float-slow" style={{ transform: 'rotate(8deg)' }}>
        <Phone src={LAGUPAY_SCREENS.cards} />
      </div>

      {/* Middle phone — Dashboard */}
      <div className="absolute top-16 md:top-20 left-[8%] md:left-[6%] w-[230px] md:w-[270px] float" style={{ transform: 'rotate(-6deg)' }}>
        <Phone src={LAGUPAY_SCREENS.dashboard} />
      </div>

      {/* Front phone — Password entry */}
      <div className="absolute bottom-2 right-[10%] md:right-[14%] w-[240px] md:w-[280px] float-delay z-10" style={{ transform: 'rotate(-2deg)' }}>
        <Phone src={LAGUPAY_SCREENS.password} />
      </div>

      {/* Floating card — Balance */}
      <div className="absolute top-1/3 -left-1 md:left-4 z-20 glass rounded-2xl p-3.5 pr-4 w-[210px] float" style={{ animationDelay: '-2s' }}>
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#6C4CF1,#8B5CF6)' }}>
            <DollarSign size={16} className="text-white" />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-widest text-neutral-500">Balance</p>
            <p className="font-semibold text-[15px]">$24,560.00</p>
          </div>
        </div>
        <MiniLine />
        <p className="text-[10px] text-emerald-600 font-medium">+12.4% this month</p>
      </div>

      {/* Floating card — Growth */}
      <div className="absolute bottom-24 -right-2 md:right-4 z-20 glass rounded-2xl p-3.5 w-[190px] float-delay">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#F7A13B,#FBBF24)' }}>
            <TrendingUp size={14} className="text-white" />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-widest text-neutral-500">Onboarding</p>
            <p className="font-semibold text-[15px]">+42%</p>
          </div>
        </div>
        <div className="flex items-end gap-1 h-10">
          {[30,45,50,65,55,72,80,90].map((h,i)=>(<div key={i} className="w-2 rounded-t" style={{ height: `${h}%`, background: i>=5 ? '#F7A13B' : '#F7A13B55' }} />))}
        </div>
      </div>

      {/* Chip — Award style */}
      <div className="absolute top-0 left-4 md:left-16 z-20 glass rounded-full px-3 py-1.5 flex items-center gap-2 float-slow">
        <Sparkles size={12} className="text-[#6C4CF1]" />
        <span className="text-[11px] font-medium">Case Study — LaguPay</span>
      </div>

      {/* Chip — users */}
      <div className="absolute bottom-6 left-8 md:left-24 z-20 glass rounded-full px-3 py-1.5 flex items-center gap-2 float">
        <Users size={12} className="text-[#F7A13B]" />
        <span className="text-[11px] font-medium">22 users interviewed</span>
      </div>
    </div>
  );
};

export default HeroPhones;
