'use client';

import React from 'react';
import Link from 'next/link';

export default function Header() {
  return (
    <div className="header-area">
      <div className="header-top-bar-info d-none d-lg-block" style={{ backgroundColor: '#000', color: '#d1d5db', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <div className="container-fluide">
          <div className="row align-items-center py-2">
            {/* Left side: Phone number & Email */}
            <div className="col-lg-5 col-md-6">
              <div className="top-bar-left d-flex align-items-center gap-4" style={{ fontSize: '13px' }}>
                <a href="tel:01228899900" className="info-link text-light hover-style-link" style={{ textDecoration: 'none' }}>
                  <i className="info-icon fa fa-phone text-color-secondary me-2"></i>
                  <span className="info-text"><strong>0122 8899900</strong></span>
                </a>
                <a href="mailto:contact@mitech.com" className="info-link text-light hover-style-link" style={{ textDecoration: 'none' }}>
                  <i className="info-icon far fa-envelope text-color-secondary me-2"></i>
                  <span className="info-text">contact@mitech.com</span>
                </a>
              </div>
            </div>

            {/* Right side: Location, Working Hours & Social Media Icons */}
            <div className="col-lg-7 col-md-6">
              <div className="top-bar-right d-flex align-items-center justify-content-end gap-3 gap-lg-4" style={{ fontSize: '13px' }}>
                <div className="info-item text-light d-flex align-items-center">
                  <i className="info-icon fa fa-map-marker-alt text-color-secondary me-2"></i>
                  <span className="info-text">San Francisco, CA</span>
                </div>

                <div className="info-item text-light d-flex align-items-center">
                  <i className="info-icon far fa-clock text-color-secondary me-2"></i>
                  <span className="info-text">Mon - Fri: 8:00 AM - 6:00 PM</span>
                </div>

                <div className="top-bar-social-links d-flex align-items-center gap-3 border-start ps-3" style={{ borderColor: 'rgba(255,255,255,0.2)' }}>
                  <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-link text-light hover-style-link" aria-label="Twitter">
                    <i className="fab fa-twitter"></i>
                  </a>
                  <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-link text-light hover-style-link" aria-label="Facebook">
                    <i className="fab fa-facebook-f"></i>
                  </a>
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-link text-light hover-style-link" aria-label="Instagram">
                    <i className="fab fa-instagram"></i>
                  </a>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link text-light hover-style-link" aria-label="LinkedIn">
                    <i className="fab fa-linkedin-in"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="header-bottom-wrap header-sticky bg-white">
        <div className="container-fluide">
          <div className="row">
            <div className="col-lg-12">
              <div className="header position-relative">
                {/* brand logo */}
                <div className="header__logo">
                  <Link href="/">
                    <img src="/assets/img/Logo-1.png" aria-label="Technorika Logo" style={{ maxHeight: '48px', width: 'auto' }} className="img-fluid" alt="Technorika Logo" />
                  </Link>
                </div>

                <div className="header-right">
                  {/* navigation menu */}
                  <div className="header__navigation menu-style-three d-none d-xl-block">
                    <nav className="navigation-menu">
                      <ul>
                        <li className="has-children has-children--multilevel-submenu">
                          <Link href="/home"><span>Home</span></Link>
                          <ul className="submenu">
                            <li><Link href="/index-infotechno"><span>Software & Techology</span></Link></li>
                            <li><Link href="/index-processing"><span>Startup Business</span></Link></li>
                            <li><Link href="/index-appointment"><span>IT Agency</span></Link></li>
                            <li><Link href="/index-services"><span>IT Services</span></Link></li>
                            <li><Link href="/index-resolutions"><span>IT Solution</span></Link></li>
                            <li><Link href="/index-cybersecurity"><span>Cyber Security</span></Link></li>
                            <li><Link href="/index-modern-it-company"><span>Modern IT Company</span></Link></li>
                            <li><Link href="/index-machine-learning"><span>Machine Learning</span></Link></li>
                            <li><Link href="/index-software-innovation"><span>Software Innovation</span></Link></li>
                          </ul>
                        </li>
                        <li className="has-children has-children--multilevel-submenu">
                          <a href="#"><span>Company</span></a>
                          <ul className="submenu">
                            <li className="has-children">
                              <Link href="/about-us-01"><span>About us</span></Link>
                              <ul className="submenu">
                                <li><Link href="/about-us-01"><span>About us 01</span></Link></li>
                                <li><Link href="/about-us-02"><span>About us 02</span></Link></li>
                                <li className="has-children">
                                  <a href="#"><span>Submenu Level Two</span></a>
                                  <ul className="submenu">
                                    <li><a href="#"><span>Submenu Level Three</span></a></li>
                                    <li><a href="#"><span>Submenu Level Three</span></a></li>
                                    <li><a href="#"><span>Submenu Level Three</span></a></li>
                                  </ul>
                                </li>
                              </ul>
                            </li>
                            <li><Link href="/contact-us"><span>Contact us</span></Link></li>
                            <li><Link href="/leadership"><span>Leadership</span></Link></li>
                            <li><Link href="/why-choose-us"><span>Why choose us</span></Link></li>
                            <li><Link href="/our-history"><span>Our history</span></Link></li>
                            <li><Link href="/faqs"><span>FAQs</span></Link></li>
                            <li><Link href="/careers"><span>Careers</span></Link></li>
                            <li><Link href="/pricing-plans"><span>Pricing plans</span></Link></li>
                          </ul>
                        </li>
                        <li className="has-children has-children--multilevel-submenu">
                          <a href="#"><span>IT solutions</span></a>
                          <ul className="submenu">
                            <li><Link href="/it-services"><span>IT Services</span></Link></li>
                            <li><Link href="/managed-it-service"><span>Managed IT Services</span></Link></li>
                            <li><Link href="/industries"><span>Industries</span></Link></li>
                            <li><Link href="/business-solution"><span>Business solution</span></Link></li>
                            <li><Link href="/it-services-details"><span>IT Services Details</span></Link></li>
                          </ul>
                        </li>
                        <li className="has-children">
                          <a href="#"><span>Elements</span></a>
                          {/* mega menu */}
                          <ul className="megamenu megamenu--mega">
                            <li>
                              <h2 className="page-list-title">ELEMENT GROUP 01</h2>
                              <ul>
                                <li><Link href="/element-accordion"><span>Accordions & Toggles</span></Link></li>
                                <li><Link href="/element-box-icon"><span>Box Icon</span></Link></li>
                                <li><Link href="/element-box-image"><span>Box Image</span></Link></li>
                                <li><Link href="/element-box-large-image"><span>Box Large Image</span></Link></li>
                                <li><Link href="/element-buttons"><span>Buttons</span></Link></li>
                                <li><Link href="/element-cta"><span>Call to action</span></Link></li>
                                <li><Link href="/element-client-logo"><span>Client Logo</span></Link></li>
                                <li><Link href="/element-countdown"><span>Countdown</span></Link></li>
                              </ul>
                            </li>
                            <li>
                              <h2 className="page-list-title">ELEMENT GROUP 02</h2>
                              <ul>
                                <li><Link href="/element-counters"><span>Counters</span></Link></li>
                                <li><Link href="/element-dividers"><span>Dividers</span></Link></li>
                                <li><Link href="/element-flexible-image-slider"><span>Flexible image slider</span></Link></li>
                                <li><Link href="/element-google-map"><span>Google Map</span></Link></li>
                                <li><Link href="/element-gradation"><span>Gradation</span></Link></li>
                                <li><Link href="/element-instagram"><span>Instagram</span></Link></li>
                                <li><Link href="/element-lists"><span>Lists</span></Link></li>
                                <li><Link href="/element-message-box"><span>Message box</span></Link></li>
                              </ul>
                            </li>
                            <li>
                              <h2 className="page-list-title">ELEMENT GROUP 03</h2>
                              <ul>
                                <li><Link href="/element-popup-video"><span>Popup Video</span></Link></li>
                                <li><Link href="/element-pricing-box"><span>Pricing Box</span></Link></li>
                                <li><Link href="/element-progress-bar"><span>Progress Bar</span></Link></li>
                                <li><Link href="/element-progress-circle"><span>Progress Circle</span></Link></li>
                                <li><Link href="/element-rows-columns"><span>Rows & Columns</span></Link></li>
                                <li><Link href="/element-social-networks"><span>Social Networks</span></Link></li>
                                <li><Link href="/element-tabs"><span>Tabs</span></Link></li>
                                <li><Link href="/element-team-member"><span>Team member</span></Link></li>
                              </ul>
                            </li>
                            <li>
                              <h2 className="page-list-title">ELEMENT GROUP 04</h2>
                              <ul>
                                <li><Link href="/element-testimonials"><span>Testimonials</span></Link></li>
                                <li><Link href="/element-timeline"><span>Timeline</span></Link></li>
                                <li><Link href="/element-carousel-sliders"><span>Carousel Sliders</span></Link></li>
                                <li><Link href="/element-typed-text"><span>Typed Text</span></Link></li>
                              </ul>
                            </li>
                          </ul>
                        </li>
                        <li className="has-children has-children--multilevel-submenu">
                          <a href="#"><span>Case Studies</span></a>
                          <ul className="submenu">
                            <li><Link href="/case-studies"><span>Case Studies 01</span></Link></li>
                            <li><Link href="/case-studies-02"><span>Case Studies 02</span></Link></li>
                            <li><Link href="/single-smart-vision"><span>Single Layout</span></Link></li>
                          </ul>
                        </li>
                        <li className="has-children has-children--multilevel-submenu">
                          <Link href="/blog-list-large-image"><span>Blog</span></Link>
                          <ul className="submenu">
                            <li><Link href="/blog-list-large-image"><span>List Large Image</span></Link></li>
                            <li><Link href="/blog-list-left-large-image"><span>Left Large Image</span></Link></li>
                            <li><Link href="/blog-grid-classic"><span>Grid Classic</span></Link></li>
                            <li><Link href="/blog-grid-masonry"><span>Grid Masonry</span></Link></li>
                            <li className="has-children">
                              <Link href="/blog-post-layout-one"><span>Single Layouts</span></Link>
                              <ul className="submenu">
                                <li><Link href="/blog-post-layout-one"><span>Left Sidebar</span></Link></li>
                                <li><Link href="/blog-post-right-sidebar"><span>Right Sidebar</span></Link></li>
                                <li><Link href="/blog-post-no-sidebar"><span>No Sidebar</span></Link></li>
                              </ul>
                            </li>
                          </ul>
                        </li>
                      </ul>
                    </nav>
                  </div>

                  <div className="header-search-form-two">
                    <form action="#" className="search-form-top-active">
                      <div className="search-icon" id="search-overlay-trigger">
                        <a href="#">
                          <i className="fa fa-search"></i>
                        </a>
                      </div>
                    </form>
                  </div>

                  {/* mobile menu trigger */}
                  <div className="mobile-navigation-icon d-block d-xl-none" id="mobile-menu-trigger">
                    <i></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
