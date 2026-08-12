import React, { useState } from 'react';

const CONTACT_OPTIONS = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
    label: 'Email Us',
    value: 'hello@liftlink.in',
    sub: 'We reply within 24 hours',
    href: 'mailto:hello@liftlink.in',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 9.82 19.79 19.79 0 0 1 1.53 1.17 2 2 0 0 1 3.52 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.49a16 16 0 0 0 6.29 6.29l1.6-1.6a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
    label: 'Call Us',
    value: '+91 98765 43210',
    sub: 'Mon–Sat, 9 AM – 7 PM IST',
    href: 'tel:+919876543210',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    label: 'Office',
    value: 'Koregaon Park, Pune',
    sub: 'Maharashtra, India — 411001',
    href: 'https://maps.google.com',
  },
];

const SUBJECTS = [
  'General Enquiry',
  'Partnership / Gym Listing',
  'Trainer Verification',
  'Technical Support',
  'Bug Report',
  'Press & Media',
  'Other',
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email is required';
    if (!form.subject) e.subject = 'Please select a subject';
    if (!form.message.trim() || form.message.trim().length < 10) e.message = 'Message must be at least 10 characters';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length > 0) { setErrors(e2); return; }
    setSubmitted(true);
  };

  return (
    <div className="bg-[#F9F9F9] min-h-screen font-sans text-[#111]">

      {/* ── HERO ── */}
      <section className="bg-white border-b border-[#DADADA] py-14 md:py-20">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-[#FC4C02] bg-[#FC4C02]/8 border border-[#FC4C02]/25 px-3 py-1 rounded-[6px] mb-5">
            Get In Touch
          </span>
          <h1
            className="text-5xl md:text-7xl font-black uppercase tracking-tight leading-[0.92] text-[#111] mb-4"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            We're Here<br />
            <span className="text-[#FC4C02]">To Help.</span>
          </h1>
          <p className="text-sm text-gray-500 leading-relaxed max-w-lg mx-auto">
            Whether you're an athlete, gym owner, trainer, or press — reach out and we'll get back to you within 24 hours.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 py-14 grid grid-cols-1 lg:grid-cols-5 gap-10">

        {/* ─ LEFT: Contact Options ─ */}
        <div className="lg:col-span-2 space-y-5">
          <h2
            className="text-2xl font-black uppercase tracking-tight text-[#111] mb-2"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            Contact Info
          </h2>

          {CONTACT_OPTIONS.map((opt) => (
            <a
              key={opt.label}
              href={opt.href}
              target="_blank"
              rel="noreferrer"
              className="flex items-start gap-4 bg-white border border-[#DADADA] rounded-[12px] p-5 shadow-sm hover:shadow-md hover:border-[#FC4C02]/40 transition-all group"
            >
              <div className="w-10 h-10 rounded-[10px] bg-[#FC4C02]/8 border border-[#FC4C02]/20 flex items-center justify-center text-[#FC4C02] shrink-0 group-hover:bg-[#FC4C02] group-hover:text-white transition-colors">
                {opt.icon}
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-0.5">{opt.label}</p>
                <p className="text-sm font-bold text-[#111]">{opt.value}</p>
                <p className="text-[11px] text-gray-400 mt-0.5">{opt.sub}</p>
              </div>
            </a>
          ))}

          {/* Working hours */}
          <div className="bg-[#111] rounded-[12px] p-5 mt-6">
            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-3">Support Hours</p>
            <div className="space-y-2 text-sm">
              {[
                ['Monday – Friday', '9:00 AM – 7:00 PM'],
                ['Saturday', '10:00 AM – 5:00 PM'],
                ['Sunday', 'Closed'],
              ].map(([day, hrs]) => (
                <div key={day} className="flex items-center justify-between">
                  <span className="text-gray-400 text-[11px]">{day}</span>
                  <span className="text-white text-[11px] font-semibold">{hrs}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ─ RIGHT: Contact Form ─ */}
        <div className="lg:col-span-3">
          <div className="bg-white border border-[#DADADA] rounded-[12px] p-7 shadow-sm">
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-16 text-center gap-4">
                <div className="w-16 h-16 bg-[#FC4C02]/10 border border-[#FC4C02]/20 rounded-full flex items-center justify-center">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#FC4C02" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3
                  className="text-3xl font-black uppercase tracking-tight text-[#111]"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  Message Sent!
                </h3>
                <p className="text-sm text-gray-500 max-w-xs">
                  Thanks for reaching out. Our team will reply to <strong>{form.email}</strong> within 24 hours.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }); }}
                  className="mt-2 text-[11px] font-bold uppercase tracking-wider text-[#FC4C02] hover:underline"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <h2
                  className="text-2xl font-black uppercase tracking-tight text-[#111] mb-1"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  Send Us a Message
                </h2>
                <p className="text-xs text-gray-500 mb-5">Fill in the form below and we'll get back to you shortly.</p>

                {/* Name + Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block mb-1.5">Your Name *</label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Arjun Kapoor"
                      className={`w-full px-4 py-2.5 text-sm bg-[#F9F9F9] border rounded-[8px] outline-none transition-all placeholder:text-gray-300 ${errors.name ? 'border-red-400 focus:border-red-400' : 'border-[#DADADA] focus:border-[#FC4C02]'}`}
                    />
                    {errors.name && <p className="text-[10px] text-red-500 mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block mb-1.5">Email Address *</label>
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className={`w-full px-4 py-2.5 text-sm bg-[#F9F9F9] border rounded-[8px] outline-none transition-all placeholder:text-gray-300 ${errors.email ? 'border-red-400 focus:border-red-400' : 'border-[#DADADA] focus:border-[#FC4C02]'}`}
                    />
                    {errors.email && <p className="text-[10px] text-red-500 mt-1">{errors.email}</p>}
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block mb-1.5">Subject *</label>
                  <select
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    className={`w-full px-4 py-2.5 text-sm bg-[#F9F9F9] border rounded-[8px] outline-none transition-all text-gray-600 ${errors.subject ? 'border-red-400' : 'border-[#DADADA] focus:border-[#FC4C02]'}`}
                  >
                    <option value="">Select a subject…</option>
                    {SUBJECTS.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                  {errors.subject && <p className="text-[10px] text-red-500 mt-1">{errors.subject}</p>}
                </div>

                {/* Message */}
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block mb-1.5">Message *</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Tell us what you need help with…"
                    className={`w-full px-4 py-2.5 text-sm bg-[#F9F9F9] border rounded-[8px] outline-none transition-all resize-none placeholder:text-gray-300 ${errors.message ? 'border-red-400 focus:border-red-400' : 'border-[#DADADA] focus:border-[#FC4C02]'}`}
                  />
                  {errors.message && <p className="text-[10px] text-red-500 mt-1">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#FC4C02] hover:bg-[#e04300] text-white text-[11px] font-bold uppercase tracking-wider py-3 rounded-[8px] transition-colors flex items-center justify-center gap-2"
                >
                  Send Message
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="22" y1="2" x2="11" y2="13" />
                    <polygon points="22 2 15 22 11 13 2 9 22 2" />
                  </svg>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

    </div>
  );
}