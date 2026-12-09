'use client';

import React, { useState } from 'react';

interface ImpactClient {
  id: string;
  brand: string;
  brandColor: string;
  quote: string;
  author: string;
  role: string;
  avatar: string;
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
    avatar: '/assets/images/testimonial/mitech-testimonial-avata-01-90x90.webp',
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
    avatar: '/assets/images/testimonial/mitech-testimonial-avata-02-90x90.webp',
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
    avatar: '/assets/images/testimonial/mitech-testimonial-avata-03-90x90.webp',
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

function ReviewLogo({ type }: { type: 'clutch' | 'google' | 'verified' }) {
  if (type === 'clutch') {
    return (
      <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-label="Clutch">
        <path
          d="M25.8 11.4A10.5 10.5 0 1 0 25.8 24.6"
          stroke="#172b3a"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <circle cx="19.5" cy="18" r="3.6" fill="#ef4423" />
      </svg>
    );
  }
  if (type === 'google') {
    return (
      <svg width="32" height="32" viewBox="0 0 36 36" fill="none" aria-label="Google">
        <path d="M32.6 18.3c0-1.1-.1-2.1-.3-3.1H18v5.9h8.2c-.4 1.9-1.4 3.5-3.1 4.6v3.8h5c2.9-2.7 4.5-6.6 4.5-11.2z" fill="#4285F4" />
        <path d="M18 33c4.1 0 7.6-1.4 10.1-3.7l-5-3.8c-1.4.9-3.1 1.5-5.1 1.5-3.9 0-7.2-2.6-8.4-6.2H4.5v3.9C7 29.7 12.1 33 18 33z" fill="#34A853" />
        <path d="M9.6 20.8c-.3-.9-.5-1.9-.5-2.8s.2-1.9.5-2.8v-3.9H4.5C3.5 13.3 3 15.6 3 18s.5 4.7 1.5 6.7l5.1-3.9z" fill="#FBBC05" />
        <path d="M18 9c2.2 0 4.2.8 5.8 2.3l4.3-4.3C25.6 4.6 22.1 3 18 3 12.1 3 7 6.3 4.5 11.3l5.1 3.9C10.8 11.6 14.1 9 18 9z" fill="#EA4335" />
      </svg>
    );
  }
  return (
    <svg width="34" height="36" viewBox="0 0 36 38" fill="none" aria-label="Verified">
      <path d="M18 2C15 7 15 11 18 14C21 11 21 7 18 2Z" fill="#22d3ee" />
      <path d="M8 12L18 28L28 12L23 12L18 20L13 12H8Z" fill="#06b6d4" />
      <text x="18" y="36" textAnchor="middle" fill="#06b6d4" fontSize="7" fontWeight="800">★ ★ ★</text>
    </svg>
  );
}

const REVIEWS: {
  type: 'clutch' | 'google' | 'verified';
  score: string;
  count: string;
  starColor: string;
  filledStars: number;
}[] = [
  { type: 'clutch', score: '4.8/5', count: '123 reviews', starColor: '#ef4423', filledStars: 5 },
  { type: 'google', score: '4.2/5', count: '258 reviews', starColor: '#f59e0b', filledStars: 4 },
  { type: 'verified', score: '4.9/5', count: '13 reviews', starColor: '#06b6d4', filledStars: 5 },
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
                  <div key={rev.type} className="d-flex align-items-center gap-2">
                    <ReviewLogo type={rev.type} />
                    <div>
                      <div className="d-flex align-items-center gap-1" style={{ fontSize: '13px', fontWeight: 700, color: '#111827' }}>
                        <span>{rev.score}</span>
                        <span style={{ fontSize: '12px', letterSpacing: '1px' }}>
                          <span style={{ color: rev.starColor }}>{'★'.repeat(rev.filledStars)}</span>
                          {rev.filledStars < 5 && (
                            <span style={{ color: '#e2e8f0' }}>{'★'.repeat(5 - rev.filledStars)}</span>
                          )}
                        </span>
                      </div>
                      <div style={{ fontSize: '11px', color: '#475569', textDecoration: 'underline' }}>
                        {rev.count}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Video / Media Preview (Ready for client video) */}
            <div className="col-lg-6">
              <div className="proof-preview-shell p-0 overflow-hidden">
                <div className="position-relative flex-grow-1" style={{ minHeight: '260px', background: '#061124' }}>
                  <img
                    src="/assets/img/about-main.png"
                    alt={`${current.brand} client showcase`}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block',
                    }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%)',
                      width: '54px',
                      height: '54px',
                      borderRadius: '50%',
                      background: 'rgba(8, 106, 216, 0.88)',
                      border: '2px solid rgba(255, 255, 255, 0.7)',
                      color: '#ffffff',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '16px',
                      boxShadow: '0 10px 26px rgba(0, 0, 0, 0.35)',
                    }}
                    aria-hidden="true"
                  >
                    <i className="fas fa-play" style={{ marginLeft: '3px' }}></i>
                  </span>
                </div>

                {/* Bottom Client Footer inside Preview */}
                <div className="proof-preview-footer px-3 py-3 mt-0">
                  <span style={{ fontSize: '16px', fontWeight: 800, letterSpacing: '1.5px', color: '#93c5fd' }}>
                    {current.brand}
                  </span>
                  <div className="d-flex align-items-center gap-2">
                    <img src={current.avatar} alt={current.author} className="proof-avatar-img" />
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
                    <img src={client.avatar} alt={client.author} className="proof-avatar-img" />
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
