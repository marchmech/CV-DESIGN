import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { IDENTITY, EXPERIENCE, CERTS, HIGHLIGHTS } from '../mock/mock';

const About = () => {
  return (
    <main className="bg-white pt-32 md:pt-40">
      {/* Hero */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-6 pb-16">
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <div className="eyebrow">About — Studio profile</div>
            <h1 className="display text-[15vw] md:text-[9vw] mt-6 tracking-tight">
              Design. Data.<br /><span className="text-grad">Media.</span>
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-lg text-neutral-500 leading-relaxed">
              I&rsquo;m a Digital Strategy Professional building work at the intersection of <span className="text-neutral-900 font-medium">UX design, data analytics, marketing strategy</span> and visual storytelling.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-6 pb-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {HIGHLIGHTS.map((h, i) => (
            <div key={i} className="card p-6">
              <p className="display text-4xl md:text-5xl">{h.value === 'Google' ? <span className="text-grad-p text-3xl">{h.value}</span> : h.value}</p>
              <p className="mt-2 text-sm text-neutral-500">{h.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Approach */}
      <section className="py-16 border-y border-neutral-100 bg-neutral-50">
        <div className="max-w-[1280px] mx-auto px-5 md:px-6">
          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4"><div className="eyebrow">Approach</div></div>
            <div className="lg:col-span-8">
              <p className="section-title">
                Every good project starts as a <span className="text-grad-p">conversation</span> — between craft and code, image and data, story and system. My job is to hold both at once.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Portrait & Bio */}
      <section className="py-24 max-w-[1280px] mx-auto px-5 md:px-6">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <div className="relative rounded-[28px] overflow-hidden aspect-[4/5] border border-neutral-200 bg-neutral-50">
              <img src="https://images.pexels.com/photos/15665459/pexels-photo-15665459.jpeg?w=900" alt="Collins Victor" className="w-full h-full object-cover" />
              <div className="absolute bottom-4 left-4 glass rounded-full px-3 py-1.5 text-xs">
                <span className="font-medium">Collins Victor</span> — Lagos, NG
              </div>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="eyebrow">Bio</div>
            <h2 className="section-title mt-4">A short story about a <span className="text-grad-o">curious</span> operator.</h2>
            <div className="mt-6 space-y-4 text-neutral-600 text-lg leading-relaxed">
              <p>I started behind a camera in 2016 — lighting sets, running edits, and directing broadcast pieces for Silverbird Television and Music Africa TV. Along the way I fell in love with the invisible craft of research: understanding why an audience clicked here and abandoned there.</p>
              <p>Today, I split my time between UX/UI design (Google-certified), data analytics for business teams, marketing strategy for founder-led brands, and cinematic content production. What ties it all together is a bias toward <em>evidence</em> — shipping work that can be measured, defended and improved.</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="btn-primary">Work with me <ArrowUpRight size={15} /></Link>
              <a href="#" className="btn-ghost">Download CV</a>
            </div>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="py-16 max-w-[1280px] mx-auto px-5 md:px-6">
        <div className="flex items-end justify-between mb-10">
          <div>
            <div className="eyebrow">Experience</div>
            <h2 className="section-title mt-4">Where I&rsquo;ve worked.</h2>
          </div>
        </div>
        <div className="border-t border-neutral-200">
          {EXPERIENCE.map((e, i) => (
            <div key={i} className="grid md:grid-cols-12 gap-4 py-6 border-b border-neutral-200 group">
              <p className="md:col-span-3 text-sm text-neutral-500">{e.period}</p>
              <p className="md:col-span-5 text-xl md:text-2xl font-medium tracking-tight">{e.role}</p>
              <p className="md:col-span-3 text-neutral-500">{e.place}</p>
              <span className="md:col-span-1 flex md:justify-end"><ArrowUpRight size={18} className="text-neutral-400 group-hover:text-[#6C4CF1] transition" /></span>
            </div>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16 max-w-[1280px] mx-auto px-5 md:px-6">
        <div className="grid lg:grid-cols-2 gap-8">
          <div>
            <div className="eyebrow">Education &amp; certifications</div>
            <h2 className="section-title mt-4">Always <span className="text-grad-p">studying.</span></h2>
          </div>
          <ul className="space-y-3">
            {CERTS.map((c) => (
              <li key={c} className="card p-5 flex items-start gap-3">
                <Check size={18} className="text-[#6C4CF1] mt-0.5" />
                <span className="text-neutral-800">{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 max-w-[1280px] mx-auto px-5 md:px-6">
        <div className="card p-10 md:p-14 relative overflow-hidden flex flex-wrap items-center justify-between gap-6">
          <div className="glow-orange w-96 h-96 -top-20 -right-20" />
          <div className="relative">
            <div className="eyebrow">Available for 2025</div>
            <h3 className="section-title mt-3">Have a project in mind?</h3>
            <p className="text-neutral-500 mt-2">I reply to briefs within 48 hours.</p>
          </div>
          <Link to="/contact" className="relative btn-grad">Start a conversation <ArrowUpRight size={15} /></Link>
        </div>
      </section>
    </main>
  );
};

export default About;
