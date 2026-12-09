'use client';

import React from 'react';

export default function OurStatsBentoSection() {
  return (
    <section className="our-stats-bento-section">
      <div className="container">
        {/* Centered Header */}
        <div className="row justify-content-center text-center mb-5">
          <div className="col-lg-9">
            <span className="our-stats-pill mb-3">Our Stats</span>
            <h2 className="our-stats-heading mb-0">
              A Company Driven by Employee Satisfaction <br className="d-none d-md-inline" />
              and Customer Success
            </h2>
          </div>
        </div>

        {/* 5-Card Bento Grid */}
        <div className="row g-3 g-lg-4 align-items-stretch">
          {/* Left Tall Card: 55+ Awards */}
          <div className="col-lg-4">
            <div className="our-stats-card our-stats-card--tall h-100">
              <div className="text-start">
                <div className="our-stats-num">55+</div>
                <div className="our-stats-lbl">
                  Global Recognitions and Awards <br /> Earned
                </div>
              </div>

              <div className="our-stats-trophy-stage mt-auto">
                {/* Left tilted certificate card */}
                <div className="our-stats-cert-card">
                  <div style={{ fontSize: '8px', fontWeight: 700, color: '#64748b' }}>TECH TIMES</div>
                  <div style={{ fontSize: '10px', fontWeight: 800, color: '#032d60', lineHeight: 1.1 }}>GROWTH CHAMPIONS</div>
                  <div style={{ fontSize: '9px', fontWeight: 700, color: '#086AD8' }}>2026</div>
                </div>

                {/* Top-right Clutch hexagon badge */}
                <div className="our-stats-clutch-hex">
                  <div style={{ fontSize: '7px', fontWeight: 700, color: '#475569' }}>TOP AGENCY</div>
                  <div style={{ fontSize: '11px', fontWeight: 900, color: '#ffffff', background: '#032d60', padding: '1px 8px', borderRadius: '4px', margin: '2px 0' }}>
                    Clutch
                  </div>
                  <div style={{ fontSize: '7px', fontWeight: 700, color: '#086AD8' }}>2026</div>
                </div>

                {/* Center Gold Trophy SVG */}
                <svg width="136" height="156" viewBox="0 0 136 156" fill="none" style={{ position: 'relative', zIndex: 2 }} aria-hidden="true">
                  <defs>
                    <linearGradient id="trophyGold" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#fde68a" />
                      <stop offset="50%" stopColor="#f59e0b" />
                      <stop offset="100%" stopColor="#b45309" />
                    </linearGradient>
                  </defs>
                  {/* Pedestal */}
                  <polygon points="36,120 100,120 112,152 24,152" fill="#e2e8f0" />
                  <rect x="44" y="106" width="48" height="14" rx="3" fill="#0f172a" />
                  {/* Stem */}
                  <rect x="61" y="84" width="14" height="22" fill="url(#trophyGold)" />
                  {/* Cup */}
                  <path d="M36 22H100V46C100 68 85 84 68 84C51 84 36 68 36 46V22Z" fill="url(#trophyGold)" />
                  {/* Handles */}
                  <path d="M36 30H24C20 30 18 34 18 40C18 50 26 56 36 56" stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" fill="none" />
                  <path d="M100 30H112C116 30 118 34 118 40C118 50 110 56 100 56" stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" fill="none" />
                  {/* Shine */}
                  <ellipse cx="54" cy="42" rx="6" ry="14" fill="rgba(255,255,255,0.35)" />
                </svg>

                {/* Bottom-right blue seal */}
                <div className="our-stats-blue-seal">
                  <i className="fas fa-award" style={{ fontSize: '16px', color: '#ffffff' }}></i>
                  <span style={{ fontSize: '7px', fontWeight: 800, color: '#ffffff' }}>TOP RATED</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right 2-Row Grid */}
          <div className="col-lg-8 d-flex flex-column gap-3 gap-lg-4">
            {/* Row 1 */}
            <div className="row g-3 g-lg-4 flex-grow-1">
              {/* 2000+ Apps */}
              <div className="col-md-7">
                <div className="our-stats-card h-100 d-flex justify-content-between align-items-center">
                  <div className="text-start">
                    <div className="our-stats-num">2000+</div>
                    <div className="our-stats-lbl">
                      Successful Mobile Apps <br /> Delivered
                    </div>
                  </div>
                  <div className="our-stats-bubbles-cluster" aria-hidden="true">
                    <span className="our-stats-bubble" style={{ background: '#D3A88A', width: '44px', height: '44px', fontSize: '16px', top: '4px', left: '12px' }}>
                      <i className="fas fa-heart"></i>
                    </span>
                    <span className="our-stats-bubble" style={{ background: '#0f172a', width: '44px', height: '44px', fontSize: '16px', top: '0px', right: '10px' }}>
                      <i className="fas fa-bolt"></i>
                    </span>
                    <span className="our-stats-bubble" style={{ background: '#086AD8', width: '68px', height: '68px', fontSize: '28px', top: '34px', left: '46px', zIndex: 2 }}>
                      <i className="fas fa-mobile-alt"></i>
                    </span>
                    <span className="our-stats-bubble" style={{ background: '#032d60', width: '48px', height: '48px', fontSize: '18px', bottom: '0px', left: '4px' }}>
                      <i className="fas fa-layer-group"></i>
                    </span>
                    <span className="our-stats-bubble" style={{ background: '#10b981', width: '48px', height: '48px', fontSize: '18px', bottom: '4px', right: '6px' }}>
                      <i className="fas fa-globe"></i>
                    </span>
                  </div>
                </div>
              </div>

              {/* 1B+ Downloads */}
              <div className="col-md-5">
                <div className="our-stats-card pb-0 h-100 d-flex flex-column justify-content-between overflow-hidden">
                  <div className="text-start mb-3">
                    <div className="our-stats-num">1B+</div>
                    <div className="our-stats-lbl">App Downloads Worldwide</div>
                  </div>
                  <div className="our-stats-mini-phone mx-auto">
                    <div className="d-flex align-items-center justify-content-between mb-2 px-1">
                      <span style={{ fontSize: '8px', color: 'rgba(255,255,255,0.7)', fontWeight: 700 }}>09:41</span>
                      <span style={{ width: '36px', height: '8px', borderRadius: '999px', background: '#020617' }} />
                      <span style={{ fontSize: '8px', color: 'rgba(255,255,255,0.7)' }}>5G</span>
                    </div>
                    <div className="d-grid gap-2" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
                      {[
                        { bg: '#10b981', icon: 'fas fa-shopping-bag' },
                        { bg: '#086AD8', icon: 'fas fa-chart-line' },
                        { bg: '#0f172a', icon: 'fas fa-bolt' },
                        { bg: '#032d60', icon: 'fas fa-shield-alt' },
                        { bg: '#38bdf8', icon: 'fas fa-cloud' },
                        { bg: '#8b5cf6', icon: 'fas fa-rocket' },
                      ].map((app, i) => (
                        <div
                          key={i}
                          className="d-flex align-items-center justify-content-center"
                          style={{
                            height: '32px',
                            borderRadius: '8px',
                            background: app.bg,
                            color: '#ffffff',
                            fontSize: '12px',
                          }}
                        >
                          <i className={app.icon}></i>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Row 2 */}
            <div className="row g-3 g-lg-4 flex-grow-1">
              {/* 40+ Countries */}
              <div className="col-md-5">
                <div className="our-stats-card pb-0 h-100 d-flex flex-column justify-content-between overflow-hidden">
                  <div className="text-start mb-2">
                    <div className="our-stats-num">40+</div>
                    <div className="our-stats-lbl">Countries Served Globally</div>
                  </div>
                  <div className="our-stats-map-wrap">
                    <svg viewBox="0 0 280 110" width="100%" height="106" aria-hidden="true">
                      {/* Stylized continent silhouettes */}
                      <path d="M22,38 Q42,26 68,36 Q78,48 64,62 Q48,66 30,54 Z" fill="#dbeafe" />
                      <path d="M56,66 Q72,66 76,84 Q68,98 56,92 Q50,80 56,66 Z" fill="#dbeafe" />
                      <path d="M118,28 Q152,22 174,36 Q168,54 140,56 Q118,50 118,28 Z" fill="#dbeafe" />
                      <path d="M126,56 Q150,56 154,78 Q144,96 130,90 Q120,74 126,56 Z" fill="#dbeafe" />
                      <path d="M174,34 Q216,28 242,46 Q236,68 206,68 Q178,60 174,34 Z" fill="#dbeafe" />
                      <path d="M214,74 Q236,72 244,86 Q234,98 218,92 Z" fill="#dbeafe" />
                      {/* Teardrop Pins */}
                      {[
                        { x: 48, y: 44 },
                        { x: 64, y: 78 },
                        { x: 138, y: 40 },
                        { x: 188, y: 48 },
                        { x: 212, y: 52 },
                        { x: 230, y: 82 },
                      ].map((pin, idx) => (
                        <g key={idx} transform={`translate(${pin.x}, ${pin.y})`}>
                          <path d="M0,-12 C-5,-12 -8,-8 -8,-4 C-8,2 0,10 0,10 C0,10 8,2 8,-4 C8,-8 5,-12 0,-12 Z" fill="#086AD8" />
                          <circle cx="0" cy="-4" r="3" fill="#ffffff" />
                        </g>
                      ))}
                    </svg>
                  </div>
                </div>
              </div>

              {/* 375+ Developers & Designers */}
              <div className="col-md-7">
                <div className="our-stats-card pb-0 h-100 d-flex flex-column justify-content-between overflow-hidden">
                  <div className="text-start mb-2">
                    <div className="our-stats-num">375+</div>
                    <div className="our-stats-lbl">Skilled Developers &amp; Designers</div>
                  </div>
                  <div className="our-stats-team-img-wrap">
                    <img
                      src="/assets/img/about-main.png"
                      alt="Technorika team"
                      className="our-stats-team-img"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
