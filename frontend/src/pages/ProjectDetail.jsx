import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useProject } from '../hooks/useProjects';
import { FEATURED_WORK, HALO_SCREENS, LOOPDESK_SCREENS, QUALLO_SCREENS, QUALLO_DOCS, BODYGOAL_DOCS, SHUKR_DOCS, LAGUPAY_SCREENS } from '../mock/mock';

const ProjectDetail = () => {
  const { id } = useParams();
  const { data, isLoading, isError } = useProject(id);
  const project = data?.id === id ? data : FEATURED_WORK.find(item => item.id === id);
  const [openIndex, setOpenIndex] = useState(null);

  const documents = { halo: HALO_SCREENS, loopdesk: LOOPDESK_SCREENS, quallo: [...QUALLO_SCREENS, ...QUALLO_DOCS], bodygoal: BODYGOAL_DOCS, shukrentals: SHUKR_DOCS, lagupay: Object.values(LAGUPAY_SCREENS) };
  const gallery = [...new Set([...(project?.images || []), ...(documents[id] || [])])];
  const wide = id === 'halo' || id === 'loopdesk';

  useEffect(() => {
    if (openIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpenIndex(null);
      if (e.key === 'ArrowRight') setOpenIndex((i) => (i + 1) % gallery.length);
      if (e.key === 'ArrowLeft') setOpenIndex((i) => (i - 1 + gallery.length) % gallery.length);
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [openIndex, gallery.length]);

  if (!project && (isError || !isLoading)) {
    return (
      <main className="bg-white pt-40 pb-24 max-w-[1280px] mx-auto px-5 md:px-6 text-center">
        <h1 className="section-title-lg">Project not found.</h1>
        <p className="mt-4 text-neutral-500">This case study doesn&rsquo;t exist or may have been moved.</p>
        <Link to="/work" className="btn-primary inline-flex mt-8">
          <ArrowLeft size={15} /> Back to work
        </Link>
      </main>
    );
  }

  if (!project) {
    return (
      <main className="bg-white pt-40 pb-24 max-w-[1280px] mx-auto px-5 md:px-6">
        <div className="animate-pulse space-y-6">
          <div className="h-4 w-32 bg-neutral-100 rounded" />
          <div className="h-16 w-2/3 bg-neutral-100 rounded" />
          <div className="h-64 w-full bg-neutral-100 rounded-2xl" />
        </div>
      </main>
    );
  }

  const dark = project.id === 'quallo';

  return (
    <main className="bg-white pt-32 md:pt-40">
      <section className="max-w-[1280px] mx-auto px-5 md:px-6 pb-10">
        <Link to="/work" className="inline-flex items-center gap-2 text-sm text-neutral-500 hover:text-neutral-900 transition">
          <ArrowLeft size={14} /> Back to work
        </Link>

        <div className="flex items-center justify-between mt-8">
          <span className="chip">{project.category}</span>
          <span className="text-xs uppercase tracking-widest text-neutral-500">{project.year}</span>
        </div>
        <h1 className="display text-[12vw] md:text-[7vw] mt-6 tracking-tight leading-[0.95]">
          {project.title}<span className="text-grad-o">.</span>
        </h1>
        <p className="mt-4 text-lg text-neutral-500 max-w-xl">{project.subtitle}</p>
      </section>

      {gallery.length > 0 && (
        <section className="max-w-[1280px] mx-auto px-5 md:px-6 pb-16">
          <div className={wide ? "grid md:grid-cols-2 gap-6" : "grid md:grid-cols-3 gap-4"}>
            {gallery.map((src, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setOpenIndex(i)}
                className={`cv-archive-item rounded-2xl overflow-hidden border border-neutral-100 shadow-sm ${wide ? "aspect-[3/2]" : "aspect-[3/4]"} bg-neutral-50 group relative flex items-center justify-center p-4 text-left`}
              >
                <img src={src} alt={`${project.title} artifact ${i + 1}`} className="max-w-full max-h-full object-contain drop-shadow-sm transition-transform duration-700 group-hover:scale-[1.03]" loading="lazy" />
                <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                  <Maximize2 size={14} />
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

      {openIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-6 md:p-16 bg-neutral-900/80 backdrop-blur-md"
          onClick={() => setOpenIndex(null)}
        >
          <button
            type="button"
            onClick={() => setOpenIndex(null)}
            aria-label="Close"
            className="absolute top-6 right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition"
          >
            <X size={18} />
          </button>

          {gallery.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); setOpenIndex((i) => (i - 1 + gallery.length) % gallery.length); }}
                aria-label="Previous"
                className="absolute left-4 md:left-8 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); setOpenIndex((i) => (i + 1) % gallery.length); }}
                aria-label="Next"
                className="absolute right-4 md:right-8 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition"
              >
                <ChevronRight size={20} />
              </button>
            </>
          )}

          <img
            src={gallery[openIndex]}
            alt={`${project.title} artifact ${openIndex + 1}`}
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl bg-white"
          />

          <span className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs text-white/70 tracking-widest uppercase">
            {openIndex + 1} / {gallery.length}
          </span>
        </div>
      )}

      <section className="max-w-[1280px] mx-auto px-5 md:px-6 pb-24">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="card p-8" style={dark ? { background: '#0A0A0A', color: '#fff' } : {}}>
            <div className="eyebrow">Problem</div>
            <p className={`mt-4 leading-relaxed ${dark ? 'text-neutral-300' : 'text-neutral-600'}`}>{project.problem}</p>
          </div>
          <div className="card p-8" style={dark ? { background: '#0A0A0A', color: '#fff' } : {}}>
            <div className="eyebrow">Solution</div>
            <p className={`mt-4 leading-relaxed ${dark ? 'text-neutral-300' : 'text-neutral-600'}`}>{project.solution}</p>
          </div>
          <div className="card p-8" style={dark ? { background: '#0A0A0A', color: '#fff' } : {}}>
            <div className="eyebrow">Result</div>
            <p className={`mt-4 leading-relaxed ${dark ? 'text-neutral-300' : 'text-neutral-600'}`}>{project.result}</p>
          </div>
        </div>

        <div className="card p-10 md:p-14 mt-16 flex flex-wrap items-center justify-between gap-6 relative overflow-hidden">
          <div className="glow-purple w-96 h-96 -top-20 -left-20" />
          <div className="glow-orange w-96 h-96 -bottom-20 -right-20" />
          <div className="relative">
            <div className="eyebrow">Like what you see?</div>
            <h3 className="section-title mt-3">Let&rsquo;s build yours.</h3>
          </div>
          <Link to="/contact" className="relative btn-grad">Start a project <ArrowUpRight size={15} /></Link>
        </div>
      </section>
    </main>
  );
};

export default ProjectDetail;
