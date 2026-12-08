'use client';

import React, { useState } from 'react';

interface ImpactClient {
  id: string;
  brand: string;
  brandColor: string;
  quote: string;
  author: string;
  role: string;
  initials: string;
  previewTag: string;
  previewTitle: string;
  metricLeftLabel: string;
  metricLeftVal: string;
  metricRightLabel: string;
  metricRightVal: string;
  statusLeft: string;
  statusRight: string;
}

const IMPACT_CLIENTS: ImpactClient[] = [
  {
    id: 'spapilot',
    brand: 'SPAPILOT',
    brandColor: '#086AD8',
    quote:
      'Technorika has helped us grow our technology infrastructure from scratch by understanding the technical complexities in real-time smart optimization.',
    author: 'Pierre Tauberman',
    role: 'CEO',
    initials: 'PT',
    previewTag: 'LIVE TELEMETRY',
    previewTitle: 'Smart Control Hub',
    metricLeftLabel: 'CURRENT TEMP.',
    metricLeftVal: '38.5 °C',
    metricRightLabel: 'PLANNER TARGET',
    metricRightVal: '39 °C',
    statusLeft: 'Energy Optimizer: Active',
    statusRight: 'Cloud Sync: 99.9%',
  },
  {
    id: 'medconnect',
    brand: 'MedConnect',
    brandColor: '#0284c7',
    quote:
      'Working with Technorika on our iOS and Android application was a seamless experience. We needed a platform that could support event management, networking, and real-time access.',
    author: 'Dr. Sharona Ross',
    role: 'Director',
    initials: 'SR',
    previewTag: 'MOBILE SUITE',
    previewTitle: 'Patient & Event Portal',
    metricLeftLabel: 'ACTIVE MEMBERS',
    metricLeftVal: '42.4K',
    metricRightLabel: 'APP RATING',
    metricRightVal: '4.9 ★',
    statusLeft: 'iOS & Android Live',
    statusRight: 'HIPAA Compliant',
  },
  {
    id: 'opengov',
    brand: 'OpenGov',
    brandColor: '#032d60',
    quote:
      'Technorika sets the standard for what a professional technology partnership should deliver. Their commitment to sustained client success transforms how organizations serve communities.',
    author: 'Connor Hunt',
    role: 'Director',
    initials: 'CH',
    previewTag: 'CLOUD PLATFORM',
    previewTitle: 'Civic Operations Suite',
    metricLeftLabel: 'WORKFLOWS',
    metricLeftVal: '1,240',
    metricRightLabel: 'RESPONSE TIME',
    metricRightVal: '0.4s',
    statusLeft: 'GovCloud Deployed',
    statusRight: 'SOC2 Verified',
  },
];

const REVIEWS = [
  { name: 'C', bg: '#111827', score: '4.8/5', count: '123 reviews', stars: 5 },
  { name: 'G', bg: '#086AD8', score: '4.6/5', count: '258 reviews', stars: 5 },
  { name: 'V', bg: '#0284c7', score: '4.9/5', count: '84 reviews', stars: 5 },
];

export default function ProofOfImpactSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = IMPACT_CLIENTS[activeIdx];

  return (
    <section className="proof-impact-section">
      <div className="container">
        {/* Centered Header */}
        <div className="row mb-4">
          <div className="col-12 text-center">
            <h6 className="proof-impact-eyebrow mb-2">TRUSTED BY INDUSTRY LEADERS</h6>
            <h2 className="proof-impact-heading mb-0">Proof of Impact</h2>
          </div>
        </div>

        {/* Main Upper Card: Track Record (Left) + Interactive App Showcase (Right) */}
        <div className="proof-impact-main-card mb-4">
          <div className="row align-items-stretch g-4">
            {/* Left Column: Proven Track Record */}
            <div className="col-lg-6 d-flex flex-column justify-content-between text-start">
              <div>
                <h3 className="proof-track-title mb-3">Proven Track Record</h3>

                {/* Wide Top Stat Tile */}
                <div className="proof-stat-wide mb-3">
                  <div className="position-relative" style={{ zIndex: 2 }}>
                    <div className="proof-stat-num">1,300+</div>
                    <div className="proof-stat-lbl">Successful Projects Delivered</div>
                  </div>
                  <svg className="proof-stat-globe" width="120" height="90" viewBox="0 0 120 90" fill="none" aria-hidden="true">
                    <circle cx="85" cy="65" r="54" stroke="#086AD8" strokeOpacity="0.14" strokeWidth="1.5" />
                    <ellipse cx="85" cy="65" rx="28" ry="54" stroke="#086AD8" strokeOpacity="0.14" strokeWidth="1.5" />
                    <path d="M32 65H138M40 42H130" stroke="#086AD8" strokeOpacity="0.14" strokeWidth="1.5" />
                  </svg>
                </div>

                {/* 3 Compact Stat Tiles */}
                <div className="row g-3 mb-4">
                  {[
                    { num: '250+', lbl: 'Engineers' },
                    { num: '12+', lbl: 'Years of Exp' },
                    { num: '15+', lbl: 'Countries' },
                  ].map((stat) => (
                    <div key={stat.lbl} className="col-4">
                      <div className="proof-stat-mini">
                        <div className="proof-stat-mini-num">{stat.num}</div>
                        <div className="proof-stat-lbl">{stat.lbl}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3 Review Platform Badges */}
              <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 pt-2">
                {REVIEWS.map((rev) => (
                  <div key={rev.name} className="d-flex align-items-center gap-2">
                    <span className="proof-rev-badge" style={{ backgroundColor: rev.bg }}>
                      {rev.name}
                    </span>
                    <div>
                      <div className="d-flex align-items-center gap-1" style={{ fontSize: '12px', fontWeight: 700, color: '#111827' }}>
                        <span>{rev.score}</span>
                        <span style={{ color: '#f59e0b', fontSize: '11px', letterSpacing: '1px' }}>★★★★★</span>
                      </div>
                      <div style={{ fontSize: '11px', color: '#64748b', textDecoration: 'underline' }}>
                        {rev.count}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Dynamic Dark App Showcase */}
            <div className="col-lg-6">
              <div className="proof-preview-shell">
                <div className="row g-3 align-items-stretch flex-grow-1">
                  {/* Left Mini Mobile Frame */}
                  <div className="col-sm-4 d-none d-sm-flex flex-column">
                    <div className="proof-mini-phone flex-grow-1">
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <span style={{ fontSize: '10px', fontWeight: 700, color: '#38bdf8' }}>{current.brand}</span>
                        <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#34d399' }} />
                      </div>
                      <div className="p-2 mb-2" style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '8px' }}>
                        <div style={{ fontSize: '9px', color: 'rgba(255,255,255,0.6)' }}>{current.metricLeftLabel}</div>
                        <div style={{ fontSize: '15px', fontWeight: 800, color: '#ffffff' }}>{current.metricLeftVal}</div>
                      </div>
                      <div className="p-2 mb-2" style={{ background: 'rgba(8,106,216,0.22)', borderRadius: '8px' }}>
                        <div style={{ fontSize: '9px', color: 'rgba(255,255,255,0.6)' }}>{current.metricRightLabel}</div>
                        <div style={{ fontSize: '15px', fontWeight: 800, color: '#38bdf8' }}>{current.metricRightVal}</div>
                      </div>
                      <div className="mt-auto pt-2" style={{ fontSize: '9px', color: 'rgba(255,255,255,0.55)' }}>
                        ● {current.statusLeft}
                      </div>
                    </div>
                  </div>

                  {/* Right Main Tablet Dashboard Frame */}
                  <div className="col-sm-8 d-flex flex-column">
                    <div className="proof-tablet-screen flex-grow-1">
                      <div className="d-flex align-items-center justify-content-between mb-3">
                        <span className="proof-preview-dot-tag">● {current.previewTag}</span>
                        <span style={{ fontSize: '11px', color: '#93c5fd', fontWeight: 600 }}>{current.previewTitle}</span>
                      </div>

                      <div className="row g-2 mb-3">
                        <div className="col-6">
                          <div className="p-3" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(56,189,248,0.25)', borderRadius: '12px' }}>
                            <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.6)', fontWeight: 600 }}>{current.metricLeftLabel}</div>
                            <div style={{ fontSize: '22px', fontWeight: 800, color: '#ffffff', marginTop: '4px' }}>{current.metricLeftVal}</div>
                          </div>
                        </div>
                        <div className="col-6">
                          <div className="p-3" style={{ background: 'rgba(8,106,216,0.18)', border: '1px solid rgba(56,189,248,0.35)', borderRadius: '12px' }}>
                            <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.6)', fontWeight: 600 }}>{current.metricRightLabel}</div>
                            <div style={{ fontSize: '22px', fontWeight: 800, color: '#38bdf8', marginTop: '4px' }}>{current.metricRightVal}</div>
                          </div>
                        </div>
                      </div>

                      <div className="d-flex gap-2">
                        <div className="flex-grow-1 p-2 px-3" style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '8px', fontSize: '11px', color: '#34d399', fontWeight: 600 }}>
                          ● {current.statusLeft}
                        </div>
                        <div className="p-2 px-3" style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '8px', fontSize: '11px', color: '#D3A88A', fontWeight: 600 }}>
                          {current.statusRight}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Client Footer inside Preview */}
                <div className="proof-preview-footer mt-3">
                  <span style={{ fontSize: '16px', fontWeight: 800, letterSpacing: '1.5px', color: '#93c5fd' }}>
                    {current.brand}
                  </span>
                  <div className="d-flex align-items-center gap-2">
                    <span className="proof-avatar-circle">{current.initials}</span>
                    <div className="text-start" style={{ lineHeight: 1.15 }}>
                      <div style={{ fontSize: '12px', fontWeight: 700, color: '#ffffff' }}>{current.author}</div>
                      <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.7)' }}>{current.role}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 3 Interactive Testimonial Cards */}
        <div className="row g-3 mb-4">
          {IMPACT_CLIENTS.map((client, idx) => {
            const isActive = idx === activeIdx;
            return (
              <div key={client.id} className="col-lg-4">
                <button
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`proof-testimonial-card text-start w-100 h-100 ${isActive ? 'is-active' : ''}`}
                >
                  <div>
                    <div className="proof-client-wordmark mb-3" style={{ color: client.brandColor }}>
                      {client.brand}
                    </div>
                    <p className="proof-client-quote mb-4">{client.quote}</p>
                  </div>

                  <div className="d-flex align-items-center gap-2 mt-auto">
                    <span className="proof-avatar-circle is-light">{client.initials}</span>
                    <div style={{ lineHeight: 1.2 }}>
                      <div style={{ fontSize: '13px', fontWeight: 700, color: '#111827' }}>{client.author}</div>
                      <div style={{ fontSize: '11px', color: '#64748b' }}>{client.role}</div>
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>

        {/* Indicator Dots */}
        <div className="d-flex justify-content-center gap-2">
          {IMPACT_CLIENTS.map((client, idx) => (
            <button
              key={client.id}
              type="button"
              aria-label={`Select ${client.brand}`}
              onClick={() => setActiveIdx(idx)}
              className={`proof-dot-btn ${idx === activeIdx ? 'is-active' : ''}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
