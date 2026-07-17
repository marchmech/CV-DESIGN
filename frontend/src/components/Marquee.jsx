import React from 'react';
import { MARQUEE_TAGS } from '../mock/mock';

const Marquee = ({ items = MARQUEE_TAGS, dark = false }) => {
  const track = [...items, ...items];
  return (
    <div className={`marquee py-6 border-y ${dark ? 'border-[#F3EEE4]/10 bg-[#0D0D0D] text-[#F3EEE4]' : 'border-neutral-900/10'}`}>
      <div className="marquee-track whitespace-nowrap">
        {track.map((t, i) => (
          <span key={i} className="flex items-center gap-12 serif italic-serif text-4xl md:text-6xl leading-none">
            {t}
            <span className="w-2 h-2 rounded-full bg-current opacity-40" />
          </span>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
