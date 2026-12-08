'use client';

import React, { useState } from 'react';
import Link from 'next/link';

interface IndustryItem {
  id: string;
  tabLabel: string;
  eyebrow: string;
  icon: string;
  title: string;
  description: string;
  features: string[];
  impactText: string;
  ctaHref: string;
  secondaryHref: string;
  monitorTag: string;
  monitorBadge: string;
  liveHighlightLeft: string;
  liveHighlightRight: string;
  stats: { label: string; value: string; unit?: string }[];
}

const INDUSTRIES: IndustryItem[] = [
  {
    id: 'health-fitness',
    tabLabel: 'Health & Fitness',
    eyebrow: 'Digital Health & Wellness',
    icon: 'fas fa-heartbeat',
    title: 'Healthcare & Fitness Solutions',
    description:
      'We build digital platforms that improve patient care, streamline clinic workflows, and support fitness businesses with smart booking, wearable sync, and engagement tools.',
    features: [
      'Telemedicine Apps',
      'EHR / EMR Systems',
      'Fitness Tracking',
      'Patient Portals',
      'Wearable Device Sync',
      'HIPAA-Ready Security',
    ],
    impactText: '40% faster patient onboarding with 99.9% uptime SLA',
    ctaHref: '/industries',
    secondaryHref: '/contact-us',
    monitorTag: 'LIVE MONITOR',
    monitorBadge: 'Telemed',
    liveHighlightLeft: 'Active Video Consults: 148',
    liveHighlightRight: 'Apple Health & Fitbit Synced',
    stats: [
      { label: 'HEART RATE', value: '72', unit: 'bpm' },
      { label: 'SPO2', value: '98', unit: '%' },
      { label: 'STEPS', value: '8420' },
    ],
  },
  {
    id: 'business-startups',
    tabLabel: 'Business Startups',
    eyebrow: 'SaaS & Venture Engineering',
    icon: 'fas fa-rocket',
    title: 'Startup & SaaS Product Engineering',
    description:
      'From rapid MVP launches to investor-ready multi-tenant SaaS platforms, we help startups validate fast, automate billing, and scale reliably from day one.',
    features: [
      'MVP Architecture',
      'Multi-Tenant SaaS',
      'Subscription Billing',
      'Growth Analytics',
      'Role-Based Access',
      'API & Webhook Hub',
    ],
    impactText: '2x faster time-to-market for seed & Series A teams',
    ctaHref: '/business-solution',
    secondaryHref: '/contact-us',
    monitorTag: 'LAUNCH TRACKER',
    monitorBadge: 'SaaS Live',
    liveHighlightLeft: 'Net Revenue Retention: 118%',
    liveHighlightRight: 'Stripe Billing Connected',
    stats: [
      { label: 'ACTIVE USERS', value: '14.8K' },
      { label: 'MRR GROWTH', value: '+38', unit: '%' },
      { label: 'UPTIME', value: '99.9', unit: '%' },
    ],
  },
  {
    id: 'hotel-tourism',
    tabLabel: 'Hotel & Tourism',
    eyebrow: 'Hospitality & Travel Tech',
    icon: 'fas fa-plane',
    title: 'Hospitality & Travel Platforms',
    description:
      'Seamless booking engines, dynamic pricing, and contactless guest experiences engineered to maximize direct reservations and elevate guest satisfaction.',
    features: [
      'Booking Engines',
      'Channel Syncing',
      'Virtual Concierge',
      'Loyalty Portals',
      'Dynamic Rate Rules',
      'Multi-Currency Pay',
    ],
    impactText: '35% boost in direct web & mobile bookings',
    ctaHref: '/industries',
    secondaryHref: '/contact-us',
    monitorTag: 'RESERVATION HUB',
    monitorBadge: 'Global Sync',
    liveHighlightLeft: 'Check-In Queue: 14 Guests',
    liveHighlightRight: 'OTA Channel Sync Active',
    stats: [
      { label: 'OCCUPANCY', value: '92', unit: '%' },
      { label: 'DIRECT BOOKING', value: '+44', unit: '%' },
      { label: 'CHECK-INS', value: '1,280' },
    ],
  },
  {
    id: 'real-estate',
    tabLabel: 'Real Estate',
    eyebrow: 'PropTech & Smart Listings',
    icon: 'fas fa-building',
    title: 'PropTech & Real Estate Systems',
    description:
      'Interactive property portals, automated CRM lead pipelines, and immersive 3D virtual tour experiences that connect buyers, agents, and developers effortlessly.',
    features: [
      'Property Portals',
      '3D Virtual Tours',
      'Agent CRM',
      'Mortgage Calculators',
      'Geo-Map Search',
      'DocuSign Workflows',
    ],
    impactText: '3x higher qualified buyer inquiries per listing',
    ctaHref: '/industries',
    secondaryHref: '/contact-us',
    monitorTag: 'PROPERTY INSIGHTS',
    monitorBadge: 'MLS Sync',
    liveHighlightLeft: 'AI Valuation: ₹4.85 Cr Est.',
    liveHighlightRight: '18 Tours Booked Today',
    stats: [
      { label: 'LISTINGS', value: '4,620' },
      { label: 'QUALIFIED LEADS', value: '+61', unit: '%' },
      { label: 'TOUR BOOKINGS', value: '390' },
    ],
  },
  {
    id: 'education',
    tabLabel: 'Education',
    eyebrow: 'EdTech & Digital Campuses',
    icon: 'fas fa-graduation-cap',
    title: 'EdTech & Learning Management',
    description:
      'Interactive LMS platforms, live virtual classrooms, and AI-assisted student progress dashboards designed for schools, universities, and training academies.',
    features: [
      'Custom LMS',
      'Live Classrooms',
      'Course Marketplaces',
      'Progress Analytics',
      'Automated Quizzes',
      'Digital Certificates',
    ],
    impactText: '89% average course completion across cohorts',
    ctaHref: '/industries',
    secondaryHref: '/contact-us',
    monitorTag: 'LEARNING PULSE',
    monitorBadge: 'Classroom',
    liveHighlightLeft: 'Live Cohort: 320 Students',
    liveHighlightRight: 'AI Grading Assistant On',
    stats: [
      { label: 'LEARNERS', value: '28.5K' },
      { label: 'COMPLETION', value: '89', unit: '%' },
      { label: 'COURSES', value: '410' },
    ],
  },
  {
    id: 'ecommerce',
    tabLabel: 'E-Commerce',
    eyebrow: 'Headless & D2C Retail',
    icon: 'fas fa-shopping-cart',
    title: 'High-Converting E-Commerce Stores',
    description:
      'Custom storefronts, headless commerce, and omnichannel inventory sync built for blazing-fast one-tap checkout and higher average order values.',
    features: [
      'Headless Storefronts',
      'Payment Gateways',
      'Inventory Sync',
      'AI Recommendations',
      'Cart Recovery Flows',
      'Loyalty & Rewards',
    ],
    impactText: 'Sub-second page loads & +24% cart recovery rate',
    ctaHref: '/ecommerce',
    secondaryHref: '/contact-us',
    monitorTag: 'COMMERCE ENGINE',
    monitorBadge: 'Checkout',
    liveHighlightLeft: 'Cart Recovery: +24% Lift',
    liveHighlightRight: 'UPI, Cards & Apple Pay',
    stats: [
      { label: 'CONVERSION', value: '4.6', unit: '%' },
      { label: 'ORDERS TODAY', value: '3,140' },
      { label: 'SPEED SCORE', value: '99', unit: '/100' },
    ],
  },
  {
    id: 'logistics',
    tabLabel: 'Logistics',
    eyebrow: 'Supply Chain & Fleet AI',
    icon: 'fas fa-truck',
    title: 'Supply Chain & Fleet Management',
    description:
      'Real-time GPS fleet tracking, AI route optimization, and warehouse automation platforms that keep deliveries visible, compliant, and on schedule.',
    features: [
      'Live Fleet Tracking',
      'Route Optimization',
      'Warehouse ERP',
      'Driver Mobile Apps',
      'Cold-Chain Alerts',
      'Proof of Delivery',
    ],
    impactText: '18% lower fuel cost & 97.8% on-time delivery',
    ctaHref: '/industries',
    secondaryHref: '/contact-us',
    monitorTag: 'FLEET TELEMETRY',
    monitorBadge: 'GPS Live',
    liveHighlightLeft: 'Route AI: -18% Idle Time',
    liveHighlightRight: 'Cold-Chain Temp: 4.2°C',
    stats: [
      { label: 'ACTIVE FLEET', value: '640' },
      { label: 'ON-TIME RATE', value: '97.8', unit: '%' },
      { label: 'FUEL SAVED', value: '18', unit: '%' },
    ],
  },
  {
    id: 'jewellery',
    tabLabel: 'Jewellery',
    eyebrow: 'Luxury & Bespoke Retail',
    icon: 'fas fa-gem',
    title: 'Luxury & Jewellery Commerce',
    description:
      'Bespoke digital showcases, 360-degree product viewers, and custom ring configurators tailored for high-trust luxury retail and diamond houses.',
    features: [
      '360° Product View',
      'Custom Configurator',
      'Certified Vaulting',
      'VIP Clienteling',
      'Live Gold Rate Sync',
      'Insured Dispatch',
    ],
    impactText: '4m 18s average engagement with 3D customizer',
    ctaHref: '/ecommerce',
    secondaryHref: '/contact-us',
    monitorTag: 'SHOWCASE STUDIO',
    monitorBadge: '3D View',
    liveHighlightLeft: '360° Spin Renders: 60fps',
    liveHighlightRight: 'Insured Vault Dispatch',
    stats: [
      { label: 'AVG ORDER', value: '₹1.85L' },
      { label: 'ENGAGEMENT', value: '4m 18s' },
      { label: 'VIP CLIENTS', value: '6,850' },
    ],
  },
];

function IndustryVisual({ industry }: { industry: IndustryItem }) {
  switch (industry.id) {
    case 'health-fitness':
      return (
        <div className="industries-waveform-box mb-3">
          <svg viewBox="0 0 420 110" width="100%" height="110" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="indWaveGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#086AD8" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#086AD8" stopOpacity="0.0" />
              </linearGradient>
            </defs>
            <path
              d="M0,78 L55,78 L70,78 L80,26 L92,92 L104,78 L160,78 L175,78 L186,18 L198,95 L210,78 L275,78 L290,78 L300,32 L312,90 L324,78 L420,78 L420,110 L0,110 Z"
              fill="url(#indWaveGrad)"
            />
            <path
              d="M0,78 L55,78 L70,78 L80,26 L92,92 L104,78 L160,78 L175,78 L186,18 L198,95 L210,78 L275,78 L290,78 L300,32 L312,90 L324,78 L420,78"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="industries-wave-icon">
            <i className={industry.icon}></i>
          </span>
        </div>
      );

    case 'business-startups': {
      const bars = [
        { label: 'Jan', h: 34 },
        { label: 'Feb', h: 48 },
        { label: 'Mar', h: 44 },
        { label: 'Apr', h: 66 },
        { label: 'May', h: 82 },
        { label: 'Jun', h: 98 },
      ];
      return (
        <div className="industries-waveform-box mb-3" style={{ padding: '16px 18px 12px' }}>
          <div className="d-flex justify-content-between align-items-center mb-2">
            <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.65)', fontWeight: 600 }}>Monthly Recurring Revenue</span>
            <span style={{ fontSize: '12px', color: '#34d399', fontWeight: 700 }}>↑ 38.4% MoM</span>
          </div>
          <div className="d-flex align-items-end justify-content-between gap-2" style={{ height: '94px' }}>
            {bars.map((b, idx) => (
              <div key={b.label} className="d-flex flex-column align-items-center flex-grow-1" style={{ height: '100%', justifyContent: 'flex-end' }}>
                <div
                  style={{
                    width: '100%',
                    maxWidth: '34px',
                    height: `${b.h}%`,
                    borderRadius: '6px 6px 2px 2px',
                    background: idx === bars.length - 1 ? 'linear-gradient(180deg, #38bdf8 0%, #086AD8 100%)' : 'rgba(56, 189, 248, 0.28)',
                  }}
                />
                <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.55)', marginTop: '4px' }}>{b.label}</span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'hotel-tourism':
      return (
        <div className="industries-waveform-box mb-3" style={{ padding: '18px' }}>
          <div className="d-flex align-items-center justify-content-between mb-3">
            <div>
              <div style={{ fontSize: '20px', fontWeight: 800, color: '#ffffff' }}>DEL</div>
              <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.55)' }}>New Delhi</div>
            </div>
            <div className="flex-grow-1 px-3 text-center">
              <div style={{ borderTop: '1.5px dashed rgba(56,189,248,0.6)', position: 'relative', height: '1px', margin: '8px 0' }}>
                <i className="fas fa-plane" style={{ position: 'absolute', top: '-8px', left: '50%', transform: 'translateX(-50%)', color: '#38bdf8', fontSize: '13px', background: '#0f172a', padding: '0 6px' }}></i>
              </div>
              <div style={{ fontSize: '10px', color: '#93c5fd', fontWeight: 600 }}>Instant Suite Confirmation</div>
            </div>
            <div className="text-end">
              <div style={{ fontSize: '20px', fontWeight: 800, color: '#ffffff' }}>DXB</div>
              <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.55)' }}>Dubai Marina</div>
            </div>
          </div>
          <div className="d-flex gap-2">
            <div className="flex-grow-1 px-2 py-2" style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '8px', fontSize: '11px', color: 'rgba(255,255,255,0.85)' }}>
              Oceanfront Suite • <strong style={{ color: '#34d399' }}>Available</strong>
            </div>
            <div className="px-3 py-2" style={{ background: 'rgba(8,106,216,0.35)', borderRadius: '8px', fontSize: '11px', color: '#ffffff', fontWeight: 700 }}>
              4.9 ★
            </div>
          </div>
        </div>
      );

    case 'real-estate':
      return (
        <div className="industries-waveform-box mb-3" style={{ padding: '18px' }}>
          <div className="d-flex align-items-center justify-content-between mb-3">
            <div>
              <div style={{ fontSize: '15px', fontWeight: 700, color: '#ffffff' }}>Skyline Penthouse #402</div>
              <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.6)' }}>4 Bed • 3,200 sq ft • Smart Home</div>
            </div>
            <span style={{ background: 'rgba(56,189,248,0.2)', color: '#38bdf8', fontSize: '11px', fontWeight: 700, padding: '4px 10px', borderRadius: '999px' }}>
              3D Tour
            </span>
          </div>
          <div className="d-flex align-items-center justify-content-between pt-2" style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
            <div>
              <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.55)' }}>LISTING PRICE</div>
              <div style={{ fontSize: '20px', fontWeight: 800, color: '#ffffff' }}>₹4.50 Cr</div>
            </div>
            <div className="d-flex gap-1">
              {[1, 2, 3].map((pin) => (
                <span key={pin} style={{ width: '28px', height: '28px', borderRadius: '8px', background: 'rgba(8,106,216,0.28)', color: '#38bdf8', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px' }}>
                  <i className="fas fa-map-marker-alt"></i>
                </span>
              ))}
            </div>
          </div>
        </div>
      );

    case 'education': {
      const courses = [
        { name: 'Full-Stack Engineering', pct: 88 },
        { name: 'AI & Data Systems', pct: 74 },
        { name: 'Product UI/UX Design', pct: 95 },
      ];
      return (
        <div className="industries-waveform-box mb-3" style={{ padding: '16px 18px' }}>
          <div className="d-flex flex-column gap-2">
            {courses.map((c) => (
              <div key={c.name}>
                <div className="d-flex justify-content-between mb-1" style={{ fontSize: '11px' }}>
                  <span style={{ color: 'rgba(255,255,255,0.88)', fontWeight: 600 }}>{c.name}</span>
                  <span style={{ color: '#38bdf8', fontWeight: 700 }}>{c.pct}%</span>
                </div>
                <div style={{ height: '7px', background: 'rgba(255,255,255,0.1)', borderRadius: '999px', overflow: 'hidden' }}>
                  <div style={{ width: `${c.pct}%`, height: '100%', background: 'linear-gradient(90deg, #086AD8, #38bdf8)', borderRadius: '999px' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'ecommerce': {
      const orders = [
        { id: '#8492', item: 'Wireless Studio Pro', amt: '₹18,999', status: 'Paid' },
        { id: '#8491', item: 'Minimal Smart Watch', amt: '₹12,499', status: 'Shipped' },
      ];
      return (
        <div className="industries-waveform-box mb-3" style={{ padding: '16px 18px' }}>
          <div className="d-flex justify-content-between align-items-center mb-2">
            <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.65)', fontWeight: 600 }}>Live Checkout Stream</span>
            <span style={{ fontSize: '11px', color: '#34d399', fontWeight: 700 }}>● Fast Pay Active</span>
          </div>
          <div className="d-flex flex-column gap-2">
            {orders.map((o) => (
              <div key={o.id} className="d-flex align-items-center justify-content-between px-2 py-2" style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '8px', fontSize: '12px' }}>
                <div>
                  <strong style={{ color: '#38bdf8' }}>{o.id}</strong>{' '}
                  <span style={{ color: 'rgba(255,255,255,0.85)' }}>{o.item}</span>
                </div>
                <div className="d-flex align-items-center gap-2">
                  <strong style={{ color: '#ffffff' }}>{o.amt}</strong>
                  <span style={{ fontSize: '10px', background: 'rgba(52,211,153,0.2)', color: '#34d399', padding: '2px 7px', borderRadius: '999px', fontWeight: 700 }}>{o.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'logistics':
      return (
        <div className="industries-waveform-box mb-3" style={{ padding: '16px 18px' }}>
          <svg viewBox="0 0 380 82" width="100%" height="82" aria-hidden="true">
            <path d="M24,60 Q120,10 190,44 T356,22" fill="none" stroke="rgba(56,189,248,0.35)" strokeWidth="3" strokeDasharray="6 6" />
            <path d="M24,60 Q120,10 190,44 T265,30" fill="none" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
            <circle cx="24" cy="60" r="6" fill="#086AD8" stroke="#ffffff" strokeWidth="2" />
            <circle cx="265" cy="30" r="7" fill="#38bdf8" stroke="#ffffff" strokeWidth="2" />
            <circle cx="356" cy="22" r="6" fill="#34d399" stroke="#ffffff" strokeWidth="2" />
          </svg>
          <div className="d-flex justify-content-between align-items-center mt-1" style={{ fontSize: '11px', color: 'rgba(255,255,255,0.85)' }}>
            <span>Hub A → Route 42 → Hub B</span>
            <span style={{ color: '#34d399', fontWeight: 700 }}>ETA 18 mins • On Time</span>
          </div>
        </div>
      );

    case 'jewellery':
    default:
      return (
        <div className="industries-waveform-box mb-3" style={{ padding: '18px' }}>
          <div className="d-flex align-items-center justify-content-between">
            <div className="d-flex align-items-center gap-3">
              <div
                style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, rgba(56,189,248,0.28) 0%, rgba(8,106,216,0.08) 70%)',
                  border: '1px solid rgba(56,189,248,0.45)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#93c5fd',
                  fontSize: '22px',
                }}
              >
                <i className="fas fa-gem"></i>
              </div>
              <div>
                <div style={{ fontSize: '15px', fontWeight: 700, color: '#ffffff' }}>Solitaire Ring Studio</div>
                <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.65)' }}>360° Interactive Customizer</div>
              </div>
            </div>
            <span style={{ fontSize: '11px', fontWeight: 700, color: '#fbbf24', background: 'rgba(251,191,36,0.14)', border: '1px solid rgba(251,191,36,0.35)', padding: '4px 10px', borderRadius: '999px' }}>
              GIA Certified
            </span>
          </div>
          <div className="d-flex gap-2 mt-3">
            {['18K Rose Gold', 'VVS1 Clarity', '1.8 Carat'].map((spec) => (
              <span key={spec} style={{ fontSize: '11px', color: 'rgba(255,255,255,0.85)', background: 'rgba(255,255,255,0.07)', padding: '5px 10px', borderRadius: '999px' }}>
                {spec}
              </span>
            ))}
          </div>
        </div>
      );
  }
}

export default function IndustriesServeSection() {
  const [activeId, setActiveId] = useState<string>(INDUSTRIES[0].id);
  const activeIndustry = INDUSTRIES.find((item) => item.id === activeId) || INDUSTRIES[0];

  return (
    <section className="industries-serve-section">
      <div className="container">
        {/* Section Heading */}
        <div className="row mb-4">
          <div className="col-12 text-center">
            <div className="d-inline-flex align-items-center justify-content-center gap-2 mb-2">
              <span
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  backgroundColor: '#086AD8',
                  display: 'inline-block',
                }}
              />
              <h6
                className="mb-0"
                style={{
                  letterSpacing: '2px',
                  textTransform: 'uppercase',
                  color: '#086AD8',
                  fontWeight: 700,
                  fontSize: '13px',
                }}
              >
                OUR SERVICES
              </h6>
            </div>
            <h2
              className="mx-auto mb-0"
              style={{
                fontSize: 'clamp(26px, 3vw, 38px)',
                fontWeight: 800,
                letterSpacing: '-0.5px',
                lineHeight: 1.25,
                color: '#111827',
              }}
            >
              Industries <span style={{ color: '#086AD8' }}>we serve</span>
            </h2>
          </div>
        </div>

        {/* 8-Tab Horizontal Selector Bar */}
        <div className="industries-tabs-bar mb-4">
          {INDUSTRIES.map((item) => {
            const isActive = item.id === activeIndustry.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className={`industries-tab-btn ${isActive ? 'is-active' : ''}`}
              >
                <i className={item.icon} style={{ fontSize: '16px' }}></i>
                <span>{item.tabLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Active Industry Detail Card */}
        <div className="industries-detail-card">
          <div className="row align-items-center g-4 g-lg-5">
            {/* Left Info & 2x3 Feature Pills */}
            <div className="col-lg-6 text-start">
              <div className="industries-eyebrow-pill mb-3">
                <i className={activeIndustry.icon} style={{ fontSize: '12px' }}></i>
                <span>{activeIndustry.eyebrow}</span>
              </div>
              <h3 className="industries-detail-title mb-2">{activeIndustry.title}</h3>
              <p className="industries-detail-desc mb-4">{activeIndustry.description}</p>

              <div className="row g-2 mb-4">
                {activeIndustry.features.map((feat) => (
                  <div key={feat} className="col-sm-6">
                    <div className="industries-feature-pill">
                      <span className="industries-feature-check">
                        <i className="fas fa-check"></i>
                      </span>
                      <span>{feat}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="d-flex align-items-center gap-2 mb-4" style={{ fontSize: '13px', fontWeight: 600, color: '#086AD8' }}>
                <i className="fas fa-chart-line"></i>
                <span>{activeIndustry.impactText}</span>
              </div>

              <div className="d-flex flex-wrap align-items-center gap-3">
                <Link href={activeIndustry.ctaHref} className="industries-cta-btn">
                  <span>Explore solutions</span>
                  <i className="fas fa-arrow-right ms-2" style={{ fontSize: '13px' }}></i>
                </Link>
                <Link href={activeIndustry.secondaryHref} className="industries-secondary-link">
                  <span>Talk to an expert</span>
                  <i className="fas fa-chevron-right ms-1" style={{ fontSize: '11px' }}></i>
                </Link>
              </div>
            </div>

            {/* Right Dark Live Monitor Preview */}
            <div className="col-lg-6">
              <div className="industries-monitor-card">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div className="d-flex align-items-center gap-2">
                    <span
                      style={{
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        backgroundColor: '#38bdf8',
                        display: 'inline-block',
                      }}
                    />
                    <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '1.2px', color: 'rgba(255,255,255,0.8)' }}>
                      {activeIndustry.monitorTag}
                    </span>
                  </div>
                  <span className="industries-monitor-badge">
                    <i className={`${activeIndustry.icon} me-1`} style={{ fontSize: '11px' }}></i>
                    {activeIndustry.monitorBadge}
                  </span>
                </div>

                {/* Industry-specific Visual */}
                <IndustryVisual industry={activeIndustry} />

                {/* Live Activity Strip */}
                <div className="industries-live-strip mb-3">
                  <div className="d-flex align-items-center gap-2">
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#34d399', display: 'inline-block' }} />
                    <span>{activeIndustry.liveHighlightLeft}</span>
                  </div>
                  <span style={{ color: '#93c5fd', fontWeight: 600 }}>{activeIndustry.liveHighlightRight}</span>
                </div>

                {/* 3 Bottom Metric Tiles */}
                <div className="row g-2">
                  {activeIndustry.stats.map((stat) => (
                    <div key={stat.label} className="col-4">
                      <div className="industries-stat-tile">
                        <div className="industries-stat-label">{stat.label}</div>
                        <div className="industries-stat-value">
                          {stat.value}
                          {stat.unit && <span>{stat.unit}</span>}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
