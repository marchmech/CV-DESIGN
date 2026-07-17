import React from 'react';
import { HERO_IMAGE } from '../mock/mock';

// Abstract hero visual: layered morphing blobs + image mask + particles
const HeroVisual = () => {
  return (
    <div className="relative w-full h-[520px] md:h-[640px] flex items-center justify-center">
      {/* Aurora background */}
      <div className="aurora" />

      {/* Circle text */}
      <div className="absolute -top-6 -right-6 md:top-4 md:right-8 w-28 h-28 md:w-36 md:h-36 rotate-slow">
        <svg viewBox="0 0 200 200" className="w-full h-full text-neutral-800">
          <defs>
            <path id="circPath" d="M 100,100 m -75,0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0" />
          </defs>
          <text fontSize="11" letterSpacing="6" className="mono" fill="currentColor">
            <textPath href="#circPath">CINEMA • DESIGN • DATA • AI • PHOTO • </textPath>
          </text>
          <circle cx="100" cy="100" r="5" fill="currentColor" />
        </svg>
      </div>

      {/* Morphing image */}
      <div className="relative morph overflow-hidden w-[320px] h-[420px] md:w-[440px] md:h-[560px] shadow-2xl">
        <img
          src={HERO_IMAGE}
          alt="Abstract creative form"
          className="w-full h-full object-cover"
          style={{ filter: 'saturate(1.05) contrast(1.05)' }}
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(243,238,228,0) 40%, rgba(243,238,228,0.3) 100%)' }} />
      </div>

      {/* Floating labels */}
      <div className="absolute left-4 md:left-8 top-1/3 hidden md:block">
        <div className="flex items-center gap-3 bg-[#F3EEE4]/70 backdrop-blur border border-neutral-900/10 rounded-full px-4 py-2">
          <span className="w-2 h-2 rounded-full bg-[#C24B1B]" />
          <span className="mono text-[10px] uppercase tracking-widest">Live grade 24.3 — warm</span>
        </div>
      </div>
      <div className="absolute right-6 md:right-14 bottom-16 hidden md:block">
        <div className="bg-[#0D0D0D] text-[#F3EEE4] rounded-2xl px-4 py-3">
          <p className="mono text-[10px] uppercase tracking-widest text-neutral-500">Reel — 2025</p>
          <p className="serif text-xl italic-serif">Now streaming</p>
        </div>
      </div>

      {/* Corner ticks */}
      <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-neutral-900/40" />
      <div className="absolute top-4 right-4 w-4 h-4 border-t border-r border-neutral-900/40" />
      <div className="absolute bottom-4 left-4 w-4 h-4 border-b border-l border-neutral-900/40" />
      <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-neutral-900/40" />
    </div>
  );
};

export default HeroVisual;
