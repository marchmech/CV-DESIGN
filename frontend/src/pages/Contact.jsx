import React, { useState } from 'react';
import { ArrowUpRight, ArrowRight, Mail, MapPin, Clock } from 'lucide-react';
import { toast } from 'sonner';
import { IDENTITY } from '../mock/mock';
import { api } from '../lib/api';

const SERVICES = ['UX / UI Design', 'Data & Research', 'Marketing Strategy', 'Cinematography', 'Photography', 'Other'];
const BUDGETS = ['< $2k', '$2k — $5k', '$5k — $15k', '$15k+', 'Not sure yet'];

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', company: '', service: '', budget: '', message: '' });
  const [sending, setSending] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error('Please add your name, email and a short message.');
      return;
    }
    setSending(true);
    try {
      await api.post('/contact', form);
      toast.success('Message received. I’ll reply within 48 hours.');
      setForm({ name: '', email: '', company: '', service: '', budget: '', message: '' });
    } catch (err) {
      toast.error('Something went wrong sending that — please email me directly instead.');
    } finally {
      setSending(false);
    }
  };

  return (
    <main className="bg-white pt-32 md:pt-40">
      <section className="max-w-[1280px] mx-auto px-5 md:px-6 pb-16">
        <div className="eyebrow">Contact — Start a project</div>
        <h1 className="display text-[13vw] md:text-[7.4vw] mt-6">
          Let&rsquo;s create<br /><span className="text-grad">something meaningful.</span>
        </h1>
        <p className="mt-6 text-lg text-neutral-500 max-w-xl">Have a project, a collaboration or an opportunity? Fill in a brief — I reply within 48 hours.</p>
      </section>

      <section className="max-w-[1280px] mx-auto px-5 md:px-6 pb-24 grid lg:grid-cols-12 gap-10">
        <aside className="lg:col-span-4 space-y-4">
          <div className="card p-6">
            <div className="eyebrow">Direct</div>
            <a href={`mailto:${IDENTITY.email}`} className="mt-3 text-xl font-medium inline-flex items-center gap-2 hover:text-[#6C4CF1] transition break-all">
              {IDENTITY.email} <ArrowUpRight size={16} />
            </a>
            <ul className="mt-6 space-y-2.5 text-sm text-neutral-600">
              <li className="flex items-center gap-2"><MapPin size={14} /> {IDENTITY.location}</li>
              <li className="flex items-center gap-2"><Clock size={14} /> Replies within 48 hours</li>
              <li className="flex items-center gap-2"><Mail size={14} /> Prefer email for briefs</li>
            </ul>
          </div>

          <div className="card p-6 relative overflow-hidden">
            <div className="glow-purple w-72 h-72 -top-20 -right-20" />
            <div className="relative">
              <div className="eyebrow">Currently</div>
              <p className="mt-3 text-2xl font-medium tracking-tight">Available for 2 more projects this quarter.</p>
              <p className="mt-3 text-xs uppercase tracking-widest text-neutral-400">Updated — May 2025</p>
            </div>
          </div>

          <div className="card p-6">
            <div className="eyebrow">Elsewhere</div>
            <ul className="mt-4 space-y-2 text-sm">
              <li><a href={`https://${IDENTITY.linkedin}`} target="_blank" rel="noopener noreferrer" className="link-line">LinkedIn</a></li>
            </ul>
          </div>
        </aside>

        <form onSubmit={submit} className="lg:col-span-8 card p-6 md:p-10 space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <label className="block">
              <span className="text-xs uppercase tracking-widest text-neutral-500">01 — Your name</span>
              <input name="name" value={form.name} onChange={change} placeholder="e.g. Ada Onyema" className="mt-2 w-full bg-transparent border-b border-neutral-200 focus:border-neutral-900 outline-none py-3 text-lg font-medium transition" />
            </label>
            <label className="block">
              <span className="text-xs uppercase tracking-widest text-neutral-500">02 — Email</span>
              <input name="email" type="email" value={form.email} onChange={change} placeholder="you@studio.com" className="mt-2 w-full bg-transparent border-b border-neutral-200 focus:border-neutral-900 outline-none py-3 text-lg font-medium transition" />
            </label>
            <label className="block">
              <span className="text-xs uppercase tracking-widest text-neutral-500">03 — Company / studio</span>
              <input name="company" value={form.company} onChange={change} placeholder="Optional" className="mt-2 w-full bg-transparent border-b border-neutral-200 focus:border-neutral-900 outline-none py-3 text-lg font-medium transition" />
            </label>
            <label className="block">
              <span className="text-xs uppercase tracking-widest text-neutral-500">04 — Budget</span>
              <select name="budget" value={form.budget} onChange={change} className="mt-2 w-full bg-transparent border-b border-neutral-200 focus:border-neutral-900 outline-none py-3 text-lg font-medium transition">
                <option value="">Select a range</option>
                {BUDGETS.map((b) => <option key={b} value={b}>{b}</option>)}
              </select>
            </label>
          </div>

          <div>
            <span className="text-xs uppercase tracking-widest text-neutral-500">05 — What&rsquo;s the project about?</span>
            <div className="mt-3 flex flex-wrap gap-2">
              {SERVICES.map((s) => (
                <button type="button" key={s} onClick={() => setForm({ ...form, service: s })} className={`px-4 py-2 rounded-full text-sm border transition ${form.service === s ? 'bg-neutral-900 text-white border-neutral-900' : 'bg-white border-neutral-200 hover:border-neutral-900'}`}>{s}</button>
              ))}
            </div>
          </div>

          <label className="block">
            <span className="text-xs uppercase tracking-widest text-neutral-500">06 — Tell me more</span>
            <textarea name="message" rows={5} value={form.message} onChange={change} placeholder="A few lines on what you’re building, when you need it, and any references." className="mt-2 w-full bg-transparent border-b border-neutral-200 focus:border-neutral-900 outline-none py-3 text-lg resize-none transition" />
          </label>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
            <p className="text-xs text-neutral-400">By sending, you agree to receive a personal reply. No spam — ever.</p>
            <button type="submit" disabled={sending} className="btn-grad">
              {sending ? 'Sending…' : 'Send message'} <ArrowRight size={15} />
            </button>
          </div>
        </form>
      </section>
    </main>
  );
};

export default Contact;
