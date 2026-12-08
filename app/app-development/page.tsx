'use client';

import React from 'react';
import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

export default function AppDevelopmentPage() {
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
                      Mobile Engineering
                    </span>
                  </div>
                  <h1 className="text-white mb-3" style={{ fontSize: 'clamp(32px, 4vw, 50px)', fontWeight: 800, letterSpacing: '-0.5px' }}>
                    Mobile App Development
                  </h1>
                  <ul className="d-flex justify-content-center align-items-center gap-2 list-unstyled text-light" style={{ fontSize: '14px', margin: 0 }}>
                    <li><Link href="/" className="text-white-50 text-decoration-none hover-style-link">Home</Link></li>
                    <li className="text-white-50">/</li>
                    <li className="text-white-50">Services</li>
                    <li className="text-white-50">/</li>
                    <li className="text-color-primary font-weight--bold">App Development</li>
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
                      NATIVE & CROSS-PLATFORM MOBILE APPS
                    </h6>
                    <h2 className="heading mb-30" style={{ fontSize: 'clamp(28px, 3.2vw, 42px)', fontWeight: 700, lineHeight: 1.25 }}>
                      Build intuitive, world-class mobile experiences for <span className="text-color-primary">iOS & Android.</span>
                    </h2>
                    <p className="text-secondary mb-30" style={{ fontSize: '16px', lineHeight: 1.7 }}>
                      From high-utility fintech apps to on-demand marketplaces and enterprise mobility solutions, we build mobile applications that users love returning to. Our engineers leverage Swift, Kotlin, React Native, and Flutter to ensure native fluidity, offline resilience, and frictionless performance.
                    </p>
                    <div className="d-flex flex-wrap gap-3">
                      <Link href="/contact-us" className="ht-btn ht-btn-md">
                        Discuss Your App Idea <i className="fas fa-arrow-right ms-2"></i>
                      </Link>
                      <a href="tel:01228899900" className="btn btn-outline-dark d-inline-flex align-items-center px-4 py-2" style={{ borderRadius: '6px', fontWeight: 600 }}>
                        <i className="fas fa-phone-alt me-2 text-color-primary"></i> Call: 0122 8899900
                      </a>
                    </div>
                  </div>
                </div>

                <div className="col-lg-6">
                  <div className="text-center mb-4">
                    <img
                      src="/assets/img/mobile-tr.png"
                      alt="Mobile App Development Architecture"
                      className="img-fluid"
                      style={{ maxHeight: '380px', width: 'auto', filter: 'drop-shadow(0 25px 40px rgba(0,0,0,0.18))' }}
                    />
                  </div>
                  <div className="p-4 p-xl-5 rounded-4" style={{ backgroundColor: '#f8f9fb', border: '1px solid #e2e8f0', boxShadow: '0 20px 40px rgba(0,0,0,0.04)' }}>
                    <h4 className="mb-4" style={{ fontWeight: 700, color: '#0f172a' }}>Mobile Engineering Capabilities</h4>
                    <div className="d-flex flex-column gap-3">
                      <div className="d-flex gap-3 align-items-start">
                        <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(8, 106, 216, 0.1)', color: '#086ad8', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <i className="fab fa-apple"></i>
                        </div>
                        <div>
                          <h6 className="mb-1" style={{ fontWeight: 700 }}>iOS Native App Development</h6>
                          <p className="text-muted mb-0" style={{ fontSize: '14px' }}>Swift and SwiftUI applications optimized for iPhone, iPad, and Apple ecosystem features.</p>
                        </div>
                      </div>

                      <div className="d-flex gap-3 align-items-start">
                        <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(34, 197, 94, 0.1)', color: '#22c55e', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <i className="fab fa-android"></i>
                        </div>
                        <div>
                          <h6 className="mb-1" style={{ fontWeight: 700 }}>Android Native Development</h6>
                          <p className="text-muted mb-0" style={{ fontSize: '14px' }}>Kotlin and Jetpack Compose apps engineered for performance across millions of devices.</p>
                        </div>
                      </div>

                      <div className="d-flex gap-3 align-items-start">
                        <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(168, 85, 247, 0.1)', color: '#a855f7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <i className="fas fa-layer-group"></i>
                        </div>
                        <div>
                          <h6 className="mb-1" style={{ fontWeight: 700 }}>React Native & Flutter Solutions</h6>
                          <p className="text-muted mb-0" style={{ fontSize: '14px' }}>Single codebase efficiency with 100% native feel and fast time-to-market.</p>
                        </div>
                      </div>

                      <div className="d-flex gap-3 align-items-start">
                        <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(245, 158, 11, 0.1)', color: '#f59e0b', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <i className="fas fa-cloud-upload-alt"></i>
                        </div>
                        <div>
                          <h6 className="mb-1" style={{ fontWeight: 700 }}>App Store Launch & DevOps</h6>
                          <p className="text-muted mb-0" style={{ fontSize: '14px' }}>End-to-end Apple App Store & Google Play approval, CI/CD automated deployment, and analytics.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Development Stages */}
          <div className="section-space--ptb_80" style={{ backgroundColor: '#f8fafc', borderTop: '1px solid #e2e8f0', borderBottom: '1px solid #e2e8f0' }}>
            <div className="container">
              <div className="text-center mb-5">
                <h6 className="text-color-primary font-weight--bold mb-2">OUR PROCESS</h6>
                <h3 className="heading" style={{ fontWeight: 700 }}>From Wireframe to App Store</h3>
              </div>
              <div className="row g-4 text-center">
                {[
                  { step: '01', title: 'Product Architecture', desc: 'Wireframing, user journeys, data flow mapping, and tech stack selection.' },
                  { step: '02', title: 'Interactive Prototype', desc: 'High-fidelity Figma prototypes verified with real user usability testing.' },
                  { step: '03', title: 'Agile Sprints', desc: 'Bi-weekly builds, automated QA testing, offline sync, and API integrations.' },
                  { step: '04', title: 'Launch & Evolution', desc: 'Store submission, crash monitoring, metric tracking, and feature scaling.' },
                ].map((item, idx) => (
                  <div key={idx} className="col-lg-3 col-md-6">
                    <div className="p-4 bg-white rounded-3 shadow-sm border h-100">
                      <span className="badge mb-3 px-3 py-2" style={{ backgroundColor: 'rgba(8, 106, 216, 0.1)', color: '#086ad8', fontSize: '14px', fontWeight: 700 }}>
                        {item.step}
                      </span>
                      <h5 style={{ fontWeight: 700, fontSize: '18px', color: '#0f172a' }}>{item.title}</h5>
                      <p className="text-muted mb-0" style={{ fontSize: '14px', lineHeight: 1.6 }}>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CTA Banner */}
          <div className="cta-image-area_one section-space--ptb_80 cta-bg-image_one text-center text-white">
            <div className="container">
              <h2 className="text-white mb-3" style={{ fontWeight: 700 }}>Have a Mobile App Vision?</h2>
              <p className="text-white-50 mb-4 mx-auto" style={{ maxWidth: '640px', fontSize: '16px' }}>
                Let&apos;s build an app that delights users and scales your business. Contact our mobile architects today.
              </p>
              <div className="d-flex justify-content-center gap-3">
                <Link href="/contact-us" className="ht-btn ht-btn-md">
                  Book a Discovery Call <i className="fas fa-arrow-right ms-2"></i>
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
