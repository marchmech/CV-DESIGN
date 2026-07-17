import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight, Play, MoveDown } from 'lucide-react';
import HeroVisual from '../components/HeroVisual';
import Marquee from '../components/Marquee';
import { IDENTITY, DISCIPLINES, FEATURED_WORKS, CINEMA_REEL, AI_ART, PHOTO_SERIES, CLIENTS, STATS, JOURNAL } from '../mock/mock';

const SectionHead = ({ eyebrow, title, italic, right }) => (
  <div className="flex items-end justify-between flex-wrap gap-6 mb-10">
    <div>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="serif text-4xl md:text-6xl lg:text-7xl leading-[0.95] mt-3">
        {title} {italic && <span className="italic-serif text-[#C24B1B]">{italic}</span>}
      </h2>
    </div>
    {right}
  </div>
);

const Home = () => {
  return (
    <main className="cream-bg relative">
      {/* HERO */}
      <section className="relative pt-40 md:pt-48 pb-10 max-w-[1400px] mx-auto px-5 md:px-8">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-8">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <p className="mono text-[10px] uppercase tracking-[0.3em] text-neutral-600">{IDENTITY.status}</p>
            </div>
            <h1 className="serif text-[15vw] md:text-[9vw] lg:text-[8.4vw] leading-[0.86] tracking-tight">
              Collins<br />
              <span className="italic-serif text-[#C24B1B]">Victor.</span>
            </h1>
            <p className="mt-8 max-w-xl text-lg md:text-xl leading-relaxed text-neutral-700">
              Multidisciplinary creative directing cinema, design, data and generative art. Building work that moves people—and moves the numbers.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link to="/work" className="btn-ink">
                View selected work <ArrowUpRight size={16} />
              </Link>
              <button className="btn-ghost">
                <Play size={14} /> Play showreel — 2:36
              </button>
            </div>

            <div className="mt-16 grid grid-cols-3 gap-6 max-w-lg">
              <div>
                <p className="serif text-4xl">9<span className="italic-serif text-[#C24B1B]">+</span></p>
                <p className="mono text-[10px] uppercase tracking-widest text-neutral-500 mt-1">Years across cinema, design &amp; data</p>
              </div>
              <div>
                <p className="serif text-4xl">80<span className="italic-serif text-[#C24B1B]">+</span></p>
                <p className="mono text-[10px] uppercase tracking-widest text-neutral-500 mt-1">Projects shipped worldwide</p>
              </div>
              <div>
                <p className="serif text-4xl">6<span className="italic-serif text-[#C24B1B]">.</span></p>
                <p className="mono text-[10px] uppercase tracking-widest text-neutral-500 mt-1">Disciplines. One operator.</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeroVisual />
          </div>
        </div>

        <div className="absolute left-5 md:left-8 bottom-6 flex items-center gap-3 mono text-[10px] uppercase tracking-widest text-neutral-500">
          <MoveDown size={14} className="animate-bounce" /> Scroll to enter the studio
        </div>
      </section>

      {/* MARQUEE */}
      <Marquee />

      {/* INTRO */}
      <section className="section max-w-[1400px] mx-auto px-5 md:px-8">
        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4">
            <p className="eyebrow">Index — 001</p>
            <p className="mono text-xs mt-2 text-neutral-500">A short introduction.</p>
          </div>
          <div className="lg:col-span-8">
            <p className="serif text-3xl md:text-5xl lg:text-6xl leading-[1.1]">
              One creative mind combining <span className="italic-serif text-[#C24B1B]">art, technology,</span>
              storytelling and data — designed for the studios, brands and stories
              that need <span className="italic-serif text-[#C24B1B]">every tool in the room.</span>
            </p>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 items-center">
              <Link to="/about" className="btn-ink !py-3 !px-5">About the studio <ArrowUpRight size={16} /></Link>
              <a href={`mailto:${IDENTITY.email}`} className="mono text-xs uppercase tracking-widest link-underline">Request full profile</a>
            </div>
          </div>
        </div>
      </section>

      {/* DISCIPLINES */}
      <section className="section max-w-[1400px] mx-auto px-5 md:px-8">
        <SectionHead
          eyebrow="Capabilities — 002"
          title="Six practices,"
          italic="one lens."
          right={<Link to="/about" className="mono text-xs uppercase tracking-widest link-underline">See full method</Link>}
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 border-t border-neutral-900/10">
          {DISCIPLINES.map((d, i) => (
            <div key={d.no} className={`p-8 border-b border-neutral-900/10 ${i%3!==2 ? 'lg:border-r' : ''} ${i%2!==1 ? 'md:border-r lg:border-r' : ''} border-neutral-900/10 group cursor-pointer relative overflow-hidden`}>
              <div className="absolute inset-0 bg-[#0D0D0D] translate-y-full group-hover:translate-y-0 transition-transform duration-700" />
              <div className="relative group-hover:text-[#F3EEE4] transition-colors duration-500">
                <div className="flex items-start justify-between">
                  <p className="mono text-xs text-neutral-500 group-hover:text-neutral-400">{d.no}</p>
                  <ArrowUpRight size={16} className="text-neutral-500 group-hover:text-[#E88A5A] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                </div>
                <h3 className="serif text-3xl md:text-4xl mt-8">{d.title}</h3>
                <p className="mt-3 text-sm text-neutral-600 group-hover:text-neutral-300 leading-relaxed max-w-xs">{d.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED WORKS */}
      <section className="section max-w-[1400px] mx-auto px-5 md:px-8">
        <SectionHead
          eyebrow="Selected Work — 003"
          title="Recent"
          italic="transmissions."
          right={<Link to="/work" className="btn-ghost !py-2 !px-4 text-xs">Full archive <ArrowRight size={14} /></Link>}
        />
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4 md:gap-6">
          {FEATURED_WORKS.map((w, i) => (
            <Link
              to={`/work#${w.slug}`}
              key={w.id}
              className={`group relative block overflow-hidden bg-neutral-200 aspect-[4/3] ${
                w.span === 'lg' ? 'md:col-span-4' : 'md:col-span-2'
              } ${i === 5 ? 'md:col-span-6 aspect-[16/8]' : ''}`}
            >
              <img src={w.image} alt={w.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-90" />
              <div className="absolute top-4 left-4 right-4 flex items-start justify-between text-[#F3EEE4]">
                <div className="flex items-center gap-3">
                  <span className="mono text-[10px] uppercase tracking-widest">{w.category}</span>
                </div>
                <span className="mono text-[10px] uppercase tracking-widest">{w.year}</span>
              </div>
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-[#F3EEE4]">
                <div>
                  <h3 className="serif text-2xl md:text-4xl leading-tight">{w.title}</h3>
                  <p className="text-xs md:text-sm mt-1 text-neutral-200/80">{w.subtitle}</p>
                </div>
                <span className="w-10 h-10 rounded-full bg-[#F3EEE4] text-[#0D0D0D] flex items-center justify-center transition-transform group-hover:rotate-45">
                  <ArrowUpRight size={16} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CINEMA REEL - DARK */}
      <section className="section bg-[#0D0D0D] text-[#F3EEE4] relative">
        <div className="max-w-[1400px] mx-auto px-5 md:px-8">
          <div className="flex items-end justify-between flex-wrap gap-6 mb-14">
            <div>
              <p className="eyebrow !text-neutral-500">Cinema — 004</p>
              <h2 className="serif text-5xl md:text-7xl mt-3 leading-[0.95]">The moving <span className="italic-serif text-[#E88A5A]">image.</span></h2>
              <p className="mt-5 max-w-md text-neutral-400">Nine years shooting broadcast, brand and cinematic short-form — from Silverbird television deadlines to independent film sets.</p>
            </div>
            <button className="btn-ghost !border-[#F3EEE4]/30 !text-[#F3EEE4] hover:!bg-[#F3EEE4] hover:!text-[#0D0D0D]"><Play size={14} /> Watch reel</button>
          </div>
          <div className="grid md:grid-cols-3 gap-4 md:gap-6">
            {CINEMA_REEL.map((f, i) => (
              <div key={i} className="group relative overflow-hidden aspect-[4/5] bg-neutral-800">
                <img src={f.frame} alt={f.title} className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="w-14 h-14 rounded-full bg-[#F3EEE4] text-[#0D0D0D] flex items-center justify-center"><Play size={16} /></span>
                </div>
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                  <div>
                    <p className="mono text-[10px] uppercase tracking-widest text-neutral-400">{f.role} — {f.year}</p>
                    <p className="serif text-2xl mt-1">{f.title}</p>
                  </div>
                  <span className="mono text-[10px] text-neutral-400">0{i+1}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLIENTS MARQUEE */}
      <Marquee items={CLIENTS} />

      {/* AI ART */}
      <section className="section max-w-[1400px] mx-auto px-5 md:px-8">
        <SectionHead
          eyebrow="Generative — 005"
          title="AI films"
          italic="& visual studies."
          right={<span className="mono text-xs text-neutral-500">2024 — 2025 — ongoing</span>}
        />
        <div className="grid md:grid-cols-3 gap-4 md:gap-6">
          {AI_ART.map((a, i) => (
            <div key={i} className="tilt-card group relative overflow-hidden aspect-[3/4]">
              <img src={a.image} alt={a.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-70" />
              <div className="absolute bottom-5 left-5 right-5 text-[#F3EEE4] flex items-end justify-between">
                <div>
                  <p className="mono text-[10px] uppercase tracking-widest text-neutral-300">Study 0{i+1}</p>
                  <p className="serif italic-serif text-3xl mt-1">{a.title}</p>
                </div>
                <ArrowUpRight size={18} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SPLIT: DATA / UX  */}
      <section className="section max-w-[1400px] mx-auto px-5 md:px-8 grid lg:grid-cols-2 gap-8">
        <div className="relative overflow-hidden bg-[#0D0D0D] text-[#F3EEE4] rounded-2xl p-8 md:p-12 group">
          <p className="eyebrow !text-neutral-500">Case — 006</p>
          <h3 className="serif text-4xl md:text-5xl mt-4 leading-tight">LaguPay. <span className="italic-serif text-[#E88A5A]">Move money. Level up.</span></h3>
          <p className="mt-4 text-neutral-400 max-w-md">A mobile bank redesigned around trust, colour psychology and speed. From onboarding to daily use.</p>
          <div className="mt-8 grid grid-cols-3 gap-4">
            <div><p className="serif text-3xl text-[#E88A5A]">+42%</p><p className="mono text-[10px] uppercase text-neutral-500">Onboarding lift</p></div>
            <div><p className="serif text-3xl text-[#E88A5A]">-38%</p><p className="mono text-[10px] uppercase text-neutral-500">Support tickets</p></div>
            <div><p className="serif text-3xl text-[#E88A5A]">4.8</p><p className="mono text-[10px] uppercase text-neutral-500">Store rating</p></div>
          </div>
          <div className="mt-8 inline-flex items-center gap-2 text-sm">Read the case <ArrowUpRight size={14} /></div>
          <div className="absolute -bottom-16 -right-10 w-64 h-64 rounded-full" style={{ background: 'radial-gradient(circle, #E88A5A 0%, transparent 70%)', opacity: 0.4 }} />
        </div>
        <div className="relative overflow-hidden bg-white rounded-2xl p-8 md:p-12 border border-neutral-900/10">
          <p className="eyebrow">Case — 007</p>
          <h3 className="serif text-4xl md:text-5xl mt-4 leading-tight">Goldbridge. <span className="italic-serif text-[#C24B1B]">Signal, not noise.</span></h3>
          <p className="mt-4 text-neutral-600 max-w-md">Weekly research and reporting for a business services firm — turning spreadsheets into decisions leadership can act on.</p>
          <div className="mt-8 space-y-3">
            {['Weekly research briefs', 'Excel &amp; SQL reporting', 'Insight documentation', 'Board-ready summaries'].map((it) => (
              <div key={it} className="flex items-center gap-3 text-sm">
                <span className="w-6 h-[1px] bg-neutral-900" />
                <span dangerouslySetInnerHTML={{ __html: it }} />
              </div>
            ))}
          </div>
          <div className="mt-8 inline-flex items-center gap-2 text-sm">Read the case <ArrowUpRight size={14} /></div>
        </div>
      </section>

      {/* PHOTOGRAPHY */}
      <section className="section max-w-[1400px] mx-auto px-5 md:px-8">
        <SectionHead
          eyebrow="Frames — 008"
          title="Photography"
          italic="& retouching."
        />
        <div className="grid md:grid-cols-3 gap-4 md:gap-6">
          {PHOTO_SERIES.map((p, i) => (
            <div key={i} className="group relative overflow-hidden aspect-[3/4] bg-neutral-200">
              <img src={p.image} alt={p.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
              <div className="absolute top-4 left-4">
                <span className="mono text-[10px] uppercase tracking-widest bg-[#F3EEE4] text-[#0D0D0D] px-2 py-1">{p.tag}</span>
              </div>
              <div className="absolute bottom-4 left-4 text-[#F3EEE4]">
                <p className="serif italic-serif text-2xl">{p.title}</p>
                <p className="mono text-[10px] uppercase tracking-widest text-neutral-300 mt-1">Series 0{i+1} — 2024</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* JOURNAL PREVIEW */}
      <section className="section max-w-[1400px] mx-auto px-5 md:px-8">
        <SectionHead
          eyebrow="Journal — 009"
          title="Notes from"
          italic="the studio."
          right={<Link to="/journal" className="mono text-xs uppercase tracking-widest link-underline">All notes</Link>}
        />
        <div className="grid md:grid-cols-3 gap-4 md:gap-6">
          {JOURNAL.map((j) => (
            <Link to="/journal" key={j.slug} className="group block">
              <div className="aspect-[4/3] overflow-hidden bg-neutral-200">
                <img src={j.image} alt={j.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
              </div>
              <div className="mt-4 flex items-center gap-3 mono text-[10px] uppercase tracking-widest text-neutral-500">
                <span>{j.date}</span><span>•</span><span>{j.read}</span>
              </div>
              <h3 className="serif text-2xl md:text-3xl mt-2 leading-tight">{j.title}</h3>
              <p className="mt-2 text-sm text-neutral-600">{j.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA STRIP */}
      <section className="max-w-[1400px] mx-auto px-5 md:px-8 pb-24">
        <div className="relative overflow-hidden rounded-3xl p-8 md:p-16" style={{ background: 'linear-gradient(135deg, #F3EEE4 0%, #EAE4D6 100%)', border: '1px solid rgba(13,13,13,0.08)' }}>
          <div className="aurora opacity-70" />
          <div className="relative">
            <p className="eyebrow">Currently — 010</p>
            <h2 className="serif text-5xl md:text-7xl leading-[0.95] mt-4 max-w-3xl">
              Have a story worth <span className="italic-serif text-[#C24B1B]">telling well?</span>
            </h2>
            <p className="mt-6 max-w-lg text-neutral-700">I&rsquo;m booking select projects for 2025 — films, launches, campaigns, product design and long-form research.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/contact" className="btn-ink">Start a project <ArrowUpRight size={16} /></Link>
              <a href={`mailto:${IDENTITY.email}`} className="btn-ghost">Email direct <ArrowRight size={16} /></a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
