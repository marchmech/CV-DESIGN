import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Clock, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';
import { IDENTITY } from '../mock/mock';

const SERVICES = ['Cinematography / Film', 'Photography', 'AI Film / Visual Art', 'UX / UI Design', 'Data & Research', 'Social & Content', 'Other'];
const BUDGETS = ['< $2k', '$2k — $5k', '$5k — $15k', '$15k+', 'Not sure yet'];

const Contact = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', company: '', service: '', budget: '', message: '' });
  const [sending, setSending] = useState(false);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error('Please add your name, email and a short message.');
      return;
    }
    setSending(true);
    setTimeout(() => {
      setSending(false);
      toast.success('Received. I’ll get back to you within 48 hours.');
      setForm({ name: '', email: '', company: '', service: '', budget: '', message: '' });
    }, 900);
  };

  return (
    <main className="cream-bg relative pt-32 md:pt-40">
      <section className="max-w-[1400px] mx-auto px-5 md:px-8 pb-16">
        <p className="eyebrow">Contact — Start a project</p>
        <h1 className="serif text-[14vw] md:text-[8vw] leading-[0.86] mt-4">
          Let&rsquo;s make <span className="italic-serif text-[#C24B1B]">something worth remembering.</span>
        </h1>
      </section>

      <section className="max-w-[1400px] mx-auto px-5 md:px-8 pb-24 grid lg:grid-cols-12 gap-10">
        {/* Left — details */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="p-6 rounded-2xl border border-neutral-900/10 bg-white/50 backdrop-blur">
            <p className="eyebrow">Direct</p>
            <a href={`mailto:${IDENTITY.email}`} className="mt-3 serif text-2xl italic-serif break-all inline-flex items-center gap-2 hover:text-[#C24B1B] transition">
              {IDENTITY.email} <ArrowUpRight size={16} />
            </a>
            <div className="mt-6 space-y-3 text-sm">
              <div className="flex items-center gap-3"><MapPin size={14} /><span>{IDENTITY.location} — available worldwide</span></div>
              <div className="flex items-center gap-3"><Clock size={14} /><span>Replying within 48 hours</span></div>
              <div className="flex items-center gap-3"><Mail size={14} /><span>Prefer email for briefs</span></div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#0D0D0D] text-[#F3EEE4] relative overflow-hidden">
            <div className="aurora opacity-25" />
            <div className="relative">
              <p className="eyebrow !text-neutral-500">Currently</p>
              <p className="serif italic-serif text-3xl mt-3">Available for 2 more projects this quarter.</p>
              <p className="mono text-[10px] uppercase tracking-widest text-neutral-500 mt-4">Last updated — May 2025</p>
            </div>
          </div>

          <div className="p-6 rounded-2xl border border-neutral-900/10">
            <p className="eyebrow">Elsewhere</p>
            <ul className="mt-4 space-y-2 text-lg serif">
              <li><a href="#" className="link-underline">LinkedIn — collins-infopro</a></li>
              <li><a href="#" className="link-underline">Instagram — @collinsvictor</a></li>
              <li><a href="#" className="link-underline">Vimeo — films</a></li>
              <li><a href="#" className="link-underline">Behance — design</a></li>
            </ul>
          </div>
        </aside>

        {/* Right — form */}
        <form onSubmit={submit} className="lg:col-span-8 space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <label className="block">
              <span className="mono text-[10px] uppercase tracking-widest text-neutral-500">01 — Your name</span>
              <input name="name" value={form.name} onChange={change} placeholder="e.g. Ada Onyema" className="mt-2 w-full bg-transparent border-b border-neutral-900/20 focus:border-neutral-900 outline-none py-3 serif text-2xl transition" />
            </label>
            <label className="block">
              <span className="mono text-[10px] uppercase tracking-widest text-neutral-500">02 — Email</span>
              <input name="email" type="email" value={form.email} onChange={change} placeholder="you@studio.com" className="mt-2 w-full bg-transparent border-b border-neutral-900/20 focus:border-neutral-900 outline-none py-3 serif text-2xl transition" />
            </label>
            <label className="block">
              <span className="mono text-[10px] uppercase tracking-widest text-neutral-500">03 — Company / studio</span>
              <input name="company" value={form.company} onChange={change} placeholder="Optional" className="mt-2 w-full bg-transparent border-b border-neutral-900/20 focus:border-neutral-900 outline-none py-3 serif text-2xl transition" />
            </label>
            <label className="block">
              <span className="mono text-[10px] uppercase tracking-widest text-neutral-500">04 — Budget</span>
              <select name="budget" value={form.budget} onChange={change} className="mt-2 w-full bg-transparent border-b border-neutral-900/20 focus:border-neutral-900 outline-none py-3 serif text-2xl transition">
                <option value="">Select a range</option>
                {BUDGETS.map((b) => <option key={b} value={b}>{b}</option>)}
              </select>
            </label>
          </div>

          <div>
            <span className="mono text-[10px] uppercase tracking-widest text-neutral-500">05 — What&rsquo;s the project about?</span>
            <div className="mt-3 flex flex-wrap gap-2">
              {SERVICES.map((s) => (
                <button
                  type="button"
                  key={s}
                  onClick={() => setForm({ ...form, service: s })}
                  className={`px-4 py-2 rounded-full text-sm border transition ${
                    form.service === s
                      ? 'bg-[#0D0D0D] text-[#F3EEE4] border-[#0D0D0D]'
                      : 'bg-transparent border-neutral-900/20 hover:border-neutral-900'
                  }`}
                >{s}</button>
              ))}
            </div>
          </div>

          <label className="block">
            <span className="mono text-[10px] uppercase tracking-widest text-neutral-500">06 — Tell me more</span>
            <textarea name="message" rows={5} value={form.message} onChange={change} placeholder="A few lines on what you’re building, when you need it, and any references." className="mt-2 w-full bg-transparent border-b border-neutral-900/20 focus:border-neutral-900 outline-none py-3 serif text-2xl resize-none transition" />
          </label>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
            <p className="mono text-xs text-neutral-500">By sending, you agree to receive a personal reply. No spam — ever.</p>
            <button type="submit" disabled={sending} className="btn-ink">
              {sending ? 'Sending…' : 'Send transmission'} <ArrowRight size={16} />
            </button>
          </div>
        </form>
      </section>
    </main>
  );
};

export default Contact;
