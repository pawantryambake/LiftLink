import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../../components/common/Logo';

export function LandingPage() {
  const [scrolled, setScrolled] = useState(false);
  const [activePanel, setActivePanel] = useState(null);
  const [galleryIndex, setGalleryIndex] = useState(0);

  const animFrameRef = useRef(null);

  const handlePanelChange = useCallback((index) => {
    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
    }
    animFrameRef.current = requestAnimationFrame(() => {
      setActivePanel(index);
    });
  }, []);

  useEffect(() => {
    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, []);

  const gallerySlides = [
    {
      id: 'slide-1',
      title: 'FIND YOUR PEOPLE',
      category: 'WORKOUT PARTNERS',
      description: 'Match with people who share your goals, training style and schedule.',
      image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1600&q=90',
      cta: 'FIND PARTNERS',
      link: '/signup'
    },
    {
      id: 'slide-2',
      title: 'FIND YOUR PLACE',
      category: 'VERIFIED GYMS',
      description: 'Discover trusted gyms and fitness spaces that fit your routine.',
      image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1600&q=90',
      cta: 'EXPLORE GYMS',
      link: '/gyms'
    },
    {
      id: 'slide-3',
      title: 'BUILD YOUR PROGRESS',
      category: 'CERTIFIED TRAINERS',
      description: 'Connect with certified trainers who help you train smarter and progress consistently.',
      image: 'https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?auto=format&fit=crop&w=1600&q=90',
      cta: 'MEET TRAINERS',
      link: '/trainers'
    }
  ];

  const prevGallerySlide = () => {
    setGalleryIndex((prev) => (prev - 1 + gallerySlides.length) % gallerySlides.length);
  };

  const nextGallerySlide = () => {
    setGalleryIndex((prev) => (prev + 1) % gallerySlides.length);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const collectiveItems = [
    {
      id: '01',
      title: 'WORKOUT PARTNERS',
      subtitle: 'MATCH BY SPLIT & GOALS',
      description: 'Find dedicated lifters who share your training schedule, target splits, and performance intensity.',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80',
      link: '/signup'
    },
    {
      id: '02',
      title: 'VERIFIED GYMS',
      subtitle: 'VETTED BARBELL CLUBS',
      description: 'Access premier strength facilities, powerlifting hubs, and partner training centers near you.',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80',
      link: '/gyms'
    },
    {
      id: '03',
      title: 'CERTIFIED TRAINERS',
      subtitle: 'EXPERT COACHING',
      description: 'Work with verified strength coaches to optimize your movement patterns and break plateaus.',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&q=80',
      link: '/trainers'
    },
    {
      id: '04',
      title: 'FITNESS COMMUNITY',
      subtitle: 'ATHLETIC CULTURE',
      description: 'Engage in local strength challenges, share workout logs, and join high-performance events.',
      image: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=1200&q=80',
      link: '/signup'
    }
  ];

  return (
    <div style={{
      fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
      background: '#E8E8E6',
      minHeight: '100vh',
    }}>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Fraunces:opsz,wght@9..144,700;9..144,900&family=Inter:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,300;1,400&family=Outfit:wght@400;600;700;800&display=swap');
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

        /* Editorial Image Gallery */
        .editorial-gallery-container {
          display: flex;
          width: 100%;
          gap: 18px;
          align-items: stretch;
          margin-top: 44px;
        }

        .editorial-gallery-card {
          position: relative;
          cursor: pointer;
          flex: 1;
          border-radius: 16px;
          overflow: hidden;
          background: #0D0D0D;
          border: 1px solid rgba(255, 255, 255, 0.08);
          transition: flex 0.35s cubic-bezier(0.2, 0, 0, 1), transform 0.3s cubic-bezier(0.2, 0, 0, 1), border-color 0.3s ease, box-shadow 0.3s ease;
          display: flex;
          flex-direction: column;
          will-change: flex, transform;
          transform: translateZ(0);
          backface-visibility: hidden;
        }

        .editorial-gallery-card-active {
          flex: 2.2;
          border: 1.5px solid rgba(252, 76, 2, 0.65);
          box-shadow: 0 16px 40px -10px rgba(0, 0, 0, 0.5), 0 0 20px rgba(252, 76, 2, 0.15);
          transform: translate3d(0, -4px, 0);
        }

        .editorial-gallery-img {
          width: 100%;
          height: 390px;
          object-fit: cover;
          object-position: center;
          transition: filter 0.35s cubic-bezier(0.2, 0, 0, 1), transform 0.4s cubic-bezier(0.2, 0, 0, 1);
          will-change: filter, transform;
          transform: translateZ(0);
          backface-visibility: hidden;
        }

        .editorial-gallery-card:hover .editorial-gallery-img {
          transform: scale(1.03);
        }

        .active-info-box {
          background: #FFFFFF;
          padding: 22px 24px;
          width: 100%;
          border-top: 1px solid #EAEAEA;
          display: flex;
          flex-direction: column;
          gap: 8px;
          animation: fadeIn 0.4s ease forwards;
        }

        .active-info-tag {
          font-size: 9.5px;
          font-weight: 800;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #FC4C02;
          background: rgba(252, 76, 2, 0.08);
          padding: 4px 10px;
          border: 1px solid rgba(252, 76, 2, 0.25);
          border-radius: 4px;
          width: fit-content;
        }

        .active-info-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #FFF;
          background: #111111;
          padding: 10px 22px;
          border-radius: 100px;
          text-decoration: none;
          width: fit-content;
          margin-top: 6px;
          transition: background 0.25s ease, transform 0.25s ease;
        }
        .active-info-btn:hover {
          background: #FC4C02;
          transform: translateY(-1px);
        }

        @media (hover: none) {
          .editorial-gallery-card {
            transition: none !important;
            will-change: auto !important;
            transform: none !important;
          }
          .editorial-gallery-img {
            transition: none !important;
            will-change: auto !important;
            transform: none !important;
          }
        }

        @media (max-width: 1024px) {
          .section-2-canvas {
            min-height: auto !important;
            padding: 80px 32px !important;
          }
          .section-2-wrapper {
            min-height: 480px !important;
          }
          .editorial-gallery-container {
            flex-wrap: wrap;
          }
          .editorial-gallery-card {
            flex: 1 1 45%;
          }
          .editorial-gallery-img {
            height: 320px;
          }
        }

        @media (max-width: 768px) {
          /* Header Nav */
          .hero-nav-container {
            padding: 14px 20px !important;
            position: absolute !important;
            top: 0 !important;
            left: 0 !important;
            right: 0 !important;
            z-index: 100 !important;
          }

          /* Section 1 Hero Main Container */
          .hero-section-container {
            height: auto !important;
            min-height: auto !important;
            padding-top: 76px !important;
            padding-bottom: 0 !important;
            display: flex !important;
            flex-direction: column !important;
            justify-content: flex-start !important;
            align-items: center !important;
            position: relative !important;
            overflow: hidden !important;
            background: #E8E8E6 !important;
          }

          /* Background Ghost Text "TRAIN TOGETHER" */
          .hero-ghost-text {
            position: absolute !important;
            top: 70px !important;
            left: 50% !important;
            width: 100% !important;
            transform: translateX(-50%) !important;
            text-align: center !important;
            z-index: 1 !important;
            pointer-events: none !important;
          }
          .hero-ghost-text > div {
            font-size: clamp(48px, 15vw, 76px) !important;
            white-space: nowrap !important;
            letter-spacing: -0.01em !important;
            line-height: 0.88 !important;
            text-align: center !important;
          }

          /* Content Card - Positioned in its own dedicated clear area with ZERO athlete collision */
          .hero-content-box {
            position: relative !important;
            top: 0 !important;
            right: 0 !important;
            left: 0 !important;
            bottom: 0 !important;
            transform: none !important;
            z-index: 10 !important;
            width: calc(100% - 32px) !important;
            max-width: 380px !important;
            margin: 12px auto 0 auto !important;
            background: rgba(255, 255, 255, 0.94) !important;
            backdrop-filter: blur(12px) !important;
            padding: 22px 20px !important;
            border-radius: 16px !important;
            border: 1px solid rgba(0, 0, 0, 0.08) !important;
            box-shadow: 0 12px 32px -8px rgba(0, 0, 0, 0.08) !important;
            box-sizing: border-box !important;
          }

          /* Athlete Image - Positioned below the content card in its own dedicated area with ZERO overlap */
          .hero-athlete-box {
            position: relative !important;
            bottom: 0 !important;
            left: 0 !important;
            top: 0 !important;
            right: 0 !important;
            transform: none !important;
            z-index: 5 !important;
            width: 100% !important;
            max-width: 340px !important;
            height: 290px !important;
            margin: 16px auto 0 auto !important;
            display: flex !important;
            justify-content: center !important;
            align-items: flex-end !important;
            pointer-events: none !important;
          }
          .hero-athlete-box img {
            height: 100% !important;
            width: auto !important;
            max-width: 100% !important;
            object-fit: contain !important;
            object-position: bottom center !important;
          }

          /* Section 2 */
          .section-2-canvas {
            padding: 48px 20px 40px 20px !important;
            min-height: auto !important;
          }
          .section-2-wrapper {
            display: flex !important;
            flex-direction: column !important;
            min-height: auto !important;
          }
          .section-2-headline {
            position: relative !important;
            top: 0 !important;
            left: 0 !important;
            font-size: clamp(36px, 9vw, 56px) !important;
            max-width: 100% !important;
            margin-bottom: 16px !important;
          }
          .section-2-frame {
            position: relative !important;
            top: 0 !important;
            left: 0 !important;
            width: 100% !important;
            height: auto !important;
            margin-top: 0 !important;
            padding: 20px !important;
          }
          .section-2-copy-box {
            position: relative !important;
            top: 0 !important;
            left: 0 !important;
            width: 100% !important;
          }
          .section-2-athlete-container {
            position: relative !important;
            bottom: 0 !important;
            right: 0 !important;
            width: 100% !important;
            height: 240px !important;
            margin-top: 16px !important;
          }

          /* Section 3 */
          .collective-section-container {
            padding: 48px 20px 40px 20px !important;
          }
          .editorial-gallery-container {
            flex-direction: column !important;
            margin-top: 24px !important;
          }
          .editorial-gallery-card {
            flex: none !important;
            width: 100% !important;
          }
          .editorial-gallery-img {
            height: 240px !important;
          }

          /* Section 4 */
          .editorial-gallery-section {
            padding: 48px 0 100px 0 !important;
            min-height: auto !important;
          }
          @media (max-width: 1024px) {
            .section-4-grid {
              grid-template-columns: repeat(2, 1fr) !important;
              gap: 28px !important;
            }
          }
          @media (max-width: 768px) {
            .section-4-grid {
              grid-template-columns: 1fr !important;
              gap: 24px !important;
              padding: 0 20px !important;
            }
            .section-4-card {
              margin-top: 0 !important;
            }
          }

          /* Section 5 */
          .community-fullscreen-section {
            height: auto !important;
            min-height: 100vh !important;
            padding: 32px 20px 40px 20px !important;
            gap: 40px !important;
          }
          .section-5-header {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 16px !important;
          }
          .section-5-cta-group {
            width: 100% !important;
            justify-content: flex-start !important;
          }

          /* Section 6 */
          .brand-manifesto-section {
            height: auto !important;
            min-height: 100vh !important;
            padding: 48px 20px 36px 20px !important;
            gap: 36px !important;
          }
          .manifesto-nav-footer {
            flex-direction: column !important;
            gap: 16px !important;
            text-align: center !important;
          }
          .nav-links-desktop {
            display: none !important;
          }
        }
      `}</style>

      {/* ── NAVBAR ─────────────────────────────── */}
      <nav className="hero-nav-container" style={{
        position: 'absolute',
        top: 0, left: 0, right: 0,
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '28px 56px',
        background: 'transparent',
      }}>
        {/* Premium Editorial Brand Logo */}
        <Link to="/" style={{ textDecoration: 'none' }}>
          <Logo size="md" />
        </Link>

        {/* Nav links */}
        <div className="nav-links-desktop" style={{ display: 'flex', gap: 44 }}>
          {[['About', '/about'], ['Trainers', '/trainers'], ['Gyms', '/gyms'], ['Community', '/community']].map(([label, path]) => (
            <Link key={label} to={path} className="nav-item">{label}</Link>
          ))}
        </div>

        {/* Right CTA */}
        <Link to="/login" className="nav-item" style={{ color: '#FC4C02' }}>
          Get Started
        </Link>
      </nav>

      {/* ── SECTION 1: HERO (UNTOUCHED & EXACT) ────────────────── */}
      <section className="hero-section-container" style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        minHeight: 580,
        overflow: 'hidden',
        background: '#E8E8E6',
      }}>

        {/* LAYER 1 — Ghost headline text */}
        <div className="hero-ghost-text" style={{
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
        <div className="hero-athlete-box" style={{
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
          className="hero-content-box"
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

          <Link to="/login" className="read-more-link">
            JOIN NOW
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2.5"
              strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

      </section>

      {/* ── SECTION 2: LIGHT EDITORIAL COMPOSITION ────── */}
      <section className="section-2-canvas" style={{
        width: '100%',
        minHeight: '88vh',
        padding: '120px 64px 100px 64px',
        background: '#FFFFFF',
        position: 'relative',
        boxSizing: 'border-box',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}>
        <div className="section-2-wrapper" style={{
          position: 'relative',
          width: '100%',
          maxWidth: 1280,
          margin: '0 auto',
          minHeight: 520,
        }}>

          {/* 1. Background Signature LiftLink Orange Frame (zIndex 1 - Shifted slightly right to frame copy & overlap athlete) */}
          <div className="section-2-frame" style={{
            position: 'absolute',
            top: 60,
            left: 320,
            width: 440,
            height: 400,
            border: '3px solid #FC4C02',
            zIndex: 1,
            boxSizing: 'border-box',
            background: 'transparent',
            pointerEvents: 'none',
          }} />

          {/* 2. Large Bold Headline (zIndex 10 - Displays on top of orange box) */}
          <h2 className="section-2-headline" style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: 'clamp(42px, 7vw, 100px)',
            lineHeight: 1,
            letterSpacing: '0.03em',
            color: '#111111ff',
            textTransform: 'uppercase',
            margin: 0,
            position: 'absolute',
            top: -10,
            left: 5,
            zIndex: 10,
            maxWidth: 750,
          }}>
            FITNESS IS<br />
            BETTER TOGETHER.
          </h2>

          {/* 3. Editorial Description Copy & CTA Link (zIndex 10 - Lower position inside orange box) */}
          <div className="section-2-copy-box" style={{
            position: 'absolute',
            top: 260,
            left: 340,
            width: 368,
            zIndex: 10,
            display: 'flex',
            flexDirection: 'column',
            gap: 28,
          }}>
            <p style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 14.5,
              fontWeight: 300,
              fontStyle: 'italic',
              lineHeight: 1.75,
              color: '#333333',
              margin: 0,
            }}>
              Finding the right people, the right place and the right guidance shouldn't feel difficult. LiftLink connects workout partners, verified gyms and certified trainers in one connected fitness experience.
            </p>

            <Link to="/signup" className="read-more-link" style={{
              color: '#FC4C02',
              borderBottomColor: '#FC4C02',
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: '0.25em',
              width: 'fit-content',
            }}>
              <span>EXPLORE LIFTLINK</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          {/* 4. High-Resolution Female Athlete Planking Cutout (User's gym_girl.png transparent PNG - zIndex 15) */}
          <div className="section-2-athlete-container" style={{
            position: 'absolute',
            bottom: -20,
            right: 0,
            width: 700,
            height: 450,
            zIndex: 15,
            pointerEvents: 'none',
          }}>
            {/* Natural Contact Floor Radial Shadow (Generously Spread LiftLink Orange Glow) */}
            <div style={{
              position: 'absolute',
              bottom: 4,
              right: '-2%',
              width: '96%',
              height: 75,
              background: 'radial-gradient(ellipse at center, rgba(252, 76, 2, 0.40) 0%, rgba(252, 76, 2, 0.20) 38%, rgba(252, 76, 2, 0.08) 64%, transparent 88%)',
              borderRadius: '50%',
              transform: 'scaleY(0.4)',
              zIndex: 7,
              pointerEvents: 'none',
              filter: 'blur(10px)',
            }} />

            {/* User Uploaded gym_girl.png Transparent Cutout (1242x864 HD) */}
            <img
              src="/gym_girl_transparent_final.png"
              alt="Female athlete planking transparent cutout"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                objectPosition: 'bottom right',
                position: 'relative',
                zIndex: 15,
                pointerEvents: 'none',
              }}
            />
          </div>

        </div>
      </section>

      {/* ── SECTION 3: YOUR FITNESS, CONNECTED ────── */}
      <section
        className="collective-section-container"
        style={{
          width: '100%',
          padding: '96px 56px 84px 56px',
          background: '#1F1F1F',
          position: 'relative',
          boxSizing: 'border-box',
          contain: 'layout style paint',
        }}
      >
        <div style={{
          width: '100%',
          maxWidth: 1360,
          margin: '0 auto',
        }}>

          {/* 10/10 Refined Editorial Header */}
          <div style={{
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 12,
          }}>
            <h2 style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 'clamp(40px, 5.2vw, 82px)',
              lineHeight: 0.88,
              letterSpacing: '0.03em',
              color: '#FFFFFF',
              textTransform: 'uppercase',
              margin: 0,
            }}>
              YOUR FITNESS, CONNECTED.
            </h2>

            <p style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 'clamp(13px, 1.1vw, 15.5px)',
              fontWeight: 300,
              fontStyle: 'italic',
              lineHeight: 1.65,
              color: 'rgba(255, 255, 255, 0.68)',
              maxWidth: 640,
              margin: 0,
            }}>
              Team of certified coaches, verified gym hubs, and ideal workout partners always here to guide and support your individual athletic progress.
            </p>
          </div>

          {/* Side-by-Side Photography Cards (Hover active only, default quiet when cursor leaves) */}
          <div
            className="editorial-gallery-container"
            onMouseLeave={() => handlePanelChange(null)}
          >
            {collectiveItems.map((item, idx) => {
              const isActive = activePanel === idx;

              return (
                <div
                  key={item.id}
                  className={`editorial-gallery-card ${isActive ? 'editorial-gallery-card-active' : ''}`}
                  onMouseEnter={() => handlePanelChange(idx)}
                  onClick={() => handlePanelChange(idx)}
                >
                  {/* Photography: Full Vivid Color when Active, Calm Monochromatic when Inactive */}
                  <img
                    src={item.image}
                    alt={item.title}
                    className="editorial-gallery-img"
                    style={{
                      filter: isActive
                        ? 'grayscale(0%) contrast(108%) brightness(98%)'
                        : 'grayscale(100%) contrast(98%) brightness(65%)',
                    }}
                  />

                  {/* Active Card Bottom White Info Panel with 10/10 Magazine Editorial Typography */}
                  {isActive ? (
                    <div className="active-info-box">
                      <h3 style={{
                        fontFamily: "'Bebas Neue', sans-serif",
                        fontSize: 28,
                        letterSpacing: '0.05em',
                        color: '#111111',
                        lineHeight: 0.95,
                        textTransform: 'uppercase',
                        margin: 0,
                      }}>
                        {item.title}
                      </h3>

                      <span className="active-info-tag">
                        {item.subtitle}
                      </span>

                      <p style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: 13,
                        fontWeight: 300,
                        lineHeight: 1.6,
                        color: '#555555',
                        margin: '2px 0 0 0',
                      }}>
                        {item.description}
                      </p>

                      <Link to={item.link} className="active-info-btn">
                        <span>EXPLORE</span>
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                      </Link>
                    </div>
                  ) : (
                    /* Inactive Card Bottom Overlay Label */
                    <div style={{
                      position: 'absolute',
                      bottom: 20,
                      left: 20,
                      right: 20,
                      zIndex: 10,
                    }}>
                      <span style={{
                        fontFamily: "'Bebas Neue', sans-serif",
                        fontSize: 22,
                        letterSpacing: '0.06em',
                        color: 'rgba(255,255,255,0.85)',
                        lineHeight: 1,
                        textTransform: 'uppercase',
                      }}>
                        {item.title}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ── SECTION 4: ONE PLATFORM. THREE WAYS TO MOVE. ────── */}
      <section className="editorial-gallery-section" style={{
        width: '100%',
        minHeight: '88vh',
        padding: '96px 0 100px 0',
        background: '#F9F9F7',
        position: 'relative',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        contain: 'layout style paint',
      }}>

        {/* TOP CENTER CONTENT */}
        <div style={{
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 12,
          padding: '0 24px',
          maxWidth: 880,
          marginBottom: 48,
        }}>
          {/* Subtle Orange Accent Bar */}
          <div style={{ width: 40, height: 2, background: '#FC4C02', marginBottom: 2 }} />

          {/* Main Heading */}
          <h2 style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: 'clamp(44px, 5.5vw, 86px)',
            lineHeight: 0.9,
            letterSpacing: '0.03em',
            color: '#111111',
            textTransform: 'uppercase',
            margin: 0,
          }}>
            ONE PLATFORM. THREE WAYS TO MOVE.
          </h2>

          {/* Supporting Text */}
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 'clamp(14px, 1.15vw, 17px)',
            fontWeight: 300,
            fontStyle: 'italic',
            lineHeight: 1.6,
            color: '#555555',
            margin: 0,
          }}>
            Find your people. Discover your place. Build your progress.
          </p>
        </div>

        {/* 3-CARD FEATURE SHOWCASE */}
        <div className="section-4-grid" style={{
          position: 'relative',
          width: '100%',
          maxWidth: 1320,
          margin: '0 auto',
          padding: '0 32px',
          boxSizing: 'border-box',
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 36,
          alignItems: 'stretch',
        }}>

          {gallerySlides.map((slide) => {
            return (
              <div
                key={slide.id}
                className="section-4-card"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 20,
                  height: '100%',
                  marginTop: 0,
                  transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                {/* Feature Card Image Box */}
                <div style={{
                  position: 'relative',
                  width: '100%',
                  height: 380,
                  overflow: 'hidden',
                  borderRadius: 14,
                  background: '#111111',
                  boxShadow: '0 16px 36px -12px rgba(0, 0, 0, 0.10)',
                  flexShrink: 0,
                }}>
                  <img
                    src={slide.image}
                    alt={slide.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center',
                      filter: 'brightness(94%) contrast(105%)',
                      transition: 'transform 0.5s ease',
                    }}
                  />
                </div>

                {/* Card Editorial Info */}
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  flex: 1,
                  gap: 16,
                  padding: '0 4px',
                }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <h3 style={{
                      fontFamily: "'Bebas Neue', sans-serif",
                      fontSize: 32,
                      letterSpacing: '0.04em',
                      color: '#111111',
                      lineHeight: 0.95,
                      textTransform: 'uppercase',
                      margin: 0,
                    }}>
                      {slide.title}
                    </h3>

                    <p style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 14,
                      fontWeight: 300,
                      lineHeight: 1.65,
                      color: '#555555',
                      margin: 0,
                      maxWidth: 360,
                    }}>
                      {slide.description}
                    </p>
                  </div>

                  <Link to={slide.link} className="read-more-link" style={{ marginTop: 6, width: 'fit-content' }}>
                    <span>{slide.cta} →</span>
                  </Link>
                </div>

              </div>
            );
          })}
        </div>

      </section>

      {/* ── SECTION 5: EXHIBITION WARM BURNT ORANGE-RED DUOTONE CAMPAIGN ────── */}
      <section className="community-fullscreen-section" style={{
        width: '100%',
        height: '100vh',
        minHeight: '100vh',
        position: 'relative',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '48px 64px 56px 64px',
        overflow: 'hidden',
        background: '#B82808',
        contain: 'layout style paint',
      }}>
        {/* Full-Bleed Photographic Background (Grayscale converted into warm orange-red duotone) */}
        <img
          src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=2000&q=90"
          alt="Diverse athletes training together in community"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            filter: 'grayscale(100%) contrast(140%) brightness(68%)',
            zIndex: 1,
            transition: 'transform 10s ease',
          }}
        />

        {/* Warm Burnt Orange-Red Multiply Overlay Tint */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(135deg, rgba(184, 40, 8, 0.92) 0%, rgba(145, 28, 4, 0.88) 50%, rgba(85, 12, 2, 0.94) 100%)',
          mixBlendMode: 'multiply',
          zIndex: 2,
          pointerEvents: 'none',
        }} />

        {/* Additional Subtle Vignette Gradient Overlay */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 30% 60%, rgba(200, 48, 12, 0.4) 0%, rgba(25, 4, 1, 0.75) 100%)',
          zIndex: 3,
          pointerEvents: 'none',
        }} />

        {/* TOP BAR / METADATA HEADER */}
        <div className="section-5-header" style={{
          position: 'relative',
          zIndex: 10,
          width: '100%',
          maxWidth: 1360,
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <span style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 11.5,
            fontWeight: 700,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: '#FAD4D4',
          }}>
            LiftLink Community
          </span>

          <div className="section-5-cta-group" style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}>
            <Link to="/login" className="exhibition-btn-primary" style={{
              background: '#FFFFFF',
              color: '#111111',
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              padding: '10px 24px',
              borderRadius: 6,
              textDecoration: 'none',
              transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
              boxShadow: '0 4px 14px rgba(0, 0, 0, 0.18)',
            }}>
              Join Community
            </Link>
            <Link to="/gyms" className="exhibition-btn-secondary" style={{
              background: 'rgba(255, 255, 255, 0.12)',
              border: '1px solid rgba(255, 255, 255, 0.32)',
              color: '#FFFFFF',
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              padding: '10px 24px',
              borderRadius: 6,
              textDecoration: 'none',
              transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
            }}>
              Explore Gyms
            </Link>
          </div>
        </div>

        {/* MAIN EXHIBITION HEADLINE COMPOSITION (BOTTOM LEFT) */}
        <div style={{
          position: 'relative',
          zIndex: 10,
          width: '100%',
          maxWidth: 1360,
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
        }}>
          {/* Exhibition Date Tag */}
          <div style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 12,
            fontWeight: 600,
            color: '#FAD4D4',
            lineHeight: 1.4,
            letterSpacing: '0.04em',
          }}>
            FIND YOUR FITNESS CIRCLE
          </div>

          {/* Exhibition Massive Headline */}
          <h2 style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 'clamp(52px, 7vw, 112px)',
            fontWeight: 800,
            lineHeight: 0.92,
            letterSpacing: '-0.03em',
            color: '#FAD4D4',
            margin: 0,
            maxWidth: 1100,
          }}>
            You Don't Have To Train Alone
          </h2>

          {/* Exhibition Subtitle Copy */}
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 'clamp(14px, 1.2vw, 18px)',
            fontWeight: 400,
            lineHeight: 1.6,
            color: 'rgba(250, 212, 212, 0.88)',
            margin: '12px 0 0 0',
            maxWidth: 580,
          }}>
            The right people can change the way you train. Find workout partners, trusted places and expert guidance that keep you moving forward.
          </p>
        </div>

      </section>

      {/* ── SECTION 6: 100% FULL SCREEN BRAND MANIFESTO PAGE (OTHERKIND FONT STYLE) ────── */}
      <section className="brand-manifesto-section" style={{
        width: '100%',
        height: '100vh',
        minHeight: '100vh',
        position: 'relative',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '72px 64px 44px 64px',
        overflow: 'hidden',
        background: '#F7F7F5',
        contain: 'layout style paint',
      }}>
        {/* TOP / CENTER: HUGE 'OTHERKIND' HEAVY ROUNDED SERIF DISPLAY TYPOGRAPHY */}
        <div style={{
          width: '100%',
          maxWidth: 1360,
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          paddingTop: 12,
        }}>
          <h2 style={{
            fontFamily: "'Fraunces', Georgia, serif",
            fontSize: 'clamp(88px, 15vw, 250px)',
            fontWeight: 900,
            lineHeight: 0.88,
            letterSpacing: '-0.035em',
            color: '#111111',
            margin: 0,
            textAlign: 'center',
          }}>
            Liftlink<span style={{ color: '#ff5a1f' }}>.</span>
          </h2>
        </div>

        {/* MIDDLE: NARROW MANIFESTO TEXT BLOCK MATCHING REFERENCE LAYOUT */}
        <div style={{
          width: '100%',
          maxWidth: 580,
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: 14,
        }}>
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 'clamp(14px, 1.15vw, 17px)',
            fontWeight: 400,
            lineHeight: 1.6,
            color: '#222222',
            margin: 0,
          }}>
            LiftLink is a craft-led strength & fitness platform that connects the people, places and guidance behind better training.
          </p>

          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 'clamp(13px, 1vw, 15px)',
            fontWeight: 300,
            lineHeight: 1.65,
            color: '#666666',
            margin: 0,
          }}>
            Find the right workout partner, discover verified gyms, and build consistency with certified coaches who keep you moving.
          </p>
        </div>

        {/* BOTTOM: MINIMALIST CORNER DETAILS & CENTER NAVIGATION */}
        <div className="manifesto-nav-footer" style={{
          width: '100%',
          maxWidth: 1360,
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingTop: 24,
          borderTop: '1px solid rgba(0, 0, 0, 0.08)',
        }}>
          {/* Bottom Left Detail */}
          <span style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: '#777777',
          }}>
            LINKED BY STRENGTH
          </span>

          {/* Minimal Horizontal Navigation */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            fontFamily: "'Inter', sans-serif",
            fontSize: 10.5,
            fontWeight: 600,
            letterSpacing: '0.26em',

          }}>
            <Link to="/login" style={{ color: '#222222', textDecoration: 'none' }}>Partners</Link>
            <span style={{ color: '#CCCCCC' }}></span>
            <Link to="/gyms" style={{ color: '#222222', textDecoration: 'none' }}>Gyms</Link>
            <span style={{ color: '#CCCCCC' }}></span>
            <Link to="/trainers" style={{ color: '#222222', textDecoration: 'none' }}>Trainers</Link>
            <span style={{ color: '#CCCCCC' }}></span>
            <Link to="/login" style={{ color: '#222222', textDecoration: 'none' }}>Community</Link>
          </div>

          {/* Bottom Right Detail */}
          <span style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: '#777777',
          }}>
            PUNE, INDIA
          </span>
        </div>

      </section>

    </div>
  );
}

export default LandingPage;
