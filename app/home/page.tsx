'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ProjectInquiryModal from '../../components/ProjectInquiryModal';
import StickyShowcaseSection from '../../components/StickyShowcaseSection';
import OpenPlatformSection from '../../components/OpenPlatformSection';
import IndustriesServeSection from '../../components/IndustriesServeSection';
import FluperShowcaseSections from '../../components/FluperShowcaseSections';
import AboutVentureSection from '../../components/AboutVentureSection';
import PortfolioScaleSection from '../../components/PortfolioScaleSection';
import GenAiModelsSection from '../../components/GenAiModelsSection';
import ProofOfImpactSection from '../../components/ProofOfImpactSection';
import LatestNewsSection from '../../components/LatestNewsSection';
import TechStackWheelSection from '../../components/TechStackWheelSection';
import OurStatsBentoSection from '../../components/OurStatsBentoSection';
import OurServicesPillsSection from '../../components/OurServicesPillsSection';
import NeedAHandSection from '../../components/NeedAHandSection';

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const trustedSectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let rafId = 0;

    const updateCurveOnScroll = () => {
      const el = trustedSectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      // Full curve (1) when entering from bottom; flattens to straight line (0) as user scrolls past
      const start = vh * 0.85;
      const end = vh * 0.2;
      const raw = (rect.top - end) / (start - end);
      const scale = Math.max(0, Math.min(1, raw));
      el.style.setProperty('--curve-scale', scale.toFixed(4));
    };

    const handleScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateCurveOnScroll);
    };

    updateCurveOnScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <div>
      {/* Header component from /index-processing */}
      <Header />
      {/* Middle content & sections from /index-cybersecurity */}
      <div id="main-wrapper">
        <div className="site-wrapper-reveal">
          <div className="bg-white">
            {/* ============ Cybersecurity Hero Start ============ */}
            <div
              className="cybersecurity-hero processing-hero-bg__color position-relative"
              style={{
                position: 'relative',
                overflow: 'hidden',
                minHeight: '680px',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              {/* Background Video */}
              <video
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'right center',
                  zIndex: 0,
                  pointerEvents: 'none',
                }}
              >
                <source src="/assets/img/home-hero-video.mp4" type="video/mp4" />
              </video>

              <div className="container-fluide" style={{ position: 'relative', zIndex: 1, padding: '100px 15px' }}>
                <div className="row align-items-center">
                  <div className="col-lg-7 col-md-10">
                    <div className="cybersecurity-hero-text" style={{ maxWidth: '640px', float: 'none', paddingLeft: 0 }}>
                      {/* Eyebrow Badge */}
                      <div className="hero-anim-badge">
                        <div
                          className="hero-badge-glass d-inline-flex align-items-center mb-3 px-3 py-1 rounded-pill"
                          style={{
                            color: '#000',
                            fontWeight: 700,
                            fontSize: '13px',
                            letterSpacing: '1.5px',
                            textTransform: 'uppercase',
                            border: '1px solid #d2a98e',
                          }}
                        >
                          <span className="hero-pulse-dot me-2" />
                          YOUR VISION, DIGITALLY REALIZED
                        </div>
                      </div>

                      {/* Main Heading */}
                      <h1
                        className="hero-anim-title font-weight--bold mb-25 mt-2"
                        style={{
                          fontSize: 'clamp(32px, 3.8vw, 52px)',
                          lineHeight: 1.2,
                          fontWeight: 700,
                          color: '#111827',
                          letterSpacing: '-0.5px',
                        }}
                      >
                        Ideas Into Reality. <span className="hero-gradient-text">Innovation Into Impact.</span>
                      </h1>

                      {/* Description */}
                      <p
                        className="hero-anim-desc dec-text mb-35"
                        style={{
                          fontSize: '17px',
                          lineHeight: 1.75,
                          color: '#000',
                          maxWidth: '560px',
                        }}
                      >
                        We design powerful websites, intelligent AI solutions, and engaging digital experiences that help ambitious businesses stand out and grow.
                      </p>

                      {/* Buttons */}
                      <div className="hero-anim-btn-wrap hero-button mt-30 d-flex flex-wrap align-items-center gap-3">
                        <Link
                          href="/it-services"
                          className="ht-btn ht-btn-md hero-btn-primary d-inline-flex align-items-center"
                          style={{ textDecoration: 'none' }}
                        >
                          <span>Explore Our Services</span>
                          <span className="hero-arrow ms-2">↗</span>
                        </Link>
                        <Link
                          href="/contact-us"
                          className="ht-btn ht-btn-md hero-btn-secondary d-inline-flex align-items-center"
                          style={{ textDecoration: 'none' }}
                        >
                          <i className="far fa-comment-alt me-2 hero-chat-icon"></i>
                          <span>Let&apos;s Talk</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-5 d-none d-lg-block">
                    {/* Right column kept open to showcase the 3D animated video */}
                  </div>
                </div>
              </div>
            </div>
            {/* ============ Cybersecurity Hero End ============ */}
            {/* ==================== Claim To Excel Area Start ==================== */}
            <div className="claim-to-excel-area section-space--ptb_80">
              <div className="container-fluide">
                <div className="row">
                  <div className="col-lg-12">
                    {/*  section-title-wrap Start  */}
                    <div className="section-title-wrap text-center section-space--mb_40">
                      <h6 className="section-sub-title mb-10" style={{ letterSpacing: '2px', textTransform: 'uppercase', color: '#086AD8', fontWeight: 700, fontSize: '13px' }}>
                        THE TECHNORIKA DIFFERENCE
                      </h6>
                      <h2 className="heading mb-15" style={{ fontSize: 'clamp(24px, 2.8vw, 34px)', lineHeight: 1.25, fontWeight: 700 }}>
                        Your Business Goals. <span className="text-color-primary">Our Digital Expertise.</span>
                      </h2>
                      <p className="text mx-auto" style={{ maxWidth: '640px', color: '#696969', fontSize: '14.5px', lineHeight: 1.6 }}>
                        We bring design, development, and digital strategy together to help you build better products, reach more customers, and grow with confidence.
                      </p>
                    </div>
                    {/*  section-title-wrap Start  */}
                  </div>
                </div>

                <div className="row">
                  <div className="col-lg-12">
                    <div className="claim-grid-group" style={{ gridColumnGap: '16px', gridRowGap: '16px' }}>
                      {/* Card 01 */}
                      <div className="ht-box-icon style-04 h-100">
                        <div className="icon-box-wrap color-one h-100 d-flex flex-column" style={{ padding: '26px 20px', borderRadius: '8px' }}>
                          <div className="icon" style={{ top: '22px', right: '20px', fontSize: '38px', opacity: 0.35 }}>
                            <span className="icon-basic-anticlockwise"></span>
                          </div>
                          <div className="content">
                            <h6 className="sub-heading" style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '8px' }}>01 · UNDERSTAND</h6>
                            <h5 className="heading" style={{ fontWeight: 700, lineHeight: 1.3, marginBottom: '12px' }}>Built Around Your Goals</h5>
                            <p className="text" style={{ lineHeight: 1.6, color: '#555', marginBottom: 0 }}>Understanding your business, your audience, and what success looks like.</p>
                          </div>
                        </div>
                      </div>

                      {/* Card 02 */}
                      <div className="ht-box-icon style-04 h-100">
                        <div className="icon-box-wrap color-two h-100 d-flex flex-column" style={{ padding: '26px 20px', borderRadius: '8px' }}>
                          <div className="icon" style={{ top: '22px', right: '20px', fontSize: '38px', opacity: 0.35 }}>
                            <span className="icon-basic-life-buoy"></span>
                          </div>
                          <div className="content">
                            <h6 className="sub-heading" style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '8px' }}>02 · STRATEGIZE</h6>
                            <h5 className="heading" style={{ fontWeight: 700, lineHeight: 1.3, marginBottom: '12px' }}>The Right Solution</h5>
                            <p className="text" style={{ lineHeight: 1.6, color: '#555', marginBottom: 0 }}>The right tech strategy across web, mobile apps, AI, and growth.</p>
                          </div>
                        </div>
                      </div>

                      {/* Card 03 */}
                      <div className="ht-box-icon style-04 h-100">
                        <div className="icon-box-wrap color-three h-100 d-flex flex-column" style={{ padding: '26px 20px', borderRadius: '8px' }}>
                          <div className="icon" style={{ top: '22px', right: '20px', fontSize: '38px', opacity: 0.35 }}>
                            <span className="icon-basic-world"></span>
                          </div>
                          <div className="content">
                            <h6 className="sub-heading" style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '8px' }}>03 · CREATE</h6>
                            <h5 className="heading" style={{ fontWeight: 700, lineHeight: 1.3, marginBottom: '12px' }}>Design & Technology</h5>
                            <p className="text" style={{ lineHeight: 1.6, color: '#555', marginBottom: 0 }}>Intuitive design and dependable engineering that deliver real impact.</p>
                          </div>
                        </div>
                      </div>

                      {/* Card 04 */}
                      <div className="ht-box-icon style-04 h-100">
                        <div className="icon-box-wrap color-four h-100 d-flex flex-column" style={{ padding: '26px 20px', borderRadius: '8px' }}>
                          <div className="icon" style={{ top: '22px', right: '20px', fontSize: '38px', opacity: 0.35 }}>
                            <span className="icon-basic-case"></span>
                          </div>
                          <div className="content">
                            <h6 className="sub-heading" style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '8px' }}>04 · DELIVER</h6>
                            <h5 className="heading" style={{ fontWeight: 700, lineHeight: 1.3, marginBottom: '12px' }}>From Idea to Launch</h5>
                            <p className="text" style={{ lineHeight: 1.6, color: '#555', marginBottom: 0 }}>Turning requirements into polished digital products with clear execution.</p>
                          </div>
                        </div>
                      </div>

                      {/* Card 05 */}
                      <div className="ht-box-icon style-04 h-100">
                        <div className="icon-box-wrap color-five h-100 d-flex flex-column" style={{ padding: '26px 20px', borderRadius: '8px' }}>
                          <div className="icon" style={{ top: '22px', right: '20px', fontSize: '38px', opacity: 0.35 }}>
                            <span className="icon-basic-lock"></span>
                          </div>
                          <div className="content">
                            <h6 className="sub-heading" style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '8px' }}>05 · GROW</h6>
                            <h5 className="heading" style={{ fontWeight: 700, lineHeight: 1.3, marginBottom: '12px' }}>Built for What&apos;s Next</h5>
                            <p className="text" style={{ lineHeight: 1.6, color: '#555', marginBottom: 0 }}>Scalable digital foundations engineered to evolve with your business.</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="row row--10 align-items-stretch mt-40">
                  {/* Left Banner — Have a Project in Mind */}
                  <div className="col-lg-7 d-flex mb-3 mb-lg-0">
                    <div
                      onClick={() => setIsProjectModalOpen(true)}
                      className="success-stories-wrap p-4 p-md-5 d-flex align-items-center w-100"
                      style={{
                        borderRadius: '8px',
                        cursor: 'pointer',
                        transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                      }}
                    >
                      <div className="modern-number-01 me-4 text-center d-none d-sm-block" style={{ minWidth: '90px' }}>
                        <div style={{ fontSize: '32px', color: '#086AD8', lineHeight: 1, marginBottom: '8px' }}>
                          <i className="fas fa-lightbulb"></i>
                        </div>
                        <p style={{ fontWeight: 700, letterSpacing: '0.8px', fontSize: '11px', color: '#086AD8', marginBottom: 0 }}>HAVE A PROJECT?</p>
                      </div>
                      <div className="content">
                        <h4 className="heading mb-10" style={{ fontWeight: 700, lineHeight: 1.3 }}>Let&apos;s Turn Your Idea Into Something Real.</h4>
                        <p className="text mb-20" style={{ color: '#696969', lineHeight: 1.6 }}>
                          Tell us about your project — let&apos;s explore how to bring your digital vision to life.
                        </p>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setIsProjectModalOpen(true);
                          }}
                          className="ht-btn ht-btn-md d-inline-flex align-items-center"
                          style={{ border: 'none', cursor: 'pointer' }}
                        >
                          <i className="far fa-comment-alt me-2"></i> Discuss Your Project <i className="fas fa-arrow-right ms-2"></i>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Right Banner — Quick Direct Connect (Left as is, handles direct call) */}
                  <div className="col-lg-5 d-flex">
                    <div className="modern-it-newsletters-wrap text-center p-4 p-md-5 d-flex flex-column justify-content-center w-100" style={{ borderRadius: '8px' }}>
                      <div className="section-title mb-20">
                        <h4 className="heading mb-10" style={{ fontWeight: 700, lineHeight: 1.3 }}>Every Great Project Starts With a Conversation.</h4>
                        <p className="text" style={{ color: '#696969', lineHeight: 1.6, marginBottom: 0 }}>
                          Talk directly with our team to discuss your goals and get immediate answers.
                        </p>
                      </div>

                      <div className="button-wrap d-flex flex-column flex-sm-row gap-2 justify-content-center">
                        <a
                          href="tel:01228899900"
                          className="ht-btn ht-btn-md d-flex align-items-center justify-content-center gap-2"
                          style={{ textDecoration: 'none' }}
                        >
                          <i className="fa fa-phone me-1"></i>
                          <span>Call: 0122 8899900</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Project Inquiry Modal Popup */}
                <ProjectInquiryModal
                  isOpen={isProjectModalOpen}
                  onClose={() => setIsProjectModalOpen(false)}
                />

              </div>
            </div>
            {/* ==================== Claim To Excel Area End ==================== */}

            {/* =========== Trusted Businesses Logo Strip Start ========== */}
            <section ref={trustedSectionRef} className="trusted-clients-blue-section">
              <div className="container-fluide">
                <div className="row mb-4">
                  <div className="col-12">
                    <h4
                      className="mb-0"
                      style={{
                        color: 'rgba(255, 255, 255, 0.92)',
                        fontSize: 'clamp(18px, 2vw, 22px)',
                        fontWeight: 400,
                        letterSpacing: '-0.2px',
                      }}
                    >
                      Building Success Stories with{' '}
                      <strong style={{ color: '#ffffff', fontWeight: 700 }}>500+</strong>{' '}
                      Businesses
                    </h4>
                  </div>
                </div>
              </div>

              <div className="trusted-clients-marquee-wrap">
                <div className="trusted-clients-marquee-track">
                  {[0, 1].map((dupIndex) => (
                    <div key={dupIndex} className="d-flex align-items-center" style={{ gap: '16px' }}>
                      {/* Brand 1 */}
                      <div className="trusted-logo-card" aria-label="NexaCloud">
                        <svg width="132" height="28" viewBox="0 0 132 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M6 20V8L14 16V8" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
                          <circle cx="14" cy="8" r="2" fill="#FFFFFF"/>
                          <text x="24" y="19" fill="#FFFFFF" fontSize="16" fontWeight="700" letterSpacing="-0.3">NexaCloud</text>
                        </svg>
                      </div>

                      {/* Brand 2 */}
                      <div className="trusted-logo-card" aria-label="VeloPay">
                        <svg width="124" height="28" viewBox="0 0 124 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M6 8L12 20L18 8" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
                          <text x="26" y="19" fill="#FFFFFF" fontSize="16" fontWeight="800" letterSpacing="0.6">VELOPAY</text>
                        </svg>
                      </div>

                      {/* Brand 3 */}
                      <div className="trusted-logo-card" aria-label="AetherAI">
                        <svg width="126" height="28" viewBox="0 0 126 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <polygon points="12,5 20,21 4,21" stroke="#FFFFFF" strokeWidth="2.2" strokeLinejoin="round"/>
                          <circle cx="12" cy="15" r="2" fill="#FFFFFF"/>
                          <text x="27" y="19" fill="#FFFFFF" fontSize="16" fontWeight="700" letterSpacing="-0.2">AetherAI</text>
                        </svg>
                      </div>

                      {/* Brand 4 */}
                      <div className="trusted-logo-card" aria-label="Kinetix">
                        <svg width="122" height="28" viewBox="0 0 122 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <rect x="5" y="7" width="14" height="14" rx="3" stroke="#FFFFFF" strokeWidth="2.2"/>
                          <path d="M9 14H15M12 11V17" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round"/>
                          <text x="26" y="19" fill="#FFFFFF" fontSize="16" fontWeight="800" fontStyle="italic" letterSpacing="0.4">KINETIX</text>
                        </svg>
                      </div>

                      {/* Brand 5 */}
                      <div className="trusted-logo-card" aria-label="Zenvia">
                        <svg width="114" height="28" viewBox="0 0 114 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <circle cx="12" cy="14" r="7" stroke="#FFFFFF" strokeWidth="2.2"/>
                          <circle cx="12" cy="14" r="2.5" fill="#FFFFFF"/>
                          <text x="26" y="19" fill="#FFFFFF" fontSize="17" fontWeight="700" letterSpacing="-0.4">zenvia</text>
                        </svg>
                      </div>

                      {/* Brand 6 */}
                      <div className="trusted-logo-card" aria-label="FinStack">
                        <svg width="124" height="28" viewBox="0 0 124 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M5 10H19M5 14H16M5 18H13" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round"/>
                          <text x="26" y="19" fill="#FFFFFF" fontSize="16" fontWeight="700" letterSpacing="-0.2">FinStack</text>
                        </svg>
                      </div>

                      {/* Brand 7 */}
                      <div className="trusted-logo-card" aria-label="Orbital">
                        <svg width="118" height="28" viewBox="0 0 118 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <ellipse cx="13" cy="14" rx="8" ry="4" transform="rotate(-25 13 14)" stroke="#FFFFFF" strokeWidth="2"/>
                          <circle cx="13" cy="14" r="2.5" fill="#FFFFFF"/>
                          <text x="27" y="19" fill="#FFFFFF" fontSize="16" fontWeight="700" letterSpacing="0.5">ORBITAL</text>
                        </svg>
                      </div>

                      {/* Brand 8 */}
                      <div className="trusted-logo-card" aria-label="NovaCart">
                        <svg width="130" height="28" viewBox="0 0 130 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <rect x="5" y="8" width="13" height="12" rx="2" stroke="#FFFFFF" strokeWidth="2.1"/>
                          <path d="M8.5 8V6.5C8.5 5.1 9.8 4 11.5 4C13.2 4 14.5 5.1 14.5 6.5V8" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round"/>
                          <text x="25" y="19" fill="#FFFFFF" fontSize="16" fontWeight="700" letterSpacing="-0.3">NovaCart</text>
                        </svg>
                      </div>

                      {/* Brand 9 */}
                      <div className="trusted-logo-card" aria-label="StrataOps">
                        <svg width="134" height="28" viewBox="0 0 134 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M12 5L20 10L12 15L4 10L12 5Z" stroke="#FFFFFF" strokeWidth="2" strokeLinejoin="round"/>
                          <path d="M4 15L12 20L20 15" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          <text x="26" y="19" fill="#FFFFFF" fontSize="16" fontWeight="700" letterSpacing="0.2">StrataOps</text>
                        </svg>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Curved bottom divider that flattens into a straight line on scroll */}
              <svg
                className="trusted-clients-bottom-curve"
                viewBox="0 0 1440 68"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M0,68 Q720,0 1440,68 L1440,68 L0,68 Z" fill="#eef5ff" />
              </svg>
            </section>
            {/* =========== Trusted Businesses Logo Strip End ========== */}

            {/* =========== Sticky Stacking Showcase Section Start ========== */}
            <StickyShowcaseSection />
            {/* =========== Sticky Stacking Showcase Section End ========== */}

            {/* =========== Open Platform Expanding Section Start ========== */}
            <OpenPlatformSection />
            {/* =========== Open Platform Expanding Section End ========== */}

            {/* =========== Industries We Serve Section Start ========== */}
            <IndustriesServeSection />
            {/* =========== Industries We Serve Section End ========== */}

            {/* =========== Services Bento Grid Area Start (Commented Out) ========== */}
            {false && (
            <div className="software-innovation-about-company-area software-innovation-about-bg section-space--ptb_80">
              <div className="container-fluide">
                {/* Section Title Wrap */}
                <div className="row mb-4">
                  <div className="col-lg-12">
                    <div className="section-title-wrap text-center">
                      <div className="d-inline-flex align-items-center justify-content-center gap-2 mb-2">
                        <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#086AD8', display: 'inline-block' }}></span>
                        <h6 className="section-sub-title mb-0" style={{ letterSpacing: '2px', textTransform: 'uppercase', color: '#086AD8', fontWeight: 700, fontSize: '13px' }}>
                          OUR CORE EXPERTISE
                        </h6>
                      </div>
                      <h2 className="heading mx-auto mb-0" style={{ fontSize: 'clamp(26px, 3vw, 38px)', fontWeight: 700, letterSpacing: '-0.5px', lineHeight: 1.25, maxWidth: '780px' }}>
                        End-to-End Digital Solutions <br />
                        <span className="text-color-primary">Engineered to Drive Real Growth.</span>
                      </h2>
                    </div>
                  </div>
                </div>

                {/* Bento Grid: 3 Columns matching reference image with balanced compact height */}
                <div className="row g-3 g-xl-4 align-items-stretch">
                  {/* Left Column (2 Stacked Cards: Web Dev & SEO) */}
                  <div className="col-lg-4 col-md-6 d-flex flex-column gap-3">
                    {/* Card 1: Web Development */}
                    <Link
                      href="/web-development"
                      className="bento-card-interactive p-3 p-xl-4 pb-0 justify-content-between overflow-hidden position-relative"
                      style={{
                        backgroundColor: '#f8f9fb',
                        borderRadius: '20px',
                        boxShadow: '0 8px 24px rgba(0,0,0,0.02)',
                        minHeight: '260px',
                        flex: '1',
                      }}
                    >
                      <div>
                        <h3 style={{ fontSize: '22px', fontWeight: 700, color: '#111827', letterSpacing: '-0.3px', marginBottom: '6px' }}>
                          Web Development
                        </h3>
                        <p style={{ fontSize: '13.5px', lineHeight: 1.5, color: '#4b5563', marginBottom: '12px' }}>
                          Custom websites and scalable web applications engineered for speed, responsiveness, and real business results.
                        </p>
                        <div className="mb-2">
                          <span className="bento-action-btn">
                            Explore Web Development <i className="fas fa-arrow-right"></i>
                          </span>
                        </div>
                      </div>

                      {/* Web Development Showcase Image */}
                      <div className="position-relative mt-auto pt-1 d-flex justify-content-center align-items-end" style={{ width: '100%' }}>
                        <img
                          src="/assets/img/web-developnemnt.png"
                          alt="Web Development Showcase"
                          className="img-fluid bento-showcase-img"
                          style={{
                            width: '100%',
                            maxHeight: '115px',
                            objectFit: 'contain',
                            objectPosition: 'bottom center',
                            filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.08))',
                            display: 'block',
                          }}
                        />
                      </div>
                    </Link>

                    {/* Card 2: SEO & Digital Marketing */}
                    <Link
                      href="/seo"
                      className="bento-card-interactive p-3 p-xl-4 pb-0 justify-content-between overflow-hidden position-relative"
                      style={{
                        backgroundColor: '#f8f9fb',
                        borderRadius: '20px',
                        boxShadow: '0 8px 24px rgba(0,0,0,0.02)',
                        minHeight: '260px',
                        flex: '1',
                      }}
                    >
                      <div>
                        <h3 style={{ fontSize: '22px', fontWeight: 700, color: '#111827', letterSpacing: '-0.3px', marginBottom: '6px' }}>
                          SEO & Marketing
                        </h3>
                        <p style={{ fontSize: '13.5px', lineHeight: 1.5, color: '#4b5563', marginBottom: '12px' }}>
                          Data-driven search optimization strategies that boost your Google ranking and convert visitors into customers.
                        </p>
                        <div className="mb-2">
                          <span className="bento-action-btn">
                            Explore SEO &amp; Marketing <i className="fas fa-arrow-right"></i>
                          </span>
                        </div>
                      </div>

                      {/* SEO & Marketing Showcase Image */}
                      <div className="position-relative mt-auto pt-1 d-flex justify-content-center align-items-end" style={{ width: '100%' }}>
                        <img
                          src="/assets/img/seo-marketing.png"
                          alt="SEO & Marketing Showcase"
                          className="img-fluid bento-showcase-img"
                          style={{
                            width: '100%',
                            maxHeight: '115px',
                            objectFit: 'contain',
                            objectPosition: 'bottom center',
                            filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.08))',
                            display: 'block',
                          }}
                        />
                      </div>
                    </Link>
                  </div>

                  {/* Center Column (Tall Phone Showcase: App Development) */}
                  <div className="col-lg-4 col-md-6 d-flex">
                    <Link
                      href="/app-development"
                      className="bento-card-interactive p-3 p-xl-4 pb-0 justify-content-between overflow-hidden position-relative w-100"
                      style={{
                        backgroundColor: '#f8f9fb',
                        borderRadius: '20px',
                        boxShadow: '0 8px 24px rgba(0,0,0,0.02)',
                        minHeight: '536px',
                        isolation: 'isolate',
                      }}
                    >
                      <div>
                        <h3 style={{ fontSize: '22px', fontWeight: 700, color: '#111827', letterSpacing: '-0.3px', marginBottom: '6px' }}>
                          App Development
                        </h3>
                        <p style={{ fontSize: '13.5px', lineHeight: 1.5, color: '#4b5563', marginBottom: '14px' }}>
                          Native iOS and Android mobile applications crafted for intuitive user journeys and flawless performance.
                        </p>
                        <div className="mb-3">
                          <span className="bento-action-btn">
                            Explore App Development <i className="fas fa-arrow-right"></i>
                          </span>
                        </div>
                      </div>

                      {/* Mobile App Showcase Image (mobile-tr.png) - Big phone showcase with bottom half submerged and TR logo prominently displayed */}
                      <div
                        className="position-relative mt-auto d-flex justify-content-center align-items-end"
                        style={{ width: '100%', overflow: 'visible' }}
                      >
                        <img
                          src="/assets/img/mobile-tr.png"
                          alt="Mobile App Development Showcase"
                          className="img-fluid bento-showcase-img"
                          style={{
                            width: '275px',
                            maxWidth: '85%',
                            height: 'auto',
                            objectFit: 'contain',
                            objectPosition: 'top center',
                            filter: 'drop-shadow(0 18px 32px rgba(15, 23, 42, 0.16))',
                            display: 'block',
                            marginBottom: '-145px',
                          }}
                        />
                      </div>
                    </Link>
                  </div>

                  {/* Right Column (2 Stacked Cards: E-Commerce & UI/UX) */}
                  <div className="col-lg-4 col-md-12 d-flex flex-column gap-3">
                    {/* Card 4: E-Commerce Solutions */}
                    <Link
                      href="/ecommerce"
                      className="bento-card-interactive p-3 p-xl-4 pb-0 justify-content-between overflow-hidden position-relative"
                      style={{
                        backgroundColor: '#f8f9fb',
                        borderRadius: '20px',
                        boxShadow: '0 8px 24px rgba(0,0,0,0.02)',
                        minHeight: '260px',
                        flex: '1',
                      }}
                    >
                      <div>
                        <h3 style={{ fontSize: '22px', fontWeight: 700, color: '#111827', letterSpacing: '-0.3px', marginBottom: '6px' }}>
                          E-Commerce Solutions
                        </h3>
                        <p style={{ fontSize: '13.5px', lineHeight: 1.5, color: '#4b5563', marginBottom: '12px' }}>
                          High-converting online storefronts with frictionless checkouts that accelerate your digital sales.
                        </p>
                        <div className="mb-2">
                          <span className="bento-action-btn">
                            Explore E-Commerce <i className="fas fa-arrow-right"></i>
                          </span>
                        </div>
                      </div>

                      {/* E-Commerce Solutions Showcase Image */}
                      <div className="position-relative mt-auto pt-1 d-flex justify-content-center align-items-end" style={{ width: '100%' }}>
                        <img
                          src="/assets/img/e-commerce-developnment.png"
                          alt="E-Commerce Solutions Showcase"
                          className="img-fluid bento-showcase-img"
                          style={{
                            width: '100%',
                            maxHeight: '115px',
                            objectFit: 'contain',
                            objectPosition: 'bottom center',
                            filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.08))',
                            display: 'block',
                          }}
                        />
                      </div>
                    </Link>

                    {/* Card 5: UI/UX & Brand Design */}
                    <Link
                      href="/ui-ux-design"
                      className="bento-card-interactive p-3 p-xl-4 pb-0 justify-content-between overflow-hidden position-relative"
                      style={{
                        backgroundColor: '#f8f9fb',
                        borderRadius: '20px',
                        boxShadow: '0 8px 24px rgba(0,0,0,0.02)',
                        minHeight: '260px',
                        flex: '1',
                      }}
                    >
                      <div>
                        <h3 style={{ fontSize: '22px', fontWeight: 700, color: '#111827', letterSpacing: '-0.3px', marginBottom: '6px' }}>
                          UI/UX & Branding
                        </h3>
                        <p style={{ fontSize: '13.5px', lineHeight: 1.5, color: '#4b5563', marginBottom: '12px' }}>
                          Distinctive brand visual identities and intuitive interfaces that create memorable user experiences.
                        </p>
                        <div className="mb-2">
                          <span className="bento-action-btn">
                            Explore UI/UX Design <i className="fas fa-arrow-right"></i>
                          </span>
                        </div>
                      </div>

                      {/* UI/UX & Branding Showcase Image */}
                      <div className="position-relative mt-auto pt-1 d-flex justify-content-center align-items-end" style={{ width: '100%' }}>
                        <img
                          src="/assets/img/ui-ux-design.png"
                          alt="UI/UX & Branding Showcase"
                          className="img-fluid bento-showcase-img"
                          style={{
                            width: '100%',
                            maxHeight: '115px',
                            objectFit: 'contain',
                            objectPosition: 'bottom center',
                            filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.08))',
                            display: 'block',
                          }}
                        />
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            )}
            {/* =========== Services Bento Grid Area End ========== */}

            {/* =========== Fluper-Style ICT Slider & Featured Showcase Start ========== */}
            <FluperShowcaseSections />
            {/* =========== Fluper-Style ICT Slider & Featured Showcase End ========== */}
            {/* ========== Call to Action Area Start ============ */}
            <div className="cta-image-area_one section-space--ptb_80 cta-theme-gradient-one">
              <div className="container">
                <div className="row align-items-center g-4">
                  <div className="col-xl-8 col-lg-7">
                    <div className="cta-content md-text-center">
                      <h3 className="heading text-white mb-0">
                        We run all kinds of IT services that vow your{' '}
                        <span style={{ color: '#D3A88A' }}>success</span>
                      </h3>
                    </div>
                  </div>
                  <div className="col-xl-4 col-lg-5">
                    <div className="cta-button-group--one d-flex flex-wrap justify-content-lg-end justify-content-center gap-3">
                      <Link href="/contact-us" className="fluper-btn-primary">
                        <i className="far fa-comment-alt me-2"></i>
                        <span>Let&apos;s talk</span>
                      </Link>
                      <Link href="/it-services" className="fluper-btn-secondary">
                        <i className="fas fa-info-circle me-2"></i>
                        <span>Get info</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* ========== Call to Action Area End ============ */}
            {/* ====================  gradation process area ==================== */}
            <div className="gradation-process-area section-space--ptb_100">
              <div className="container-fluide">

                <div className="row">
                  <div className="col-lg-12">
                    <div className="gradation-title-wrapper section-space--mb_60">
                      <div className="gradation-title-wrap ">
                        <h6 className="section-sub-title text-black mb-20">How we works</h6>
                        <h4 className="heading">How it helps <span className="text-color-primary">your <br /> business succeed</span></h4>
                      </div>


                      <div className="gradation-sub-heading">
                        <h3 className="heading"><mark>04</mark> Steps</h3>
                      </div>
                    </div>

                  </div>
                </div>

                <div className="row">
                  <div className="col-lg-12">
                    <div className="ht-gradation style-01">
                      {/*  Single item gradation Start  */}
                      <div className="item item-1 animate  wow fadeInRight" data-wow-delay="0.1s">
                        <div className="line"></div>
                        <div className="circle-wrap">
                          <div className="mask">
                            <div className="wave-pulse wave-pulse-1"></div>
                            <div className="wave-pulse wave-pulse-2"></div>
                            <div className="wave-pulse wave-pulse-3"></div>
                          </div>

                          <h6 className="circle">1</h6>
                        </div>

                        <div className="content-wrap">

                          <h6 className="heading">01. Discussion</h6>

                          <div className="text">We meet customers in set place to discuss the details about needs and demands before proposing a plan.</div>

                          <a className="gradation-btn" href="#">
                            <span className="button-text" data-text="Look more">
                              Look more </span>
                            <span className="button-icon fas fa-arrow-right">
                            </span></a>
                        </div>
                      </div>
                      {/*  Single item gradation End  */}

                      {/*  Single item gradation Start  */}
                      <div className="item item-1 animate  wow fadeInRight" data-wow-delay="0.15s">
                        <div className="line"></div>
                        <div className="circle-wrap">
                          <div className="mask">
                            <div className="wave-pulse wave-pulse-1"></div>
                            <div className="wave-pulse wave-pulse-2"></div>
                            <div className="wave-pulse wave-pulse-3"></div>
                          </div>

                          <h6 className="circle">2</h6>
                        </div>

                        <div className="content-wrap">

                          <h6 className="heading">02. Concepts &amp; Initatives</h6>

                          <div className="text">Our experts come up with all kinds of ideas and initiatives for delivering the best solutions for IT services chosen.</div>

                          <a className="gradation-btn" href="#">
                            <span className="button-text" data-text="Look more">
                              Look more </span>
                            <span className="button-icon fas fa-arrow-right">
                            </span></a>
                        </div>
                      </div>
                      {/*  Single item gradation End  */}

                      {/*  Single item gradation Start  */}
                      <div className="item item-1 animate  wow fadeInRight" data-wow-delay="0.20s">
                        <div className="line"></div>
                        <div className="circle-wrap">
                          <div className="mask">
                            <div className="wave-pulse wave-pulse-1"></div>
                            <div className="wave-pulse wave-pulse-2"></div>
                            <div className="wave-pulse wave-pulse-3"></div>
                          </div>

                          <h6 className="circle">3</h6>
                        </div>

                        <div className="content-wrap">

                          <h6 className="heading">03. Testing &amp; Trying</h6>

                          <div className="text">After agreeing on the ideas and plans, we will conduct as scheduled and give comments on the results &amp; adaptations.</div>

                          <a className="gradation-btn" href="#">
                            <span className="button-text" data-text="Look more">
                              Look more </span>
                            <span className="button-icon fas fa-arrow-right">
                            </span></a>
                        </div>
                      </div>
                      {/*  Single item gradation End  */}

                      {/*  Single item gradation Start  */}
                      <div className="item item-1 animate wow fadeInRight" data-wow-delay="0.25s">
                        <div className="line"></div>
                        <div className="circle-wrap">
                          <div className="mask">
                            <div className="wave-pulse wave-pulse-1"></div>
                            <div className="wave-pulse wave-pulse-2"></div>
                            <div className="wave-pulse wave-pulse-3"></div>
                          </div>

                          <h6 className="circle">4</h6>
                        </div>

                        <div className="content-wrap">

                          <h6 className="heading">04. Execute &amp; install</h6>

                          <div className="text">Once the final plan is approved, everything will be conducted according to the agreed contract.</div>

                          <a className="gradation-btn" href="#">
                            <span className="button-text" data-text="Look more">
                              Look more </span>
                            <span className="button-icon fas fa-arrow-right">
                            </span></a>
                        </div>
                      </div>
                      {/*  Single item gradation End  */}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* ====================  End of gradation process area  ==================== */}

            {/* =========== About Venture Section Start ========== */}
            <AboutVentureSection />
            {/* =========== About Venture Section End ========== */}

            {/* =========== Portfolio Scale Section Start ========== */}
            <PortfolioScaleSection />
            {/* =========== Portfolio Scale Section End ========== */}

            {/* =========== GenAI Models Section Start ========== */}
            <GenAiModelsSection onCardClick={() => setIsProjectModalOpen(true)} />
            {/* =========== GenAI Models Section End ========== */}

            {/* =========== Proof of Impact Section Start ========== */}
            <ProofOfImpactSection />
            {/* =========== Proof of Impact Section End ========== */}

            {/* =========== Latest News Section Start ========== */}
            <LatestNewsSection />
            {/* =========== Latest News Section End ========== */}

            {/* =========== Technology Stack Wheel Section Start ========== */}
            <TechStackWheelSection />
            {/* =========== Technology Stack Wheel Section End ========== */}

            {/* =========== Our Stats Bento Section Start ========== */}
            <OurStatsBentoSection />
            {/* =========== Our Stats Bento Section End ========== */}

            {/* =========== Our Services Pills Section Start ========== */}
            <OurServicesPillsSection onBadgeClick={() => setIsProjectModalOpen(true)} />
            {/* =========== Our Services Pills Section End ========== */}
          </div>
        </div>

        {/* Need a Hand Consultation Section */}
        <NeedAHandSection />

        {/* Footer component from http://localhost:3000/ */}
        <Footer />
      </div>
    </div>
  );
}
