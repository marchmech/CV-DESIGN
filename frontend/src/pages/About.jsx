import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight, CheckCircle2 } from 'lucide-react';
import { IDENTITY, CAPABILITIES, EXPERIENCE, AWARDS } from '../mock/mock';

const About = () => {
  return (
    <main className="cream-bg relative pt-32 md:pt-40">
      {/* Intro */}
      <section className="max-w-[1400px] mx-auto px-5 md:px-8 pb-16">
        <div className="grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow">About — Studio profile</p>
            <h1 className="serif text-[14vw] md:text-[8vw] leading-[0.86] mt-4">
              A creative <span className="italic-serif text-[#C24B1B]">operator.</span>
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-lg text-neutral-700 leading-relaxed">
              Collins Victor is a Lagos-based multidisciplinary creative building work at the intersection of
              <span className="italic-serif"> film, design, data</span> and generative art. Nine years across broadcast, brand and independent studios.
            </p>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="max-w-[1400px] mx-auto px-5 md:px-8 py-16 border-y border-neutral-900/10">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <p className="eyebrow">Philosophy</p>
            <p className="mono text-xs text-neutral-500 mt-2">How the studio thinks.</p>
          </div>
          <div className="lg:col-span-8">
            <p className="serif text-3xl md:text-5xl leading-[1.1]">
              &ldquo;Every good project starts as a <span className="italic-serif text-[#C24B1B]">conversation</span> —
              between craft and code, image and data, story and system. The role of the studio is to hold both at once.&rdquo;
            </p>
            <p className="mono text-xs uppercase tracking-widest mt-8 text-neutral-500">— CV, working notes, 2024</p>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="max-w-[1400px] mx-auto px-5 md:px-8 py-16">
        <div className="mb-10">
          <p className="eyebrow">Capabilities</p>
          <h2 className="serif text-4xl md:text-6xl mt-3">What the studio makes.</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CAPABILITIES.map((g) => (
            <div key={g.group} className="p-6 border border-neutral-900/10 rounded-2xl bg-white/40 backdrop-blur">
              <p className="mono text-[10px] uppercase tracking-widest text-neutral-500">{g.group}</p>
              <ul className="mt-4 space-y-2">
                {g.items.map((it) => (
                  <li key={it} className="flex items-center gap-2 text-sm">
                    <CheckCircle2 size={14} className="text-[#C24B1B]" /> {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="max-w-[1400px] mx-auto px-5 md:px-8 py-16">
        <div className="mb-10">
          <p className="eyebrow">Experience</p>
          <h2 className="serif text-4xl md:text-6xl mt-3">A quick <span className="italic-serif text-[#C24B1B]">timeline.</span></h2>
        </div>
        <div className="border-t border-neutral-900/10">
          {EXPERIENCE.map((e, i) => (
            <div key={i} className="grid md:grid-cols-12 gap-6 py-6 border-b border-neutral-900/10 group">
              <p className="md:col-span-2 mono text-xs uppercase tracking-widest text-neutral-500 pt-1">{e.period}</p>
              <p className="md:col-span-6 serif text-2xl md:text-4xl">{e.role}</p>
              <p className="md:col-span-3 text-neutral-700">{e.place}</p>
              <span className="md:col-span-1 flex md:justify-end">
                <ArrowUpRight size={20} className="text-neutral-400 group-hover:text-[#C24B1B] transition" />
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Education & Awards */}
      <section className="max-w-[1400px] mx-auto px-5 md:px-8 py-16 grid lg:grid-cols-2 gap-10">
        <div>
          <p className="eyebrow">Education &amp; certifications</p>
          <h2 className="serif text-4xl md:text-5xl mt-3 mb-6">Always <span className="italic-serif text-[#C24B1B]">studying.</span></h2>
          <ul className="space-y-4">
            {AWARDS.map((a) => (
              <li key={a.name} className="flex items-start justify-between gap-4 border-b border-neutral-900/10 pb-4">
                <div>
                  <p className="serif text-xl md:text-2xl">{a.name}</p>
                  <p className="mono text-[10px] uppercase tracking-widest text-neutral-500 mt-1">{a.where}</p>
                </div>
                <ArrowUpRight size={16} className="text-neutral-400 mt-2" />
              </li>
            ))}
          </ul>
        </div>
        <div className="relative rounded-3xl overflow-hidden bg-[#0D0D0D] text-[#F3EEE4] p-8 md:p-12">
          <div className="aurora opacity-30" />
          <div className="relative">
            <p className="eyebrow !text-neutral-500">Now</p>
            <h3 className="serif text-3xl md:text-5xl mt-3">Currently open for cinema, design &amp; research projects.</h3>
            <p className="mt-6 text-neutral-400 max-w-md">Booking select engagements for 2025 — commercial, editorial and independent.</p>
            <ul className="mt-8 space-y-2 text-sm">
              {[
                'Cinematography &amp; direction',
                'AI short film production',
                'End-to-end UX / UI case studies',
                'Data reporting &amp; research retainers',
              ].map((s) => (
                <li key={s} className="flex items-center gap-3">
                  <span className="w-6 h-[1px] bg-[#E88A5A]" />
                  <span dangerouslySetInnerHTML={{ __html: s }} />
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/contact" className="inline-flex items-center gap-2 bg-[#E88A5A] text-[#0D0D0D] rounded-full px-6 py-3 hover:bg-[#F3EEE4] transition text-sm font-medium">Start a project <ArrowRight size={14} /></Link>
              <a href={`mailto:${IDENTITY.email}`} className="inline-flex items-center gap-2 border border-[#F3EEE4]/30 rounded-full px-6 py-3 text-sm">Email direct <ArrowUpRight size={14} /></a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
