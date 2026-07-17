import React from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';

const ThankYou = () => {
  return (
    <main className="aura-bg min-h-[80vh] flex items-center">
      <section className="max-w-2xl mx-auto px-5 md:px-8 py-24 text-center">
        <div className="w-16 h-16 rounded-full mx-auto flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#7C5CE6,#F0995C)' }}>
          <Check size={28} className="text-white" />
        </div>
        <h1 className="mt-6 text-4xl md:text-6xl font-extrabold text-neutral-900 dark:text-white">Thank You!</h1>
        <p className="mt-4 text-neutral-600 dark:text-neutral-400 max-w-md mx-auto">Your message has been sent successfully. I&rsquo;ll get back to you as soon as possible.</p>
        <Link to="/" className="mt-8 gradient-btn inline-flex items-center gap-2 pl-6 pr-2 py-3 rounded-full text-sm font-semibold">
          Back to home
          <span className="w-8 h-8 rounded-full bg-white/25 flex items-center justify-center"><ArrowRight size={15} /></span>
        </Link>
      </section>
    </main>
  );
};

export default ThankYou;
