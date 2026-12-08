'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

interface ShowcaseItem {
  id: string;
  navLabel: string;
  badgeTitle: string;
  badgeSub: string;
  title: string;
  description: string;
  ctaText: string;
  ctaHref: string;
  gradient: string;
  accentColor: string;
}

const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'digital-core',
    navLabel: 'Technorika Core',
    badgeTitle: 'Technorika',
    badgeSub: 'Core Platform',
    title: 'Enterprise intelligence runs on unified core systems',
    description:
      'Everything your business runs on — web platforms, APIs, data, and workflows — connected from the start with security and performance built in.',
    ctaText: 'Explore Digital Solutions',
    ctaHref: '/it-services',
    gradient: 'linear-gradient(135deg, #001c64 0%, #0042c2 55%, #0066ff 100%)',
    accentColor: '#38bdf8',
  },
  {
    id: 'web-engineering',
    navLabel: 'Web Engineering',
    badgeTitle: 'Web Studio',
    badgeSub: 'Next.js & Cloud',
    title: 'High-performance web platforms built to scale',
    description:
      'From enterprise portals and custom SaaS dashboards to headless e-commerce, we engineer fast, resilient web applications tailored to your workflow.',
    ctaText: 'Explore Web Development',
    ctaHref: '/web-development',
    gradient: 'linear-gradient(135deg, #061852 0%, #103299 55%, #1d4ed8 100%)',
    accentColor: '#60a5fa',
  },
  {
    id: 'mobile-apps',
    navLabel: 'Mobile & Apps',
    badgeTitle: 'Mobile Lab',
    badgeSub: 'iOS & Android',
    title: 'Deploy seamless mobile apps users rely on daily',
    description:
      'Native and cross-platform mobile experiences crafted for speed, offline reliability, and intuitive user journeys across every device.',
    ctaText: 'Explore App Development',
    ctaHref: '/app-development',
    gradient: 'linear-gradient(135deg, #032d60 0%, #0154b8 55%, #0284c7 100%)',
    accentColor: '#22d3ee',
  },
  {
    id: 'ui-ux-design',
    navLabel: 'UI/UX & Brand',
    badgeTitle: 'Design Studio',
    badgeSub: 'Product & Brand',
    title: 'Ground every product in clarity and modern design',
    description:
      'Research-backed interfaces, interactive prototypes, and cohesive design systems that turn complex business workflows into effortless experiences.',
    ctaText: 'Explore UI/UX Design',
    ctaHref: '/ui-ux-design',
    gradient: 'linear-gradient(135deg, #053631 0%, #0b5d51 55%, #0d9488 100%)',
    accentColor: '#34d399',
  },
  {
    id: 'ai-growth',
    navLabel: 'AI & Growth',
    badgeTitle: 'Growth & AI',
    badgeSub: 'Automation & SEO',
    title: 'Give every team complete business context & reach',
    description:
      'Connect analytics, AI-powered automation, and technical SEO to streamline operations and accelerate qualified customer acquisition.',
    ctaText: 'Explore SEO & Growth',
    ctaHref: '/seo',
    gradient: 'linear-gradient(135deg, #24145e 0%, #3b2896 55%, #5b45d6 100%)',
    accentColor: '#a78bfa',
  },
];

function CardVisual({ index }: { index: number }) {
  if (index === 0) {
    const layers = [
      { name: 'AI & Automation', sub: 'Smart Workflows', bg: 'linear-gradient(90deg, #1d4ed8, #2563eb)' },
      { name: 'Web & API Layer', sub: 'Next.js & Microservices', bg: 'linear-gradient(90deg, #0d9488, #14b8a6)' },
      { name: 'Mobile Experience', sub: 'iOS, Android & PWA', bg: 'linear-gradient(90deg, #9d174d, #db2777)' },
      { name: 'Cloud & Data Core', sub: 'Unified Infrastructure', bg: 'linear-gradient(90deg, #5b21b6, #7c3aed)' },
    ];
    return (
      <div className="d-flex flex-column gap-2" style={{ maxWidth: '380px', width: '100%' }}>
        {layers.map((layer) => (
          <div
            key={layer.name}
            className="d-flex align-items-center justify-content-between px-3 py-2"
            style={{
              background: layer.bg,
              borderRadius: '10px',
              border: '1px solid rgba(255,255,255,0.25)',
              boxShadow: '0 8px 20px rgba(0,0,0,0.22)',
            }}
          >
            <span style={{ color: '#fff', fontWeight: 700, fontSize: '14px' }}>{layer.name}</span>
            <span style={{ color: 'rgba(255,255,255,0.85)', fontSize: '12px' }}>{layer.sub}</span>
          </div>
        ))}
      </div>
    );
  }

  if (index === 1) {
    const tiles = [
      { label: 'Next.js', icon: 'fas fa-bolt', color: '#38bdf8' },
      { label: 'Cloud APIs', icon: 'fas fa-cloud', color: '#fbbf24' },
      { label: 'E-Commerce', icon: 'fas fa-shopping-bag', color: '#34d399' },
      { label: 'Edge CDN', icon: 'fas fa-globe', color: '#f472b6' },
    ];
    return (
      <div className="d-grid" style={{ gridTemplateColumns: 'repeat(2, minmax(120px, 1fr))', gap: '12px', maxWidth: '340px', width: '100%' }}>
        {tiles.map((tile) => (
          <div
            key={tile.label}
            className="p-3 d-flex flex-column align-items-center justify-content-center text-center"
            style={{
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.2)',
              borderRadius: '14px',
              backdropFilter: 'blur(8px)',
            }}
          >
            <i className={tile.icon} style={{ fontSize: '22px', color: tile.color, marginBottom: '8px' }}></i>
            <span style={{ color: '#fff', fontSize: '13px', fontWeight: 600 }}>{tile.label}</span>
          </div>
        ))}
      </div>
    );
  }

  if (index === 2) {
    return (
      <div
        className="p-3"
        style={{
          background: 'rgba(255,255,255,0.1)',
          border: '1px solid rgba(255,255,255,0.22)',
          borderRadius: '16px',
          maxWidth: '360px',
          width: '100%',
          backdropFilter: 'blur(8px)',
        }}
      >
        <div className="d-flex flex-column gap-2">
          <div className="p-2 px-3 align-self-end" style={{ background: '#ffffff', color: '#0f172a', borderRadius: '12px', fontSize: '12px', maxWidth: '85%' }}>
            Can we launch our iOS &amp; Android app with real-time order sync?
          </div>
          <div className="p-2 px-3 align-self-start" style={{ background: 'rgba(15, 23, 42, 0.55)', color: '#ffffff', borderRadius: '12px', fontSize: '12px', maxWidth: '85%' }}>
            Yes! Built with unified APIs, push alerts, and 99.9% uptime.
          </div>
          <div className="p-2 px-3 align-self-end" style={{ background: '#ffffff', color: '#0f172a', borderRadius: '12px', fontSize: '12px', fontWeight: 600 }}>
            Let&apos;s ship it!
          </div>
        </div>
      </div>
    );
  }

  if (index === 3) {
    return (
      <div
        className="p-3"
        style={{
          background: 'rgba(255,255,255,0.1)',
          border: '1px solid rgba(255,255,255,0.22)',
          borderRadius: '16px',
          maxWidth: '350px',
          width: '100%',
          backdropFilter: 'blur(8px)',
        }}
      >
        <div className="d-flex align-items-center justify-content-between mb-3">
          <span style={{ color: '#fff', fontWeight: 700, fontSize: '14px' }}>Design System Tokens</span>
          <span style={{ background: '#34d399', color: '#053631', fontSize: '11px', fontWeight: 700, padding: '2px 8px', borderRadius: '999px' }}>WCAG AA</span>
        </div>
        <div className="d-flex gap-2 mb-3">
          {['#086AD8', '#34d399', '#fbbf24', '#ffffff'].map((hex) => (
            <div key={hex} style={{ flex: 1, height: '32px', borderRadius: '8px', background: hex, border: '1px solid rgba(255,255,255,0.3)' }} />
          ))}
        </div>
        <div className="d-flex justify-content-between align-items-center" style={{ color: 'rgba(255,255,255,0.85)', fontSize: '12px' }}>
          <span>Interactive Prototypes</span>
          <span>Figma → Production</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className="p-3"
      style={{
        background: '#ffffff',
        color: '#0f172a',
        borderRadius: '16px',
        maxWidth: '350px',
        width: '100%',
        boxShadow: '0 16px 36px rgba(0,0,0,0.22)',
      }}
    >
      <div className="d-flex align-items-center justify-content-between mb-2">
        <span style={{ fontWeight: 700, fontSize: '14px', color: '#032d60' }}>Growth &amp; AI Insights</span>
        <span style={{ fontSize: '11px', fontWeight: 700, color: '#086AD8', background: '#eff6ff', padding: '3px 8px', borderRadius: '999px' }}>Live</span>
      </div>
      <div className="p-2 px-3 mb-2" style={{ background: '#f8fafc', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
        <div style={{ fontSize: '11px', color: '#64748b' }}>Organic &amp; Conversion Lift</div>
        <div style={{ fontSize: '20px', fontWeight: 800, color: '#032d60' }}>+148% YoY</div>
      </div>
      <div className="d-flex justify-content-between" style={{ fontSize: '12px', color: '#475569' }}>
        <span>AI Workflows Active</span>
        <strong style={{ color: '#16a34a' }}>99.4% Automated</strong>
      </div>
    </div>
  );
}

export default function StickyShowcaseSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showSidebar, setShowSidebar] = useState(false);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardsWrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId = 0;

    const handleScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        let currentActive = 0;
        cardRefs.current.forEach((card, idx) => {
          if (!card) return;
          const rect = card.getBoundingClientRect();
          const stickyTop = 84 + idx * 52;
          if (rect.top <= stickyTop + 140) {
            currentActive = idx;
          }
        });
        setActiveIndex(currentActive);

        const firstCard = cardRefs.current[0];
        const wrap = cardsWrapRef.current;
        if (firstCard && wrap) {
          const firstRect = firstCard.getBoundingClientRect();
          const wrapRect = wrap.getBoundingClientRect();
          // Appear once user scrolls down into the cards; disappear at the end of the stack
          const enteredCards = firstRect.top <= 200;
          const beforeEnd = wrapRect.bottom >= 540;
          setShowSidebar(enteredCards && beforeEnd);
        }
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const scrollToCard = (idx: number) => {
    const card = cardRefs.current[idx];
    if (!card) return;
    const y = card.getBoundingClientRect().top + window.scrollY - (84 + idx * 52);
    window.scrollTo({ top: y, behavior: 'smooth' });
  };

  return (
    <section className="sf-stack-section">
      <div className="container-fluide">
        {/* Section Header */}
        <div className="row justify-content-center text-center mb-5">
          <div className="col-lg-9">
            <h2 className="sf-stack-heading mb-3">
              Technorika powers the <br />
              <span>Digital &amp; AI Enterprise</span>
            </h2>
            <p className="sf-stack-subtitle mx-auto mb-0">
              From custom web platforms and mobile apps to AI automation and cloud systems — everything is connected, scalable, and engineered to drive measurable growth.
            </p>
          </div>
        </div>

        {/* Sticky Sidebar + Stacking Cards Layout */}
        <div className="row align-items-start">
          {/* Left Sticky Nav (appears when cards enter, disappears at the end) */}
          <div className={`col-lg-2 d-none d-lg-block sf-stack-sidebar ${showSidebar ? 'is-visible' : ''}`}>
            <ul className="list-unstyled m-0 p-0 d-flex flex-column gap-2">
              {SHOWCASE_ITEMS.map((item, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => scrollToCard(idx)}
                      className={`sf-stack-nav-btn ${isActive ? 'is-active' : ''}`}
                    >
                      <span
                        className="sf-stack-nav-dot"
                        style={{ backgroundColor: isActive ? '#086AD8' : 'rgba(3, 45, 96, 0.28)' }}
                      />
                      <span>{item.navLabel}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right Stacking Cards */}
          <div className="col-lg-9">
            <div ref={cardsWrapRef} className="sf-stack-cards-wrap">
              {SHOWCASE_ITEMS.map((item, idx) => {
                const stickyTop = 84 + idx * 52;
                const behindCount = Math.max(0, activeIndex - idx);
                const scale = Math.max(0.9, 1 - behindCount * 0.025);

                return (
                  <div
                    key={item.id}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    className="sf-stack-card"
                    style={{
                      top: `${stickyTop}px`,
                      background: item.gradient,
                      transform: `scale(${scale})`,
                      zIndex: idx + 1,
                    }}
                  >
                    {/* Top Peek Bar (visible when stacked behind newer cards) */}
                    <div className="sf-stack-card-topbar d-flex align-items-center justify-content-between">
                      <span className="sf-stack-card-peek-title">{item.title}</span>
                      <div className="d-flex align-items-center gap-2 text-end">
                        <div>
                          <div style={{ fontSize: '13px', fontWeight: 700, color: '#ffffff', lineHeight: 1.1 }}>
                            {item.badgeTitle}
                          </div>
                          <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.75)' }}>
                            {item.badgeSub}
                          </div>
                        </div>
                        <span
                          className="d-inline-flex align-items-center justify-content-center"
                          style={{
                            width: '32px',
                            height: '32px',
                            borderRadius: '10px',
                            background: 'rgba(255,255,255,0.16)',
                            color: item.accentColor,
                          }}
                        >
                          <i className="fas fa-layer-group"></i>
                        </span>
                      </div>
                    </div>

                    {/* Main Card Body */}
                    <div className="row align-items-center g-4 mt-2 flex-grow-1">
                      <div className="col-md-6 text-start">
                        <h3 className="sf-stack-card-title mb-3">{item.title}</h3>
                        <p className="sf-stack-card-desc mb-4">{item.description}</p>
                        <Link href={item.ctaHref} className="sf-stack-card-cta">
                          <span>{item.ctaText}</span>
                          <i className="fas fa-arrow-up-right-from-square ms-2" style={{ fontSize: '12px' }}></i>
                        </Link>
                      </div>
                      <div className="col-md-6 d-flex justify-content-md-end justify-content-center">
                        <CardVisual index={idx} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
