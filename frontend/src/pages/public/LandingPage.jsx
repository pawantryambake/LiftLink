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
    <div style={{ fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif", background: '#EBEBEB', minHeight: '100vh' }}>

      {/* Hide PublicLayout shell header & footer */}
      <style>{`
        header.sticky { display: none !important; }
        footer { display: none !important; }
      `}</style>

      {/* ── NAVBAR ────────────────────────────── */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 999,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: scrolled ? '16px 52px' : '28px 52px',
        background: scrolled ? 'rgba(235,235,235,0.96)' : 'transparent',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(0,0,0,0.06)' : 'none',
        transition: 'all 0.35s ease',
      }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 9, textDecoration: 'none', color: '#111' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FC4C02" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
            <line x1="6" y1="5" x2="6" y2="19" />
            <line x1="18" y1="5" x2="18" y2="19" />
            <rect x="2" y="9" width="4" height="6" rx="1" fill="#FC4C02" stroke="none" />
            <rect x="18" y="9" width="4" height="6" rx="1" fill="#FC4C02" stroke="none" />
            <line x1="6" y1="12" x2="18" y2="12" />
          </svg>
          <span style={{ fontSize: 13, fontWeight: 900, letterSpacing: '0.18em', textTransform: 'uppercase' }}>
            LiftLink
          </span>
        </Link>

        {/* Nav links */}
        <div style={{ display: 'flex', gap: 40 }}>
          {['About', 'Trainers', 'Gyms', 'Community'].map(item => (
            <a key={item} href={`#${item.toLowerCase()}`} style={{
              fontSize: 11, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase',
              color: '#555', textDecoration: 'none',
            }}
              onMouseEnter={e => e.target.style.color = '#FC4C02'}
              onMouseLeave={e => e.target.style.color = '#555'}
            >{item}</a>
          ))}
        </div>

        {/* CTA */}
        <Link to="/signup" style={{
          fontSize: 11, fontWeight: 800, letterSpacing: '0.2em', textTransform: 'uppercase',
          color: '#FC4C02', textDecoration: 'none',
          borderBottom: '1.5px solid #FC4C02', paddingBottom: 1,
        }}>Get Started</Link>
      </nav>

      {/* ── HERO ────────────────────────────────── */}
      <section style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        minHeight: 600,
        overflow: 'hidden',
        background: '#EBEBEB',
        display: 'flex',
        alignItems: 'center',
      }}>

        {/* LAYER 1: Giant ghost text — very faint, behind everything */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: 0,
          right: 0,
          transform: 'translateY(-55%)',
          zIndex: 1,
          pointerEvents: 'none',
          userSelect: 'none',
          lineHeight: 0.88,
        }}>
          <div style={{
            fontSize: 'clamp(80px, 13vw, 190px)',
            fontWeight: 900,
            letterSpacing: '-0.03em',
            textTransform: 'uppercase',
            color: 'rgba(0,0,0,0.07)',
            paddingLeft: 48,
            marginBottom: 4,
          }}>TRAIN</div>
          <div style={{
            fontSize: 'clamp(80px, 13vw, 190px)',
            fontWeight: 900,
            letterSpacing: '-0.03em',
            textTransform: 'uppercase',
            color: 'rgba(0,0,0,0.07)',
            paddingLeft: 48,
          }}>TOGETHER</div>
        </div>

        {/* LAYER 2: Athlete photo — bottom-left, IN FRONT of ghost text */}
        <div style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          zIndex: 2,
          height: '92%',
          display: 'flex',
          alignItems: 'flex-end',
        }}>
          <img
            //src="/hero_athlete.png"
            alt="Athlete training"
            style={{
              height: '100%',
              width: 'auto',
              maxWidth: '50vw',
              objectFit: 'contain',
              objectPosition: 'bottom left',
              display: 'block',
              filter: 'grayscale(100%) contrast(1.05)',
            }}
          />
        </div>

        {/* LAYER 3: Copy block — right side */}
        <div style={{
          position: 'absolute',
          right: '6%',
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 3,
          maxWidth: 320,
        }}>
          <p style={{
            fontSize: 14,
            fontWeight: 300,
            fontStyle: 'italic',
            lineHeight: 1.9,
            color: '#555',
            marginBottom: 28,
          }}>
            LiftLink connects workout partners,<br />
            trusted gyms and certified trainers<br />
            through intelligent matching.<br />
            <br />
            Train smarter.<br />
            Stay consistent.<br />
            Grow together.
          </p>
          <Link to="/signup" style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            fontSize: 11, fontWeight: 800, letterSpacing: '0.22em', textTransform: 'uppercase',
            color: '#FC4C02', textDecoration: 'none',
            borderBottom: '1.5px solid #FC4C02', paddingBottom: 2,
          }}>
            Join Now
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

      </section>
      {/* More sections will be added here */}
    </div>
  );
}

export default LandingPage;