'use client';

import React from 'react';
import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

export default function SeoPage() {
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
                      Growth & Organic Visibility
                    </span>
                  </div>
                  <h1 className="text-white mb-3" style={{ fontSize: 'clamp(32px, 4vw, 50px)', fontWeight: 800, letterSpacing: '-0.5px' }}>
                    SEO & Digital Marketing
                  </h1>
                  <ul className="d-flex justify-content-center align-items-center gap-2 list-unstyled text-light" style={{ fontSize: '14px', margin: 0 }}>
                    <li><Link href="/" className="text-white-50 text-decoration-none hover-style-link">Home</Link></li>
                    <li className="text-white-50">/</li>
                    <li className="text-white-50">Services</li>
                    <li className="text-white-50">/</li>
                    <li className="text-color-primary font-weight--bold">SEO & Marketing</li>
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
                      DATA-DRIVEN ORGANIC REACH
                    </h6>
                    <h2 className="heading mb-30" style={{ fontSize: 'clamp(28px, 3.2vw, 42px)', fontWeight: 700, lineHeight: 1.25 }}>
                      Dominate search rankings and turn qualified organic clicks into <span className="text-color-primary">paying customers.</span>
                    </h2>
                    <p className="text-secondary mb-30" style={{ fontSize: '16px', lineHeight: 1.7 }}>
                      Effective SEO isn&apos;t just about keywords—it&apos;s about matching user search intent with frictionless technical execution and compelling content. We analyze your market landscape, engineer authoritative backlink ecosystems, and refine your on-page structure to secure sustainable top rankings.
                    </p>
                    <div className="d-flex flex-wrap gap-3">
                      <Link href="/contact-us" className="ht-btn ht-btn-md">
                        Get a Free SEO Audit <i className="fas fa-arrow-right ms-2"></i>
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
                      src="/assets/img/seo-marketing.png"
                      alt="SEO & Digital Marketing Strategy"
                      className="img-fluid"
                      style={{ maxHeight: '310px', width: 'auto', filter: 'drop-shadow(0 20px 35px rgba(0,0,0,0.09))' }}
                    />
                  </div>
                  <div className="p-4 p-xl-5 rounded-4" style={{ backgroundColor: '#f8f9fb', border: '1px solid #e2e8f0', boxShadow: '0 20px 40px rgba(0,0,0,0.04)' }}>
                    <h4 className="mb-4" style={{ fontWeight: 700, color: '#0f172a' }}>Our SEO & Growth Pillars</h4>
                    <div className="d-flex flex-column gap-3">
                      <div className="d-flex gap-3 align-items-start">
                        <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(8, 106, 216, 0.1)', color: '#086ad8', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <i className="fas fa-search-plus"></i>
                        </div>
                        <div>
                          <h6 className="mb-1" style={{ fontWeight: 700 }}>Technical SEO & Architecture</h6>
                          <p className="text-muted mb-0" style={{ fontSize: '14px' }}>Crawl budget tuning, schema markup, Core Web Vitals optimization, and indexation audits.</p>
                        </div>
                      </div>

                      <div className="d-flex gap-3 align-items-start">
                        <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(34, 197, 94, 0.1)', color: '#22c55e', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <i className="fas fa-chart-line"></i>
                        </div>
                        <div>
                          <h6 className="mb-1" style={{ fontWeight: 700 }}>Keyword Strategy & Content Marketing</h6>
                          <p className="text-muted mb-0" style={{ fontSize: '14px' }}>High-intent search keyword clustering and authoritative editorial content calendars.</p>
                        </div>
                      </div>

                      <div className="d-flex gap-3 align-items-start">
                        <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(168, 85, 247, 0.1)', color: '#a855f7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <i className="fas fa-link"></i>
                        </div>
                        <div>
                          <h6 className="mb-1" style={{ fontWeight: 700 }}>Authoritative Link Building</h6>
                          <p className="text-muted mb-0" style={{ fontSize: '14px' }}>White-hat digital PR and high-authority contextual outreach that builds domain authority.</p>
                        </div>
                      </div>

                      <div className="d-flex gap-3 align-items-start">
                        <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(245, 158, 11, 0.1)', color: '#f59e0b', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <i className="fas fa-map-marker-alt"></i>
                        </div>
                        <div>
                          <h6 className="mb-1" style={{ fontWeight: 700 }}>Local & Global Search Optimization</h6>
                          <p className="text-muted mb-0" style={{ fontSize: '14px' }}>Targeted local map pack dominance and international hreflang optimization.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Metrics Section */}
          <div className="section-space--ptb_80" style={{ backgroundColor: '#f8fafc', borderTop: '1px solid #e2e8f0', borderBottom: '1px solid #e2e8f0' }}>
            <div className="container">
              <div className="row g-4 text-center">
                <div className="col-lg-3 col-6">
                  <h2 style={{ color: '#086ad8', fontWeight: 800, fontSize: '42px' }}>+285%</h2>
                  <p className="text-muted font-weight--bold mb-0">Average Traffic Lift</p>
                </div>
                <div className="col-lg-3 col-6">
                  <h2 style={{ color: '#086ad8', fontWeight: 800, fontSize: '42px' }}>#1 - #3</h2>
                  <p className="text-muted font-weight--bold mb-0">Page 1 Placements</p>
                </div>
                <div className="col-lg-3 col-6">
                  <h2 style={{ color: '#086ad8', fontWeight: 800, fontSize: '42px' }}>4.8x</h2>
                  <p className="text-muted font-weight--bold mb-0">Organic Lead Multiplier</p>
                </div>
                <div className="col-lg-3 col-6">
                  <h2 style={{ color: '#086ad8', fontWeight: 800, fontSize: '42px' }}>100%</h2>
                  <p className="text-muted font-weight--bold mb-0">White-Hat Compliance</p>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Banner */}
          <div className="cta-image-area_one section-space--ptb_80 cta-bg-image_one text-center text-white">
            <div className="container">
              <h2 className="text-white mb-3" style={{ fontWeight: 700 }}>Ready to Outrank Your Competitors?</h2>
              <p className="text-white-50 mb-4 mx-auto" style={{ maxWidth: '640px', fontSize: '16px' }}>
                Schedule an in-depth organic search audit with our senior SEO strategists today.
              </p>
              <div className="d-flex justify-content-center gap-3">
                <Link href="/contact-us" className="ht-btn ht-btn-md">
                  Claim Free SEO Audit <i className="fas fa-arrow-right ms-2"></i>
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
