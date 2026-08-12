import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-[#F9F9F9] flex flex-col items-center justify-center px-6 text-center font-sans">

      {/* Ghost number */}
      <div
        className="select-none leading-none mb-4"
        style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: 'clamp(140px, 22vw, 260px)',
          color: 'rgba(0,0,0,0.06)',
          lineHeight: 1,
          letterSpacing: '-0.02em',
        }}
      >
        404
      </div>

      {/* Icon */}
      <div className="w-16 h-16 bg-white border border-[#DADADA] rounded-[16px] flex items-center justify-center shadow-sm mb-6 -mt-10">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#FC4C02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
          <line x1="11" y1="8" x2="11" y2="12" />
          <line x1="11" y1="16" x2="11.01" y2="16" />
        </svg>
      </div>

      {/* Heading */}
      <h1
        className="text-4xl md:text-5xl font-black uppercase tracking-tight text-[#111] mb-3"
        style={{ fontFamily: "'Bebas Neue', sans-serif" }}
      >
        Page Not Found
      </h1>

      <p className="text-sm text-gray-500 leading-relaxed max-w-sm mb-8">
        The page you're looking for doesn't exist, was moved, or is temporarily unavailable.
      </p>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row items-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-[#FC4C02] hover:bg-[#e04300] text-white text-[11px] font-bold uppercase tracking-wider px-7 py-3 rounded-[8px] transition-colors shadow-sm"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
          </svg>
          Back to Home
        </Link>
        <Link
          to="/about"
          className="inline-flex items-center gap-2 bg-white border border-[#DADADA] hover:border-[#FC4C02]/50 text-[#111] text-[11px] font-bold uppercase tracking-wider px-7 py-3 rounded-[8px] transition-all shadow-sm"
        >
          About LiftLink
        </Link>
      </div>

      {/* Bottom nav hint */}
      <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-[10px] font-bold uppercase tracking-wider text-gray-400">
        {[
          { label: 'Gyms', to: '/gyms' },
          { label: 'Trainers', to: '/trainers' },
          { label: 'Community', to: '/community' },
          { label: 'Login', to: '/login' },
        ].map(({ label, to }) => (
          <Link key={to} to={to} className="hover:text-[#FC4C02] transition-colors">
            {label}
          </Link>
        ))}
      </div>

    </div>
  );
}