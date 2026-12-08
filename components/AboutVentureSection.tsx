'use client';

import React from 'react';
import Link from 'next/link';

function LaurelWreath({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      width="44"
      height="112"
      viewBox="0 0 44 112"
      fill="none"
      className="about-venture-wreath"
      style={flip ? { transform: 'scaleX(-1)', flexShrink: 0 } : { flexShrink: 0 }}
      aria-hidden="true"
    >
      {/* Stem curving upward from bottom-right toward top-left */}
      <path
        d="M38 102C20 94 11 72 11 46C11 26 17 12 25 4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {/* Upward-pointing outer leaves */}
      <path d="M23 6C19 9 18 14 21 17C24 14 25 9 23 6Z" fill="currentColor" />
      <path d="M16 15C11 19 11 24 14 27C18 23 18 18 16 15Z" fill="currentColor" />
      <path d="M11 26C6 30 6 36 10 38C13 34 14 29 11 26Z" fill="currentColor" />
      <path d="M9 38C4 42 4 48 8 50C11 46 12 41 9 38Z" fill="currentColor" />
      <path d="M9 51C4 55 4 61 8 63C11 59 12 54 9 51Z" fill="currentColor" />
      <path d="M11 64C6 68 7 74 11 76C14 72 14 67 11 64Z" fill="currentColor" />
      <path d="M16 77C11 81 13 87 17 88C20 84 19 79 16 77Z" fill="currentColor" />
      <path d="M24 89C19 93 22 99 27 99C29 95 27 91 24 89Z" fill="currentColor" />
      {/* Upward-pointing inner leaves */}
      <path d="M23 16C27 17 29 21 26 26C22 24 21 19 23 16Z" fill="currentColor" />
      <path d="M17 27C21 28 24 32 21 37C17 35 16 30 17 27Z" fill="currentColor" />
      <path d="M14 39C18 40 21 44 18 49C14 47 13 42 14 39Z" fill="currentColor" />
      <path d="M14 52C18 53 21 57 18 62C14 60 13 55 14 52Z" fill="currentColor" />
      <path d="M16 65C20 66 23 70 20 75C16 73 15 68 16 65Z" fill="currentColor" />
      <path d="M21 78C26 78 29 82 26 87C22 85 20 81 21 78Z" fill="currentColor" />
      <path d="M29 90C34 90 37 94 35 98C31 97 28 93 29 90Z" fill="currentColor" />
    </svg>
  );
}

function LaurelStatCard({
  value,
  label,
  variant,
}: {
  value: string;
  label: string;
  variant: 'primary' | 'glass';
}) {
  return (
    <div className={`about-venture-stat-card ${variant === 'primary' ? 'is-primary' : 'is-glass'}`}>
      <div className="d-flex align-items-center justify-content-center gap-1 w-100">
        <LaurelWreath />
        <div className="text-center px-1" style={{ maxWidth: '130px' }}>
          <div className="about-venture-stat-val">{value}</div>
          <div className="about-venture-stat-lbl">{label}</div>
        </div>
        <LaurelWreath flip />
      </div>
    </div>
  );
}

export default function AboutVentureSection() {
  return (
    <section className="about-venture-section">
      <div className="container">
        {/* Centered Header */}
        <div className="row justify-content-center text-center mb-5">
          <div className="col-lg-9">
            <span className="about-venture-pill mb-3">About Us</span>
            <h2 className="about-venture-heading mb-0">
              Transform your Venture Today
            </h2>
          </div>
        </div>

        {/* 2-Column Content */}
        <div className="row align-items-stretch g-4 g-lg-5">
          {/* Left Column: Copy + Awards Box */}
          <div className="col-lg-6 d-flex flex-column justify-content-between text-start">
            <div>
              <h3 className="about-venture-subheading mb-3">
                Partner with an Award Winning IT Services and Solutions Provider.
              </h3>
              <p className="about-venture-text mb-3">
                Technorika, your partner for tech innovation, empowers businesses to thrive in the digital age. With deep expertise across web, software, mobile app, cloud, and AI solutions, we build products engineered for measurable growth.
              </p>
              <p className="about-venture-text mb-3">
                What makes us different? We pair distinctive UI/UX design with rock-solid full-stack engineering. Hundreds of successful launches speak for themselves — Technorika builds impactful platforms that transform startups and enterprises alike.
              </p>
              <p className="about-venture-text mb-4">
                From strategy and architecture to post-launch scaling and AI automation, our dedicated engineering teams work as an extension of your business to ensure every release is fast, secure, and built to last.
              </p>
            </div>

            {/* 4 Award Badges Card */}
            <div className="about-venture-awards-box">
              <div className="row g-3 text-center align-items-center justify-content-around">
                <div className="col-6 col-sm-3 d-flex justify-content-center">
                  <svg width="76" height="58" viewBox="0 0 76 58" fill="none" aria-label="BMA Award">
                    <path d="M18 48C10 41 8 29 14 17" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round"/>
                    <path d="M58 48C66 41 68 29 62 17" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round"/>
                    <text x="38" y="31" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800">BMA</text>
                    <text x="38" y="42" textAnchor="middle" fill="rgba(255,255,255,0.75)" fontSize="6.5" fontWeight="600">BEST AGENCY</text>
                  </svg>
                </div>
                <div className="col-6 col-sm-3 d-flex justify-content-center">
                  <div
                    style={{
                      width: '56px',
                      height: '56px',
                      background: '#ffffff',
                      borderRadius: '10px',
                      transform: 'rotate(45deg)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <div style={{ transform: 'rotate(-45deg)', textAlign: 'center', lineHeight: 1.05 }}>
                      <div style={{ fontSize: '9px', fontWeight: 800, color: '#032d60' }}>TopTech</div>
                      <div style={{ fontSize: '7px', fontWeight: 700, color: '#086AD8' }}>2026</div>
                    </div>
                  </div>
                </div>
                <div className="col-6 col-sm-3 d-flex justify-content-center">
                  <svg width="76" height="58" viewBox="0 0 76 58" fill="none" aria-label="Deloitte Fast 50">
                    <path d="M18 48C10 41 8 29 14 17" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round"/>
                    <path d="M58 48C66 41 68 29 62 17" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round"/>
                    <text x="38" y="29" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="800">Deloitte.</text>
                    <text x="38" y="42" textAnchor="middle" fill="#D3A88A" fontSize="11" fontWeight="800">Fast 50</text>
                  </svg>
                </div>
                <div className="col-6 col-sm-3 d-flex justify-content-center">
                  <div
                    style={{
                      background: '#ffffff',
                      borderRadius: '6px',
                      padding: '6px 10px',
                      textAlign: 'center',
                      lineHeight: 1.1,
                    }}
                  >
                    <div style={{ fontSize: '7px', fontWeight: 800, color: '#032d60', letterSpacing: '0.4px' }}>NASSCOM</div>
                    <div style={{ fontSize: '15px', fontWeight: 900, color: '#086AD8' }}>50</div>
                    <div style={{ fontSize: '6.5px', fontWeight: 700, color: '#475569' }}>EMERGE 2026</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Team Photo + 2 Stat Cards */}
          <div className="col-lg-6 d-flex flex-column gap-3">
            <Link href="/about-us-01" className="about-venture-photo-wrap">
              <img
                src="/assets/img/about-main.png"
                alt="Technorika engineering and design team"
                className="about-venture-photo"
              />
            </Link>

            <div className="row g-3 flex-grow-1">
              <div className="col-6">
                <LaurelStatCard
                  value="#1"
                  label="Global Digital Agency"
                  variant="primary"
                />
              </div>
              <div className="col-6">
                <LaurelStatCard
                  value="97%"
                  label="Client Satisfaction Rate"
                  variant="glass"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
