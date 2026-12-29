import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight, ChartBar, Layout, Megaphone, Camera, Award, Check, Star } from 'lucide-react';
import ProjectDeck from '../components/ProjectDeck';
import { IDENTITY, CREDIBILITY, HIGHLIGHTS, FEATURED_WORK, LAGUPAY_SCREENS, LAGUPAY_STATS, LAGUPAY_STORY, SERVICES, TOOLS, PROCESS, JOURNAL } from '../mock/mock';

const ServiceIcon = ({ name }) => {
  const map = { chart: ChartBar, layout: Layout, megaphone: Megaphone, camera: Camera };
  const Ic = map[name] || Layout;
  return <Ic size={22} />;
};

// Reusable phone frame for real screenshots
const PhoneFrame = ({ src, className = '', style = {}, dark = true }) => (
  <div
    className={`relative rounded-[30px] ${dark ? 'bg-neutral-900' : 'bg-neutral-100 border border-neutral-200'} p-1.5 shadow-[0_30px_60px_-30px_rgba(10,10,10,0.4)] ${className}`}
    style={style}
  >
    <div className="absolute -top-px left-1/2 -translate-x-1/2 w-20 h-5 bg-neutral-900 rounded-b-xl z-10" />
    <div className="rounded-[24px] overflow-hidden bg-black">
      <img src={src} alt="Screen" className="w-full h-auto object-cover block" draggable={false} loading="lazy" />
    </div>
  </div>
);

// Phone triptych — used for real project mockups
const PhoneTrio = ({ images, tint }) => (
  <div className="relative h-[320px] md:h-[380px]">
    <div className="absolute top-0 right-4 w-[130px] md:w-[150px] float-slow" style={{ transform: 'rotate(8deg)' }}>
      <PhoneFrame src={images[0]} />
    </div>
    <div className="absolute top-8 left-4 w-[140px] md:w-[160px] float" style={{ transform: 'rotate(-6deg)' }}>
      <PhoneFrame src={images[1]} />
    </div>
    <div className="absolute bottom-0 right-12 w-[150px] md:w-[170px] float-delay z-10" style={{ transform: 'rotate(-2deg)' }}>
      <PhoneFrame src={images[2]} />
    </div>
    <div className="absolute inset-0 pointer-events-none rounded-[28px]" style={{ background: tint || 'transparent' }} />
  </div>
);

const FeaturedCard = ({ w }) => {
  // LaguPay (uses LAGUPAY_SCREENS object)
  if (w.variant === 'phones') {
    return (
      <div className="card p-8 md:p-10 lg:col-span-6 relative overflow-hidden card-hover">
        <div className="glow-purple w-64 h-64 -top-10 -right-10" />
        <div className="glow-orange w-48 h-48 -bottom-10 -left-10" />
        <div className="relative grid md:grid-cols-2 lg:grid-cols-1 gap-6 items-end">
          <div>
            <span className="chip">{w.category}</span>
            <h3 className="section-title mt-5">{w.title}<span className="text-grad-o">.</span></h3>
            <p className="text-neutral-500 mt-1">{w.subtitle}</p>
            <p className="mt-6 text-sm text-neutral-600 leading-relaxed max-w-sm">{w.problem}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {['Product Design','User Research','Design System','Motion'].map(t => <span key={t} className="chip !bg-white">{t}</span>)}
            </div>
            <div className="mt-8"><Link to={`/work/${w.id}`} className="btn-primary">View case study <ArrowUpRight size={15} /></Link></div>
          </div>
          <PhoneTrio images={[LAGUPAY_SCREENS.dashboard, LAGUPAY_SCREENS.password, LAGUPAY_SCREENS.cards]} />
        </div>
      </div>
    );
  }

  // Loopdesk — dark backdrop with real phones
  if (w.variant === 'phones-dark') {
    return (
      <div className="card p-8 md:p-10 lg:col-span-6 card-hover overflow-hidden relative" style={{ background: 'linear-gradient(135deg, #0F0B1E 0%, #1A1233 100%)', color: '#fff' }}>
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full" style={{ background: 'radial-gradient(circle, rgba(108,76,241,0.45), transparent 70%)' }} />
        <div className="relative grid md:grid-cols-2 lg:grid-cols-1 gap-6 items-end">
          <div>
            <span className="chip !bg-white/10 !text-neutral-200 !border-white/10">{w.category}</span>
            <h3 className="section-title mt-5">{w.title}</h3>
            <p className="text-neutral-400 mt-1">{w.subtitle}</p>
            <p className="mt-6 text-sm text-neutral-300 leading-relaxed max-w-sm">{w.solution}</p>
            <div className="mt-6 grid grid-cols-3 gap-3">
              <div><p className="display text-2xl text-grad-p">$1.52M</p><p className="text-[10px] text-neutral-500 mt-1 uppercase tracking-widest">ARR pipeline</p></div>
              <div><p className="display text-2xl text-grad-p">31%</p><p className="text-[10px] text-neutral-500 mt-1 uppercase tracking-widest">Churn cut</p></div>
              <div><p className="display text-2xl text-grad-p">6→1</p><p className="text-[10px] text-neutral-500 mt-1 uppercase tracking-widest">Tools unified</p></div>
            </div>
            <div className="mt-8"><Link to={`/work/${w.id}`} className="btn-grad">Read case <ArrowUpRight size={15} /></Link></div>
          </div>
          <Link className="board-preview" to={`/work/${w.id}`} aria-label={`Open ${w.title}`}>
            {w.images.map((image, i) => <img key={image} src={image} alt={i === 0 ? w.title : ''} loading="lazy" />)}
          </Link>
        </div>
      </div>
    );
  }

  // Halo — warm gradient with real phones
  if (w.variant === 'phones-warm') {
    return (
      <div className="card p-8 md:p-10 lg:col-span-6 card-hover overflow-hidden relative" style={{ background: 'linear-gradient(135deg,#FEF6E6 0%, #FDE1C0 100%)' }}>
        <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full" style={{ background: 'radial-gradient(circle, rgba(247,161,59,0.4), transparent 70%)' }} />
        <div className="relative grid md:grid-cols-2 lg:grid-cols-1 gap-6 items-end">
          <div>
            <span className="chip !bg-white/80">{w.category}</span>
            <h3 className="section-title mt-5">{w.title}</h3>
            <p className="text-neutral-700 mt-1">{w.subtitle}</p>
            <p className="mt-6 text-sm text-neutral-700 leading-relaxed max-w-sm">{w.solution}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {['Content strategy','Editorial','Paid + Organic','Community'].map(t => <span key={t} className="chip !bg-white/80">{t}</span>)}
            </div>
            <div className="mt-8"><Link to={`/work/${w.id}`} className="btn-primary">Read case <ArrowUpRight size={15} /></Link></div>
          </div>
          <Link className="board-preview" to={`/work/${w.id}`} aria-label={`Open ${w.title}`}>
            {w.images.map((image, i) => <img key={image} src={image} alt={i === 0 ? w.title : ''} loading="lazy" />)}
          </Link>
        </div>
      </div>
    );
  }

  // Quallo — mono/inclusive banking
  if (w.variant === 'phones-mono') {
    return (
      <div className="card p-8 md:p-10 lg:col-span-6 card-hover overflow-hidden relative" style={{ background: '#0A0A0A', color: '#fff' }}>
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full" style={{ background: 'radial-gradient(circle, rgba(247,161,59,0.28), transparent 70%)' }} />
        <div className="relative grid md:grid-cols-2 lg:grid-cols-1 gap-6 items-end">
          <div>
            <span className="chip !bg-white/10 !text-neutral-200 !border-white/10">{w.category}</span>
            <h3 className="section-title mt-5">{w.title}<span className="text-grad-o">.</span></h3>
            <p className="text-neutral-400 mt-1">{w.subtitle}</p>
            <p className="mt-6 text-sm text-neutral-300 leading-relaxed max-w-sm">{w.solution}</p>
            <div className="mt-6 grid grid-cols-3 gap-3">
              <div><p className="display text-2xl">7</p><p className="text-[10px] text-neutral-500 mt-1 uppercase tracking-widest">Documents</p></div>
              <div><p className="display text-2xl">5</p><p className="text-[10px] text-neutral-500 mt-1 uppercase tracking-widest">Personas</p></div>
              <div><p className="display text-2xl">8</p><p className="text-[10px] text-neutral-500 mt-1 uppercase tracking-widest">Core flows</p></div>
            </div>
            <div className="mt-8"><Link to={`/work/${w.id}`} className="btn-grad">Read research <ArrowUpRight size={15} /></Link></div>
          </div>
          <Link className="board-preview" to={`/work/${w.id}`} aria-label={`Open ${w.title}`}>
            {w.images.map((image, i) => <img key={image} src={image} alt={i === 0 ? w.title : ''} loading="lazy" />)}
          </Link>
        </div>
      </div>
    );
  }

  // ShukRentals — artifact preview
  if (w.variant === 'artifact') {
    return (
      <div className="card p-8 md:p-10 lg:col-span-6 card-hover overflow-hidden relative">
        <div className="glow-purple w-72 h-72 -top-16 -right-16" />
        <div className="relative">
          <span className="chip">{w.category}</span>
          <h3 className="section-title mt-5">{w.title}<span className="text-grad-p">.</span></h3>
          <p className="text-neutral-500 mt-1">{w.subtitle}</p>
          <p className="mt-6 text-sm text-neutral-600 leading-relaxed max-w-lg">{w.solution}</p>
          <div className="mt-8 grid grid-cols-3 gap-3">
            {w.images.slice(0, 3).map((src, i) => (
              <div key={i} className="rounded-2xl overflow-hidden border border-neutral-200 shadow-md aspect-[3/4] bg-neutral-50">
                <img src={src} alt={`${w.title} artifact`} className="w-full h-full object-cover" loading="lazy" />
              </div>
            ))}
          </div>
          <div className="mt-6 flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div><p className="display text-3xl text-grad-p">4</p><p className="text-[10px] text-neutral-500 mt-1 uppercase tracking-widest">Documents</p></div>
              <div><p className="display text-3xl text-grad-o">1</p><p className="text-[10px] text-neutral-500 mt-1 uppercase tracking-widest">Design system</p></div>
            </div>
            <Link to={`/work/${w.id}`} className="btn-primary">Read case <ArrowUpRight size={15} /></Link>
          </div>
        </div>
      </div>
    );
  }

  // BodyGoal — artifact warm
  if (w.variant === 'artifact-warm') {
    return (
      <div className="card p-8 md:p-10 lg:col-span-6 card-hover overflow-hidden relative" style={{ background: 'linear-gradient(135deg,#FEF6E6 0%, #FFFFFF 100%)' }}>
        <div className="glow-orange w-72 h-72 -bottom-16 -left-16" />
        <div className="relative">
          <span className="chip !bg-white/80">{w.category}</span>
          <h3 className="section-title mt-5">{w.title}<span className="text-grad-o">.</span></h3>
          <p className="text-neutral-700 mt-1">{w.subtitle}</p>
          <p className="mt-6 text-sm text-neutral-700 leading-relaxed max-w-lg">{w.solution}</p>
          <div className="mt-8 grid grid-cols-3 gap-3">
            {w.images.slice(0, 3).map((src, i) => (
              <div key={i} className="rounded-2xl overflow-hidden border border-neutral-200 shadow-md aspect-[3/4] bg-neutral-50">
                <img src={src} alt={`${w.title} artifact`} className="w-full h-full object-cover" loading="lazy" />
              </div>
            ))}
          </div>
          <div className="mt-6 flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div><p className="display text-3xl text-grad-o">3</p><p className="text-[10px] text-neutral-600 mt-1 uppercase tracking-widest">Documents</p></div>
              <div><p className="display text-3xl text-grad-p">4</p><p className="text-[10px] text-neutral-600 mt-1 uppercase tracking-widest">Pillars</p></div>
            </div>
            <Link to={`/work/${w.id}`} className="btn-primary">Read case <ArrowUpRight size={15} /></Link>
          </div>
        </div>
      </div>
    );
  }

  // editorial — photography (full width)
  return (
    <div className="card lg:col-span-12 card-hover overflow-hidden grid md:grid-cols-3">
      <div className="p-8 md:p-10 md:col-span-1">
        <span className="chip">{w.category}</span>
        <h3 className="section-title mt-5">{w.title}</h3>
        <p className="text-neutral-500 mt-1">{w.subtitle}</p>
        <p className="mt-6 text-sm text-neutral-600 max-w-xs">{w.result}</p>
        <div className="mt-6"><Link to={`/work/${w.id}`} className="btn-ghost !py-2 !px-4 text-sm">Explore series <ArrowRight size={14} /></Link></div>
      </div>
      <div className="md:col-span-2 grid grid-cols-3 gap-1">
        {[
          'https://images.unsplash.com/photo-1571513722275-4b41940f54b8?w=800&q=80',
          'https://images.unsplash.com/photo-1601597565151-70c4020dc0e1?w=800&q=80',
          'https://images.unsplash.com/photo-1515634928627-2a4e0dae3ddf?w=800&q=80',
        ].map((src, i) => (
          <div key={i} className="aspect-[3/4] overflow-hidden">
            <img src={src} alt="editorial" className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105" />
          </div>
        ))}
      </div>
    </div>
  );
};

const Home = () => {
  return (
    <main className="cv-home bg-white">
      {/* HERO */}
      <section className="cv-intro">
        <div className="cv-intro-grid">
          <div className="cv-copy fade-up">
            <div className="cv-role">{IDENTITY.role}</div>
            <h1>Creating <span>digital</span> <span>experiences</span> through design, <em>data</em> &amp; storytelling.</h1>
            <p className="mt-6 text-lg text-neutral-500 max-w-lg leading-relaxed">{IDENTITY.sub}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/work" className="btn-primary">View work <ArrowUpRight size={15} /></Link>
              <a href={`mailto:${IDENTITY.email}?subject=Let%27s%20work%20together&body=Hi%20Collins%2C%0A%0AI%27d%20love%20to%20chat%20about%20a%20project.%0A%0A`} className="btn-ghost">Contact me <ArrowRight size={15} /></a>
            </div>
            <div className="mt-10 flex items-center gap-6 text-xs text-neutral-500">
              <div className="flex items-center gap-1">{[...Array(5)].map((_,i)=>(<Star key={i} size={12} className="fill-[#F7A13B] text-[#F7A13B]"/>))}<span className="ml-2 font-medium text-neutral-700">5.0</span></div>
              <span>•</span>
              <span>Trusted by 15+ teams &amp; studios</span>
            </div>
          </div>
          <ProjectDeck />
        </div>
      </section>

      {/* TRUSTED BY */}
      <section className="py-10 border-y border-neutral-100">
        <div className="max-w-[1280px] mx-auto px-5 md:px-6">
          <div className="flex flex-wrap items-center justify-between gap-8">
            <p className="text-xs uppercase tracking-[0.22em] text-neutral-400">Trusted by teams &amp; studios</p>
            <div className="flex flex-wrap items-center gap-x-10 gap-y-4 text-neutral-500">
              {CREDIBILITY.map((c) => (
                <span key={c.label} className="font-semibold text-lg tracking-tight hover:text-neutral-900 transition">{c.label}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="py-16 max-w-[1280px] mx-auto px-5 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4">
          {HIGHLIGHTS.map((h, i) => (
            <div key={i} className="card p-6">
              <p className="display text-5xl md:text-6xl">
                {h.value === 'Google' ? <span className="text-grad-p text-3xl md:text-4xl">{h.value}</span> : h.value}
              </p>
              <p className="mt-2 text-sm text-neutral-500 max-w-[180px]">{h.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED WORK */}
      <section className="py-24 max-w-[1280px] mx-auto px-5 md:px-6">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-12">
          <div>
            <div className="eyebrow">Featured Work</div>
            <h2 className="section-title-lg mt-4">Selected <span className="text-grad">projects.</span></h2>
          </div>
          <Link to="/work" className="btn-ghost !py-2 !px-4 text-sm">View archive <ArrowRight size={14} /></Link>
        </div>
        <div className="cv-projects grid lg:grid-cols-12 gap-6">
          {FEATURED_WORK.map((w, i) => (<FeaturedCard key={w.id} w={w} index={i} />))}
        </div>
      </section>

      {/* LAGUPAY CASE STUDY */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="glow-purple w-[500px] h-[500px] top-0 left-0" />
          <div className="glow-orange w-[500px] h-[500px] bottom-0 right-0" />
        </div>
        <div className="relative max-w-[1280px] mx-auto px-5 md:px-6">
          <div className="eyebrow">Case Study — LaguPay</div>
          <div className="grid lg:grid-cols-12 gap-10 mt-6 items-center">
            <div className="lg:col-span-7">
              <h2 className="display text-[9vw] md:text-[6vw] leading-[0.95]">
                Move money.<br />
                <span className="text-grad-o">Level up.</span>
              </h2>
              <p className="mt-6 text-lg text-neutral-500 max-w-lg leading-relaxed">A mobile bank redesigned around trust, colour psychology and speed — rebuilt from onboarding to daily use.</p>

              <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
                {LAGUPAY_STATS.map((s) => (
                  <div key={s.label} className="card p-5">
                    <p className="display text-3xl text-grad-o">{s.value}</p>
                    <p className="text-xs text-neutral-500 mt-1">{s.label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-10 space-y-3">
                {LAGUPAY_STORY.map((s, i) => (
                  <div key={s.step} className="flex items-start gap-4 py-3 border-b border-neutral-100">
                    <span className="mt-1 text-xs text-neutral-400 mono font-mono">0{i+1}</span>
                    <div>
                      <p className="font-semibold">{s.step}</p>
                      <p className="text-sm text-neutral-500">{s.body}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10"><Link to="/work/lagupay" className="btn-primary">Read full case study <ArrowUpRight size={15} /></Link></div>
            </div>

            <div className="lg:col-span-5 relative h-[600px]">
              <div className="absolute top-0 right-6 w-[220px] float-slow" style={{transform:'rotate(6deg)'}}>
                <div className="rounded-[32px] bg-neutral-900 p-1.5 shadow-2xl">
                  <img src={LAGUPAY_SCREENS.splash} alt="" className="rounded-[26px]" />
                </div>
              </div>
              <div className="absolute top-24 left-4 w-[240px] float" style={{transform:'rotate(-6deg)'}}>
                <div className="rounded-[32px] bg-neutral-900 p-1.5 shadow-2xl">
                  <img src={LAGUPAY_SCREENS.signIn} alt="" className="rounded-[26px]" />
                </div>
              </div>
              <div className="absolute bottom-6 right-2 w-[250px] float-delay z-10" style={{transform:'rotate(-2deg)'}}>
                <div className="rounded-[32px] bg-neutral-900 p-1.5 shadow-2xl">
                  <img src={LAGUPAY_SCREENS.dashboard} alt="" className="rounded-[26px]" />
                </div>
              </div>
              <div className="absolute bottom-24 -left-2 glass rounded-2xl p-3 pr-4 z-20">
                <div className="flex items-center gap-2">
                  <Award size={14} className="text-[#6C4CF1]" />
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-neutral-500">Rating</p>
                    <p className="font-semibold text-sm">4.8 / 5.0</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-24 max-w-[1280px] mx-auto px-5 md:px-6">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-12">
          <div>
            <div className="eyebrow">What I do</div>
            <h2 className="section-title-lg mt-4">Services &amp; <span className="text-grad">capabilities.</span></h2>
            <p className="mt-4 text-neutral-500 max-w-lg">Four practices, one operator. Each service is delivered end-to-end — research to launch to measurement.</p>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {SERVICES.map((s, i) => (
            <div key={s.title} className="card p-8 card-hover relative overflow-hidden">
              <div className="flex items-start justify-between">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white" style={{ background: i%2===0 ? 'linear-gradient(135deg,#6C4CF1,#8B5CF6)' : 'linear-gradient(135deg,#F7A13B,#FBBF24)' }}>
                  <ServiceIcon name={s.icon} />
                </div>
                <span className="chip">{s.tag}</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-semibold tracking-tight mt-6">{s.title}</h3>
              <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2">
                {s.items.map((it) => (
                  <li key={it} className="text-sm text-neutral-600 flex items-center gap-2"><Check size={14} className="text-[#6C4CF1]" /> {it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* TOOLS / SKILLS */}
      <section className="py-24 max-w-[1280px] mx-auto px-5 md:px-6">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
          <div>
            <div className="eyebrow">Toolkit</div>
            <h2 className="section-title-lg mt-4">Tools I use every day.</h2>
          </div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {TOOLS.map((g) => (
            <div key={g.group} className="card p-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-2 h-2 rounded-full" style={{ background: g.group==='Design' ? '#6C4CF1' : g.group==='Analytics' ? '#F7A13B' : g.group==='Marketing' ? '#8B5CF6' : '#FBBF24' }} />
                <p className="text-xs uppercase tracking-widest text-neutral-500">{g.group}</p>
              </div>
              <ul className="space-y-2">
                {g.items.map((it, i) => (
                  <li key={it} className="flex items-center justify-between text-sm py-1.5 border-b border-neutral-100">
                    <span>{it}</span>
                    <span className="text-[10px] text-neutral-400">{['Expert','Advanced','Advanced','Proficient','Proficient','Proficient'][i]}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="py-24 bg-neutral-50 border-y border-neutral-100">
        <div className="max-w-[1280px] mx-auto px-5 md:px-6">
          <div className="flex items-end justify-between flex-wrap gap-4 mb-12">
            <div>
              <div className="eyebrow">How I work</div>
              <h2 className="section-title-lg mt-4">A simple, <span className="text-grad-p">honest</span> process.</h2>
            </div>
          </div>
          <div className="grid md:grid-cols-4 gap-4">
            {PROCESS.map((p, i) => (
              <div key={p.no} className="card p-6 relative">
                <p className="text-xs uppercase tracking-widest text-neutral-400">{p.no}</p>
                <h3 className="text-2xl font-semibold mt-2">{p.title}</h3>
                <p className="mt-3 text-sm text-neutral-500">{p.body}</p>
                {i < PROCESS.length - 1 && (
                  <ArrowRight size={16} className="absolute -right-3 top-1/2 hidden md:block text-neutral-300" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT preview */}
      <section className="py-24 max-w-[1280px] mx-auto px-5 md:px-6">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <div className="eyebrow">About</div>
            <h2 className="section-title-lg mt-4">
              One creative mind. <br /><span className="text-grad">Design, data, media.</span>
            </h2>
            <p className="mt-6 text-lg text-neutral-500 max-w-lg leading-relaxed">
              Nine years across broadcast, brand and independent studios. Google UX/UI certified, data-literate,
              and comfortable moving from research briefs to camera to code.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/about" className="btn-primary">About me <ArrowUpRight size={15} /></Link>
              <Link to="/journal" className="btn-ghost">Read journal <ArrowRight size={15} /></Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="card p-6 relative overflow-hidden">
              <div className="glow-purple w-64 h-64 -bottom-20 -right-20" />
              <div className="relative grid grid-cols-2 gap-3">
                {HIGHLIGHTS.map((h, i) => (
                  <div key={i} className="p-4 rounded-2xl bg-neutral-50 border border-neutral-100">
                    <p className="display text-3xl">{h.value === 'Google' ? <span className="text-grad-p text-2xl">{h.value}</span> : h.value}</p>
                    <p className="text-[11px] text-neutral-500 mt-1 leading-snug">{h.label}</p>
                  </div>
                ))}
              </div>
              <div className="relative mt-4 flex items-center gap-2 text-xs text-neutral-500"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> {IDENTITY.status}</div>
            </div>
          </div>
        </div>
      </section>

      {/* JOURNAL */}
      <section className="py-24 max-w-[1280px] mx-auto px-5 md:px-6">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
          <div>
            <div className="eyebrow">Journal</div>
            <h2 className="section-title-lg mt-4">Notes &amp; <span className="text-grad-p">essays.</span></h2>
          </div>
          <Link to="/journal" className="btn-ghost !py-2 !px-4 text-sm">All essays <ArrowRight size={14} /></Link>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {JOURNAL.map((j) => (
            <Link to="/journal" key={j.slug} className="group card overflow-hidden card-hover">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={j.image} alt={j.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 text-[10px] uppercase tracking-widest text-neutral-500">
                  <span className="font-semibold text-neutral-700">{j.tag}</span><span>•</span><span>{j.date}</span><span>•</span><span>{j.read}</span>
                </div>
                <h3 className="text-xl font-semibold mt-3 tracking-tight">{j.title}</h3>
                <p className="mt-2 text-sm text-neutral-500">{j.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 max-w-[1280px] mx-auto px-5 md:px-6">
        <div className="relative overflow-hidden rounded-[32px] p-10 md:p-16 border border-neutral-200" style={{ background: 'linear-gradient(135deg, #FFFFFF 0%, #FEF0DB 50%, #E9E4FE 100%)' }}>
          <div className="absolute inset-0 grid-lines opacity-40" />
          <div className="relative">
            <div className="eyebrow !bg-white">Currently open</div>
            <h2 className="display text-[9vw] md:text-[5.4vw] mt-4 leading-[0.95] max-w-4xl">
              Have a project, collaboration<br />
              or opportunity? <span className="text-grad">Let&rsquo;s create.</span>
            </h2>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="btn-grad">Start a project <ArrowUpRight size={15} /></Link>
              <a href={`mailto:${IDENTITY.email}`} className="btn-ghost">Email direct <ArrowRight size={15} /></a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
