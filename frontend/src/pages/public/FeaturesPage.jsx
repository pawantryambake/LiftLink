import React from 'react';
import { Link } from 'react-router-dom';

const FEATURES = [
  {
    category: 'Partner Matching',
    accent: '#FC4C02',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    title: 'AI-Powered Partner Matching',
    description:
      'Our telemetry engine analyses your training split, weekly frequency, preferred timings, and lift metrics to surface the most compatible workout partners near you — not just by location, but by actual training compatibility.',
    bullets: [
      'Match by training split, intensity & schedule',
      'Real-time partner availability status',
      'Compatibility score with detailed breakdown',
      'Direct in-app chat to arrange meetups',
    ],
  },
  {
    category: 'Gym Discovery',
    accent: '#FC4C02',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
    title: 'Verified Gym Network',
    description:
      'Browse a curated, audited directory of premium fitness facilities. Every gym on LiftLink goes through a verification process — ensuring quality facilities, accurate information, and authentic reviews.',
    bullets: [
      '450+ verified partner gyms across 28 cities',
      'Filter by facilities, price, rating & hours',
      'Authentic member reviews & photo galleries',
      'One-tap membership enquiry & booking',
    ],
  },
  {
    category: 'Expert Coaching',
    accent: '#FC4C02',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="4" />
        <path d="M20 21a8 8 0 0 0-16 0" />
        <path d="M12 12v9" />
      </svg>
    ),
    title: 'Certified Trainer Marketplace',
    description:
      'Connect with verified personal trainers across specialisations — from powerlifting and Olympic weightlifting to yoga and metabolic conditioning. Every coach on LiftLink is credential-verified.',
    bullets: [
      '1,200+ certified professional coaches',
      'Filter by specialisation, price & rating',
      'Book sessions directly through the platform',
      'Track progress with coach-guided programs',
    ],
  },
  {
    category: 'Workout Tools',
    accent: '#FC4C02',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
    title: 'Structured Workout Planner',
    description:
      'Plan, log, and archive every session. Build structured training programmes, track progressive overload, review historical performance, and share schedules with your workout partners to sync gym visits.',
    bullets: [
      'Full workout planner with exercise library',
      'Progressive overload tracking per lift',
      'Workout history with performance graphs',
      'Shareable training schedules',
    ],
  },
  {
    category: 'Progress & Analytics',
    accent: '#FC4C02',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </svg>
    ),
    title: 'Performance Analytics & Progress Tracker',
    description:
      'Visualise your fitness journey with rich performance dashboards. Track body metrics, strength progress, consistency streaks, and goal adherence all in one unified data view.',
    bullets: [
      'Body metric tracking (weight, body fat, etc.)',
      'Strength curves per lift over time',
      'Consistency & streak tracking',
      'Goal progress with milestone alerts',
    ],
  },
  {
    category: 'Community',
    accent: '#FC4C02',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
    title: 'Community Feed & Fitness Challenges',
    description:
      'Share milestones, follow top athletes and coaches, join city-wide fitness challenges, and engage in structured fitness discussions — all within a community built for serious training people.',
    bullets: [
      'Community feed with posts, likes & comments',
      'Active fitness challenges with badges',
      'Trending fitness topics & discussions',
      'Direct chat with matched partners',
    ],
  },
  {
    category: 'Gym Management',
    accent: '#111',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    ),
    title: 'Gym Owner Dashboard',
    description:
      'A dedicated workspace for gym owners to manage every aspect of their facility — memberships, trainers, attendance, reviews, analytics, and product listings — from one powerful control panel.',
    bullets: [
      'Member & membership plan management',
      'Daily attendance tracking',
      'Real-time gym analytics',
      'Product & supplement store management',
    ],
  },
  {
    category: 'Platform',
    accent: '#111',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: 'Verification & Trust System',
    description:
      'Every gym, trainer, and coach profile on LiftLink goes through an audit before receiving a verified badge. This ensures athletes can trust the people and places they discover through the platform.',
    bullets: [
      'Verified gym facility audits',
      'Credential checks for all coaches',
      'Authentic review system (members only)',
      'Fraud detection & profile monitoring',
    ],
  },
];

const STATS = [
  { value: '50K+', label: 'Active Athletes' },
  { value: '450+', label: 'Verified Gyms' },
  { value: '1.2K+', label: 'Certified Trainers' },
  { value: '28', label: 'Cities' },
];

export default function FeaturesPage() {
  return (
    <div className="bg-[#F9F9F9] min-h-screen font-sans text-[#111]">

      {/* ── HERO ── */}
      <section className="bg-white border-b border-[#DADADA] py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-[#FC4C02] bg-[#FC4C02]/8 border border-[#FC4C02]/25 px-3 py-1 rounded-[6px] mb-5">
            Platform Features
          </span>
          <h1
            className="text-5xl md:text-7xl font-black uppercase tracking-tight leading-[0.92] text-[#111] mb-5"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            Everything You Need<br />
            <span className="text-[#FC4C02]">To Train Better.</span>
          </h1>
          <p className="text-sm md:text-base font-light text-gray-500 leading-relaxed max-w-xl mx-auto mb-10">
            LiftLink is the all-in-one fitness platform — partner matching, verified gyms, certified coaches, workout tracking, and community. Built for serious athletes.
          </p>

          {/* Stats row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
            {STATS.map((s) => (
              <div key={s.label} className="bg-[#F4F4F4] border border-[#DADADA] rounded-[12px] py-4 px-3">
                <p
                  className="text-3xl font-black text-[#FC4C02] leading-none"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  {s.value}
                </p>
                <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES GRID ── */}
      <div className="max-w-7xl mx-auto px-6 py-14 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="bg-white border border-[#DADADA] rounded-[12px] p-7 shadow-sm hover:shadow-md hover:border-[#FC4C02]/30 transition-all duration-200 flex flex-col gap-5"
            >
              {/* Header */}
              <div className="flex items-start gap-4">
                <div
                  className="w-12 h-12 rounded-[10px] flex items-center justify-center shrink-0"
                  style={{ background: `${f.accent}10`, color: f.accent, border: `1px solid ${f.accent}22` }}
                >
                  {f.icon}
                </div>
                <div>
                  <span
                    className="text-[9px] font-bold uppercase tracking-widest mb-1 block"
                    style={{ color: f.accent }}
                  >
                    {f.category}
                  </span>
                  <h2 className="text-lg font-black uppercase tracking-wide text-[#111] leading-tight"
                    style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                  >
                    {f.title}
                  </h2>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-gray-500 leading-relaxed">{f.description}</p>

              {/* Bullets */}
              <ul className="space-y-2">
                {f.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-[12px] text-gray-600">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FC4C02" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* ── COMPARISON STRIP ── */}
      <section className="bg-white border-y border-[#DADADA] py-12">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-3">Why LiftLink?</p>
          <h2
            className="text-3xl md:text-5xl font-black uppercase tracking-tight text-[#111] mb-6"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            Not Just Another Fitness App.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { label: 'Social', title: 'Real Connections', body: 'Match with athletes by training split, not just proximity. Built for people who take the gym seriously.' },
              { label: 'Verified', title: 'Trusted Platform', body: 'Every gym and trainer is audited before going live. No fake profiles, no unverified credentials.' },
              { label: 'Complete', title: 'One Ecosystem', body: 'Partners, gyms, trainers, tracking, challenges — all in one place. No switching between 5 apps.' },
            ].map((c) => (
              <div key={c.label} className="bg-[#F9F9F9] border border-[#DADADA] rounded-[12px] p-6 text-left">
                <span className="text-[9px] font-bold uppercase tracking-widest text-[#FC4C02] mb-2 block">{c.label}</span>
                <h3 className="text-lg font-black text-[#111] mb-2" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>{c.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-[#111] py-16 md:py-20">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2
            className="text-4xl md:text-6xl font-black uppercase tracking-tight text-white mb-4"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            Ready to Start?<span className="text-[#FC4C02]">.</span>
          </h2>
          <p className="text-sm text-gray-400 leading-relaxed mb-8 max-w-md mx-auto">
            Join thousands of athletes already using LiftLink to train smarter, connect deeper, and progress consistently.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 bg-[#FC4C02] hover:bg-[#e04300] text-white text-[11px] font-bold uppercase tracking-wider px-8 py-3 rounded-[8px] transition-colors"
            >
              Get Started Free
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 bg-transparent border border-white/20 hover:border-white/50 text-white text-[11px] font-bold uppercase tracking-wider px-8 py-3 rounded-[8px] transition-colors"
            >
              Learn About LiftLink
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}