import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function UnauthorizedPage() {
  const navigate = useNavigate();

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
        403
      </div>

      {/* Icon */}
      <div className="w-16 h-16 bg-white border border-[#DADADA] rounded-[16px] flex items-center justify-center shadow-sm mb-6 -mt-10">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#FC4C02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
      </div>

      {/* Heading */}
      <h1
        className="text-4xl md:text-5xl font-black uppercase tracking-tight text-[#111] mb-3"
        style={{ fontFamily: "'Bebas Neue', sans-serif" }}
      >
        Access Restricted
      </h1>

      <p className="text-sm text-gray-500 leading-relaxed max-w-sm mb-2">
        You don't have permission to view this page. This area may require a different account role or an active session.
      </p>
      <p className="text-xs text-gray-400 mb-8">
        If you think this is a mistake, try logging in again.
      </p>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row items-center gap-3">
        <Link
          to="/login"
          className="inline-flex items-center gap-2 bg-[#FC4C02] hover:bg-[#e04300] text-white text-[11px] font-bold uppercase tracking-wider px-7 py-3 rounded-[8px] transition-colors shadow-sm"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
            <polyline points="10 17 15 12 10 7" />
            <line x1="15" y1="12" x2="3" y2="12" />
          </svg>
          Log In
        </Link>
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 bg-white border border-[#DADADA] hover:border-[#FC4C02]/50 text-[#111] text-[11px] font-bold uppercase tracking-wider px-7 py-3 rounded-[8px] transition-all shadow-sm"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
          Go Back
        </button>
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-white border border-[#DADADA] hover:border-[#FC4C02]/50 text-[#111] text-[11px] font-bold uppercase tracking-wider px-7 py-3 rounded-[8px] transition-all shadow-sm"
        >
          Home
        </Link>
      </div>

      {/* Role hint */}
      <div className="mt-10 bg-white border border-[#DADADA] rounded-[12px] px-6 py-4 max-w-sm shadow-sm">
        <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-3">Available Portals</p>
        <div className="flex flex-col gap-2 text-left">
          {[
            { label: 'Athlete Portal', desc: 'Partners, gyms, workouts', to: '/login' },
            { label: 'Gym Owner Portal', desc: 'Manage your gym', to: '/owner/login' },
            { label: 'Admin Portal', desc: 'Platform management', to: '/admin/login' },
          ].map(({ label, desc, to }) => (
            <Link
              key={to}
              to={to}
              className="flex items-center justify-between p-2.5 rounded-[8px] hover:bg-[#F4F4F4] transition-colors group"
            >
              <div>
                <p className="text-xs font-bold text-[#111] group-hover:text-[#FC4C02] transition-colors">{label}</p>
                <p className="text-[10px] text-gray-400">{desc}</p>
              </div>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#FC4C02" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="opacity-0 group-hover:opacity-100 transition-opacity">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </Link>
          ))}
        </div>
      </div>

    </div>
  );
}