import React from 'react';
import { Infinity as InfinityIcon } from 'lucide-react';

export const BrandGoogle = () => (
  <span className="font-serif text-2xl md:text-[26px] tracking-tight text-neutral-800 dark:text-neutral-200">
    <span style={{ color: '#4285F4' }}>G</span>
    <span style={{ color: '#EA4335' }}>o</span>
    <span style={{ color: '#FBBC05' }}>o</span>
    <span style={{ color: '#4285F4' }}>g</span>
    <span style={{ color: '#34A853' }}>l</span>
    <span style={{ color: '#EA4335' }}>e</span>
  </span>
);

export const BrandLoopdesk = () => (
  <span className="inline-flex items-center gap-2 font-bold text-lg text-neutral-800 dark:text-neutral-200">
    <InfinityIcon size={22} strokeWidth={2.5} />
    Loopdesk
  </span>
);

export const BrandQuallo = () => (
  <span className="inline-flex items-center gap-2 font-bold text-lg text-neutral-800 dark:text-neutral-200">
    <span className="relative w-6 h-6 rounded-full border-2 border-neutral-800 dark:border-neutral-200 flex items-center justify-center">
      <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-orange-400" />
    </span>
    Quallo
  </span>
);

export const BrandHalo = () => (
  <span className="inline-flex flex-col leading-none">
    <span className="font-extrabold text-lg tracking-wide text-neutral-800 dark:text-neutral-200">HAL<span className="inline-block relative">O<span className="absolute -top-1 left-1/2 -translate-x-1/2 w-3 h-0.5 bg-neutral-800 dark:bg-neutral-200 rounded-full" /></span></span>
    <span className="text-[10px] tracking-[0.3em] text-neutral-500 mt-0.5">MARKETING</span>
  </span>
);

export const BrandLaguPay = () => (
  <span className="inline-flex items-center gap-2 font-bold text-lg">
    <span className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs" style={{ background: 'linear-gradient(135deg,#F0995C,#7C5CE6)' }}>Lp</span>
    <span className="text-neutral-800 dark:text-neutral-200">LaguPay</span>
  </span>
);

const TrustedBy = () => (
  <div>
    <p className="text-xs tracking-[0.25em] text-neutral-500 mb-5">TRUSTED BY</p>
    <div className="flex flex-wrap items-center gap-x-10 gap-y-4">
      <BrandGoogle />
      <BrandLoopdesk />
      <BrandQuallo />
      <BrandHalo />
      <BrandLaguPay />
    </div>
  </div>
);

export default TrustedBy;
