'use client';

import React from 'react';
import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

export default function UiUxDesignPage() {
  return (
    <div>
      <Header />

      <div id="main-wrapper">
        <div className="site-wrapper-reveal">
          {/* Breadcrumb Area Start */}
          <div className="breadcrumb-area" style={{ backgroundColor: '#0f172a', padding: '70px 0 60px' }}>
            <div className="container">
              <div className="row">
                <div className="col-12 text-center">
                  <div className="d-inline-flex align-items-center gap-2 px-3 py-1 mb-3 rounded-pill" style={{ backgroundColor: 'rgba(8, 106, 216, 0.15)', border: '1px solid rgba(8, 106, 216, 0.35)' }}>
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#38bdf8' }}></span>
                    <span style={{ fontSize: '12px', fontWeight: 600, color: '#38bdf8', letterSpacing: '1px', textTransform: 'uppercase' }}>
                      Design & Brand Systems
                    </span>
                  </div>
                  <h1 className="text-white mb-3" style={{ fontSize: 'clamp(32px, 4vw, 50px)', fontWeight: 800, letterSpacing: '-0.5px' }}>
                    UI/UX Design & Branding
                  </h1>
                  <ul className="d-flex justify-content-center align-items-center gap-2 list-unstyled text-light" style={{ fontSize: '14px', margin: 0 }}>
                    <li><Link href="/" className="text-white-50 text-decoration-none hover-style-link">Home</Link></li>
                    <li className="text-white-50">/</li>
                    <li className="text-white-50">Services</li>
                    <li className="text-white-50">/</li>
                    <li className="text-color-primary font-weight--bold">UI/UX Design</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          {/* Breadcrumb Area End */}

          {/* Overview Hero Section */}
          <div className="section-space--ptb_100 bg-white">
            <div className="container">
              <div className="row align-items-center">
                <div className="col-lg-6 mb-4 mb-lg-0">
                  <div className="section-title-wrap">
                    <h6 className="section-sub-title mb-20" style={{ color: '#086ad8', letterSpacing: '2px', fontWeight: 700, fontSize: '13px' }}>
                      HUMAN-CENTERED DESIGN EXCELLENCE
                    </h6>
                    <h2 className="heading mb-30" style={{ fontSize: 'clamp(28px, 3.2vw, 42px)', fontWeight: 700, lineHeight: 1.25 }}>
                      Design experiences that captivate users and <span className="text-color-primary">elevate your brand value.</span>
                    </h2>
                    <p className="text-secondary mb-30" style={{ fontSize: '16px', lineHeight: 1.7 }}>
                      Great digital products begin with empathy and deep understanding of user behavior. We craft bespoke visual identities, scalable design systems, and intuitive user interfaces that convert complex software workflows into delightful, effortless digital interactions.
                    </p>
                    <div className="d-flex flex-wrap gap-3">
                      <Link href="/contact-us" className="ht-btn ht-btn-md">
                        Start Your Design Project <i className="fas fa-arrow-right ms-2"></i>
                      </Link>
                      <a href="tel:01228899900" className="btn btn-outline-dark d-inline-flex align-items-center px-4 py-2" style={{ borderRadius: '6px', fontWeight: 600 }}>
                        <i className="fas fa-phone-alt me-2 text-color-primary"></i> Call: 0122 8899900
                      </a>
                    </div>
                  </div>
                </div>

                <div className="col-lg-6">
                  <div className="p-4 p-xl-5 rounded-4" style={{ backgroundColor: '#f8f9fb', border: '1px solid #e2e8f0', boxShadow: '0 20px 40px rgba(0,0,0,0.04)' }}>
                    <h4 className="mb-4" style={{ fontWeight: 700, color: '#0f172a' }}>UI/UX & Creative Deliverables</h4>
                    <div className="d-flex flex-column gap-3">
                      <div className="d-flex gap-3 align-items-start">
                        <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(8, 106, 216, 0.1)', color: '#086ad8', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <i className="fas fa-layer-group"></i>
                        </div>
                        <div>
                          <h6 className="mb-1" style={{ fontWeight: 700 }}>Design Systems & UI Libraries</h6>
                          <p className="text-muted mb-0" style={{ fontSize: '14px' }}>Atomic tokenized design kits in Figma ensuring consistency across web, iOS, and Android.</p>
                        </div>
                      </div>

                      <div className="d-flex gap-3 align-items-start">
                        <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(34, 197, 94, 0.1)', color: '#22c55e', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <i className="fas fa-users"></i>
                        </div>
                        <div>
                          <h6 className="mb-1" style={{ fontWeight: 700 }}>User Research & Usability Testing</h6>
                          <p className="text-muted mb-0" style={{ fontSize: '14px' }}>Persona mapping, stakeholder interviews, heuristic evaluations, and user testing loops.</p>
                        </div>
                      </div>

                      <div className="d-flex gap-3 align-items-start">
                        <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(168, 85, 247, 0.1)', color: '#a855f7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <i className="fas fa-pen-nib"></i>
                        </div>
                        <div>
                          <h6 className="mb-1" style={{ fontWeight: 700 }}>Brand Identity & Visual Guidelines</h6>
                          <p className="text-muted mb-0" style={{ fontSize: '14px' }}>Logo creation, curated typography palettes, illustration style guides, and digital assets.</p>
                        </div>
                      </div>

                      <div className="d-flex gap-3 align-items-start">
                        <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(245, 158, 11, 0.1)', color: '#f59e0b', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <i className="fas fa-magic"></i>
                        </div>
                        <div>
                          <h6 className="mb-1" style={{ fontWeight: 700 }}>Micro-Interactions & Prototyping</h6>
                          <p className="text-muted mb-0" style={{ fontSize: '14px' }}>Smooth animations and interactive prototypes that bring concepts to life before engineering.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Design Toolkit */}
          <div className="section-space--ptb_80" style={{ backgroundColor: '#f8fafc', borderTop: '1px solid #e2e8f0', borderBottom: '1px solid #e2e8f0' }}>
            <div className="container">
              <div className="text-center mb-5">
                <h6 className="text-color-primary font-weight--bold mb-2">DESIGN TOOLKIT</h6>
                <h3 className="heading" style={{ fontWeight: 700 }}>Tools of Our Craft</h3>
              </div>
              <div className="row g-4 text-center justify-content-center">
                {['Figma', 'Adobe Creative Cloud', 'Miro', 'Framer', 'Protopie', 'Spline 3D', 'Lottie / After Effects', 'Storybook'].map((tool, idx) => (
                  <div key={idx} className="col-lg-3 col-md-4 col-sm-6">
                    <div className="p-3 bg-white rounded-3 shadow-sm border h-100 d-flex align-items-center justify-content-center">
                      <span style={{ fontWeight: 600, color: '#1e293b' }}>{tool}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CTA Banner */}
          <div className="cta-image-area_one section-space--ptb_80 cta-bg-image_one text-center text-white">
            <div className="container">
              <h2 className="text-white mb-3" style={{ fontWeight: 700 }}>Transform Your Digital Presence</h2>
              <p className="text-white-50 mb-4 mx-auto" style={{ maxWidth: '640px', fontSize: '16px' }}>
                Let&apos;s collaborate to design a product that stands out in your industry and delivers measurable results.
              </p>
              <div className="d-flex justify-content-center gap-3">
                <Link href="/contact-us" className="ht-btn ht-btn-md">
                  Book a Design Consultation <i className="fas fa-arrow-right ms-2"></i>
                </Link>
                <a href="tel:01228899900" className="btn btn-light px-4 py-2 font-weight--bold d-inline-flex align-items-center" style={{ borderRadius: '6px' }}>
                  <i className="fa fa-phone me-2 text-color-primary"></i> 0122 8899900
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
