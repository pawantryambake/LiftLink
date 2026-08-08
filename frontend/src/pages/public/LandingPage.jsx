import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export function LandingPage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div style={{
      fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
      background: '#E8E8E6',
      minHeight: '100vh',
    }}>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:ital,wght@0,300;0,400;0,700;0,900;1,300;1,400&display=swap');
        header.sticky { display: none !important; }
        footer { display: none !important; }
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .nav-item {
          font-size: 10.5px;
          font-weight: 700;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #444;
          text-decoration: none;
          transition: color 0.25s;
        }
        .nav-item:hover { color: #FC4C02; }

        .read-more-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: #FC4C02;
          text-decoration: none;
          border-bottom: 1.5px solid #FC4C02;
          padding-bottom: 1px;
          transition: opacity 0.2s, gap 0.25s;
        }
        .read-more-link:hover {
          opacity: 0.78;
          gap: 10px;
        }
      `}</style>

      {/* ── NAVBAR ─────────────────────────────── */}
      <nav style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '28px 56px',
        background: scrolled ? 'rgba(232,232,230,0.97)' : 'transparent',
        transition: 'background 0.3s ease',
      }}>
        {/* Premium Editorial Brand Logo */}
        <Link to="/" style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          textDecoration: 'none',
        }}>
          {/* Emblem Icon */}
          <div style={{
            width: 32,
            height: 32,
            background: '#111',
            borderRadius: 6,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
          }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M4 12H20" stroke="#FC4C02" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M7 6V18" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M17 6V18" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="12" cy="12" r="2.5" fill="#FC4C02" />
            </svg>
          </div>

          {/* Typography */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
              <span style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: 20,
                letterSpacing: '0.15em',
                lineHeight: 0.9,
                color: '#111',
              }}>LIFT</span>
              <span style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: 20,
                letterSpacing: '0.15em',
                lineHeight: 0.9,
                color: '#FC4C02',
              }}>LINK</span>
            </div>
            <span style={{
              fontSize: 7,
              fontWeight: 800,
              letterSpacing: '0.38em',
              textTransform: 'uppercase',
              color: '#888',
              marginTop: 3,
            }}>PRO ATHLETICS</span>
          </div>
        </Link>

        {/* Nav links */}
        <div style={{ display: 'flex', gap: 44 }}>
          {['About', 'Trainers', 'Gyms', 'Community'].map(item => (
            <a key={item} href={`#${item.toLowerCase()}`} className="nav-item">{item}</a>
          ))}
        </div>

        {/* Right CTA */}
        <Link to="/signup" className="nav-item" style={{ color: '#FC4C02' }}>
          Get Started
        </Link>
      </nav>

      {/* ── HERO ───────────────────────────────── */}
      <section style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        minHeight: 580,
        overflow: 'hidden',
        background: '#E8E8E6',
      }}>

        {/* LAYER 1 — Ghost headline text (behind athlete, visible ~18%) */}
        {/* Positioned center-left so athlete overlaps the left portion */}
        <div style={{
          position: 'absolute',
          top: '54%',
          left: '34%',
          transform: 'translateY(-56%)',
          zIndex: 1,
          pointerEvents: 'none',
          userSelect: 'none',
          lineHeight: 0.9,
        }}>
          <div style={{
            fontFamily: "'Bebas Neue', Impact, 'Arial Black', sans-serif",
            fontSize: 'clamp(90px, 14vw, 210px)',
            fontWeight: 900,
            letterSpacing: '-0.01em',
            textTransform: 'uppercase',
            color: 'rgba(80, 80, 80, 0.46)',
            whiteSpace: 'nowrap',
          }}>TRAIN</div>
          <div style={{
            fontFamily: "'Bebas Neue', Impact, 'Arial Black', sans-serif",
            fontSize: 'clamp(90px, 14vw, 210px)',
            fontWeight: 900,
            letterSpacing: '-0.01em',
            textTransform: 'uppercase',
            color: 'rgba(80, 80, 80, 0.29)',
            whiteSpace: 'nowrap',
          }}>TOGETHER</div>
        </div>

        {/* LAYER 2 — Athlete (transparent PNG, positioned left) */}
        <div style={{
          position: 'absolute',
          bottom: 0,
          left: -80,
          zIndex: 3,
          height: '108%',
          display: 'flex',
          alignItems: 'flex-end',
          pointerEvents: 'none',
        }}>
          <img
            src="/gym_land_cutout.png"
            alt="Athlete training"
            style={{
              height: '100%',
              width: 'auto',
              maxWidth: '73vw',
              objectFit: 'contain',
              objectPosition: 'bottom left',
              display: 'block',
            }}
          />
        </div>

        {/* RIGHT CONTENT */}
        <div
          style={{
            position: "absolute",
            right: "1.5%",
            top: "66%",
            transform: "translateY(-50%)",
            zIndex: 3,
            width: 260,
          }}
        >
          {/* Accent line */}
          <div style={{ width: 42, height: 2, background: "#FC4C02", marginBottom: 20 }} />



          {/* Lead line — bold */}
          <p style={{
            fontSize: 14,
            fontWeight: 600,
            fontStyle: 'italic',
            lineHeight: 1.6,
            color: '#222',
            marginBottom: 14,
            letterSpacing: '0.01em',
          }}>
            Built for consistency.
          </p>

          {/* Body copy — light */}
          <p style={{
            fontSize: 12.5,
            fontWeight: 300,
            fontStyle: 'italic',
            lineHeight: 1.95,
            color: '#666',
            marginBottom: 30,
            letterSpacing: '0.015em',
          }}>
            Find workout partners.<br />
            Discover verified gyms.<br />
            Train with certified coaches.
          </p>

          <Link to="/signup" className="read-more-link">
            JOIN NOW
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2.5"
              strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

      </section>

    </div>
  );
}

export default LandingPage;
