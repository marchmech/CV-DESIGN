import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Phone, MapPin, CalendarClock, Linkedin, Twitter, Dribbble, Github, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';
import { CONTACT_INFO } from '../mock/mock';

const Contact = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', project: '', message: '' });
  const [loading, setLoading] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error('Please fill in required fields');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success('Message sent successfully');
      navigate('/thank-you');
    }, 800);
  };

  const infoItems = [
    { icon: Mail, label: 'Email', value: CONTACT_INFO.email },
    { icon: Phone, label: 'Phone', value: CONTACT_INFO.phone },
    { icon: MapPin, label: 'Location', value: CONTACT_INFO.location },
    { icon: CalendarClock, label: 'Availability', value: CONTACT_INFO.availability },
  ];

  return (
    <main className="aura-bg">
      <section className="max-w-7xl mx-auto px-5 md:px-8 pt-14 pb-8">
        <div className="flex items-center gap-2 text-xs tracking-[0.25em] text-violet-600 dark:text-violet-400 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-violet-500" /> GET IN TOUCH
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold text-neutral-900 dark:text-white leading-[0.95]">Let&rsquo;s build something<br />amazing <span className="gradient-text">together.</span></h1>
        <p className="mt-4 text-neutral-600 dark:text-neutral-400 max-w-xl">Have a project in mind or just want to say hello? I&rsquo;d love to hear from you.</p>
      </section>

      <section className="max-w-7xl mx-auto px-5 md:px-8 pb-16 grid lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          {infoItems.map((it) => (
            <div key={it.label} className="card-soft rounded-2xl p-5 flex items-center gap-4">
              <span className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, rgba(124,92,230,0.15), rgba(240,153,92,0.15))', color: '#7C5CE6' }}>
                <it.icon size={18} />
              </span>
              <div>
                <p className="text-xs text-neutral-500">{it.label}</p>
                <p className="font-semibold text-neutral-900 dark:text-white">{it.value}</p>
              </div>
            </div>
          ))}
          <div className="card-soft rounded-2xl p-5">
            <p className="text-xs tracking-[0.25em] text-neutral-500 mb-3">SOCIALS</p>
            <div className="flex items-center gap-3">
              {[Linkedin, Twitter, Dribbble, Github].map((I, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-neutral-200 dark:border-neutral-700 flex items-center justify-center hover:shadow-md transition"><I size={16} /></a>
              ))}
            </div>
          </div>
        </div>

        <form onSubmit={submit} className="card-soft rounded-3xl p-6 md:p-8 space-y-4">
          <div>
            <label className="text-xs font-semibold text-neutral-600 dark:text-neutral-400">Your Name*</label>
            <input name="name" value={form.name} onChange={change} className="mt-1 w-full rounded-xl px-4 py-3 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 focus:outline-none focus:ring-2 focus:ring-violet-500/40 transition" placeholder="John Doe" />
          </div>
          <div>
            <label className="text-xs font-semibold text-neutral-600 dark:text-neutral-400">Email*</label>
            <input name="email" type="email" value={form.email} onChange={change} className="mt-1 w-full rounded-xl px-4 py-3 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 focus:outline-none focus:ring-2 focus:ring-violet-500/40 transition" placeholder="john@example.com" />
          </div>
          <div>
            <label className="text-xs font-semibold text-neutral-600 dark:text-neutral-400">Project Type</label>
            <select name="project" value={form.project} onChange={change} className="mt-1 w-full rounded-xl px-4 py-3 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 focus:outline-none focus:ring-2 focus:ring-violet-500/40 transition">
              <option value="">Select project type</option>
              <option>Product Design</option>
              <option>UI/UX Design</option>
              <option>Design System</option>
              <option>Consulting</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-neutral-600 dark:text-neutral-400">Message*</label>
            <textarea name="message" rows={5} value={form.message} onChange={change} className="mt-1 w-full rounded-xl px-4 py-3 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 focus:outline-none focus:ring-2 focus:ring-violet-500/40 transition resize-none" placeholder="Tell me about your project..." />
          </div>
          <button type="submit" disabled={loading} className="gradient-btn w-full inline-flex items-center justify-center gap-2 py-3 rounded-full text-sm font-semibold">
            {loading ? 'Sending...' : 'Send Message'} <ArrowRight size={15} />
          </button>
        </form>
      </section>
    </main>
  );
};

export default Contact;
