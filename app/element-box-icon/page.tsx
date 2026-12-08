'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function ElementBoxIcon() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div>
      {/* ==================== header area ==================== */}
      <div className="header-area header-area--default">
        {/* Header Top Wrap Start */}
        <div className="header-top-wrap border-bottom">
          <div className="container-fluid">
            <div className="row">
              <div className="col-lg-12">
                <p className="text-center top-message">
                  <a href="#">Now Hiring:</a> Are you a driven and motivated 1st Line IT Support Engineer?
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* Header Top Wrap End */}

        {/* Header Bottom Wrap Start */}
        <div className="header-bottom-wrap header-sticky">
          <div className="container-fluid">
            <div className="row">
              <div className="col-lg-12">
                <div className="header default-menu-style position-relative">
                  {/* brand logo */}
                  <div className="header__logo">
                    <Link href="/">
                      <img
                        src="/assets/images/logo/logo-dark.webp"
                        aria-label="Mitech Logo"
                        width={160}
                        height={48}
                        className="img-fluid"
                        alt="Mitech Logo"
                      />
                    </Link>
                  </div>

                  {/* header midle box  */}
                  <div className="header-midle-box">
                    <div className="header-bottom-wrap d-md-block d-none">
                      <div className="header-bottom-inner">
                        <div className="header-bottom-left-wrap">
                          {/* navigation menu */}
                          <div className="header__navigation d-none d-xl-block">
                            <nav className="navigation-menu primary--menu">
                              <ul>
                                <li className="has-children has-children--multilevel-submenu">
                                  <Link href="/">
                                    <span>Home</span>
                                  </Link>
                                  <ul className="submenu">
                                    <li>
                                      <Link href="/">
                                        <span>Software &amp; Techology</span>
                                      </Link>
                                    </li>
                                    <li>
                                      <a href="#">
                                        <span>Startup Business</span>
                                      </a>
                                    </li>
                                    <li>
                                      <a href="#">
                                        <span>IT Agency</span>
                                      </a>
                                    </li>
                                    <li>
                                      <a href="#">
                                        <span>IT Services</span>
                                      </a>
                                    </li>
                                    <li>
                                      <a href="#">
                                        <span>IT Solution</span>
                                      </a>
                                    </li>
                                    <li>
                                      <a href="#">
                                        <span>Cyber Security</span>
                                      </a>
                                    </li>
                                    <li>
                                      <a href="#">
                                        <span>Modern IT Company</span>
                                      </a>
                                    </li>
                                    <li>
                                      <a href="#">
                                        <span>Machine Learning</span>
                                      </a>
                                    </li>
                                    <li>
                                      <a href="#">
                                        <span>Software Innovation</span>
                                      </a>
                                    </li>
                                  </ul>
                                </li>
                                <li className="has-children has-children--multilevel-submenu">
                                  <a href="#">
                                    <span>Company</span>
                                  </a>
                                  <ul className="submenu">
                                    <li className="has-children">
                                      <Link href="/about-us-02">
                                        <span>About us</span>
                                      </Link>
                                      <ul className="submenu">
                                        <li>
                                          <a href="#">
                                            <span>About us 01</span>
                                          </a>
                                        </li>
                                        <li>
                                          <Link href="/about-us-02">
                                            <span>About us 02</span>
                                          </Link>
                                        </li>
                                        <li className="has-children">
                                          <a href="#">
                                            <span>Submenu Level Two</span>
                                          </a>
                                          <ul className="submenu">
                                            <li>
                                              <a href="#">
                                                <span>Submenu Level Three</span>
                                              </a>
                                            </li>
                                            <li>
                                              <a href="#">
                                                <span>Submenu Level Three</span>
                                              </a>
                                            </li>
                                            <li>
                                              <a href="#">
                                                <span>Submenu Level Three</span>
                                              </a>
                                            </li>
                                          </ul>
                                        </li>
                                      </ul>
                                    </li>
                                    <li>
                                      <a href="#">
                                        <span>Contact us</span>
                                      </a>
                                    </li>
                                    <li>
                                      <a href="#">
                                        <span>Leadership</span>
                                      </a>
                                    </li>
                                    <li>
                                      <a href="#">
                                        <span>Why choose us</span>
                                      </a>
                                    </li>
                                    <li>
                                      <a href="#">
                                        <span>Our history</span>
                                      </a>
                                    </li>
                                    <li>
                                      <a href="#">
                                        <span>FAQs</span>
                                      </a>
                                    </li>
                                    <li>
                                      <a href="#">
                                        <span>Careers</span>
                                      </a>
                                    </li>
                                    <li>
                                      <Link href="/pricing-plans">
                                        <span>Pricing plans</span>
                                      </Link>
                                    </li>
                                  </ul>
                                </li>
                                <li className="has-children has-children--multilevel-submenu">
                                  <a href="#">
                                    <span>IT solutions</span>
                                  </a>
                                  <ul className="submenu">
                                    <li>
                                      <a href="#">
                                        <span>IT Services</span>
                                      </a>
                                    </li>
                                    <li>
                                      <a href="#">
                                        <span>Managed IT Services</span>
                                      </a>
                                    </li>
                                    <li>
                                      <a href="#">
                                        <span>Industries</span>
                                      </a>
                                    </li>
                                    <li>
                                      <Link href="/business-solution">
                                        <span>Business solution</span>
                                      </Link>
                                    </li>
                                    <li>
                                      <a href="#">
                                        <span>IT Services Details</span>
                                      </a>
                                    </li>
                                  </ul>
                                </li>
                                <li className="has-children">
                                  <a href="#">
                                    <span>Elements</span>
                                  </a>
                                  {/* mega menu */}
                                  <ul className="megamenu megamenu--mega">
                                    <li>
                                      <h2 className="page-list-title">ELEMENT GROUP 01</h2>
                                      <ul>
                                        <li>
                                          <a href="#">
                                            <span>Accordions &amp; Toggles</span>
                                          </a>
                                        </li>
                                        <li>
                                          <Link href="/element-box-icon">
                                            <span>Box Icon</span>
                                          </Link>
                                        </li>
                                        <li>
                                          <a href="#">
                                            <span>Box Image</span>
                                          </a>
                                        </li>
                                        <li>
                                          <a href="#">
                                            <span>Box Large Image</span>
                                          </a>
                                        </li>
                                        <li>
                                          <a href="#">
                                            <span>Buttons</span>
                                          </a>
                                        </li>
                                        <li>
                                          <a href="#">
                                            <span>Call to action</span>
                                          </a>
                                        </li>
                                        <li>
                                          <a href="#">
                                            <span>Client Logo</span>
                                          </a>
                                        </li>
                                        <li>
                                          <a href="#">
                                            <span>Countdown</span>
                                          </a>
                                        </li>
                                      </ul>
                                    </li>
                                    <li>
                                      <h2 className="page-list-title">ELEMENT GROUP 02</h2>
                                      <ul>
                                        <li>
                                          <a href="#">
                                            <span>Counters</span>
                                          </a>
                                        </li>
                                        <li>
                                          <a href="#">
                                            <span>Dividers</span>
                                          </a>
                                        </li>
                                        <li>
                                          <a href="#">
                                            <span>Flexible image slider</span>
                                          </a>
                                        </li>
                                        <li>
                                          <a href="#">
                                            <span>Google Map</span>
                                          </a>
                                        </li>
                                        <li>
                                          <a href="#">
                                            <span>Gradation</span>
                                          </a>
                                        </li>
                                        <li>
                                          <a href="#">
                                            <span>Instagram</span>
                                          </a>
                                        </li>
                                        <li>
                                          <a href="#">
                                            <span>Lists</span>
                                          </a>
                                        </li>
                                        <li>
                                          <a href="#">
                                            <span>Message box</span>
                                          </a>
                                        </li>
                                      </ul>
                                    </li>
                                    <li>
                                      <h2 className="page-list-title">ELEMENT GROUP 03</h2>
                                      <ul>
                                        <li>
                                          <a href="#">
                                            <span>Popup Video</span>
                                          </a>
                                        </li>
                                        <li>
                                          <a href="#">
                                            <span>Pricing Box</span>
                                          </a>
                                        </li>
                                        <li>
                                          <a href="#">
                                            <span>Progress Bar</span>
                                          </a>
                                        </li>
                                        <li>
                                          <a href="#">
                                            <span>Progress Circle</span>
                                          </a>
                                        </li>
                                        <li>
                                          <a href="#">
                                            <span>Rows &amp; Columns</span>
                                          </a>
                                        </li>
                                        <li>
                                          <a href="#">
                                            <span>Social Networks</span>
                                          </a>
                                        </li>
                                        <li>
                                          <a href="#">
                                            <span>Tabs</span>
                                          </a>
                                        </li>
                                        <li>
                                          <a href="#">
                                            <span>Team member</span>
                                          </a>
                                        </li>
                                      </ul>
                                    </li>
                                    <li>
                                      <h2 className="page-list-title">ELEMENT GROUP 04</h2>
                                      <ul>
                                        <li>
                                          <a href="#">
                                            <span>Testimonials</span>
                                          </a>
                                        </li>
                                        <li>
                                          <a href="#">
                                            <span>Timeline</span>
                                          </a>
                                        </li>
                                        <li>
                                          <a href="#">
                                            <span>Carousel Sliders</span>
                                          </a>
                                        </li>
                                        <li>
                                          <a href="#">
                                            <span>Typed Text</span>
                                          </a>
                                        </li>
                                      </ul>
                                    </li>
                                  </ul>
                                </li>
                                <li className="has-children has-children--multilevel-submenu">
                                  <a href="#">
                                    <span>Case Studies</span>
                                  </a>
                                  <ul className="submenu">
                                    <li>
                                      <a href="#">
                                        <span>Case Studies 01</span>
                                      </a>
                                    </li>
                                    <li>
                                      <Link href="/case-studies-02">
                                        <span>Case Studies 02</span>
                                      </Link>
                                    </li>
                                    <li>
                                      <a href="#">
                                        <span>Single Layout</span>
                                      </a>
                                    </li>
                                  </ul>
                                </li>
                                <li className="has-children has-children--multilevel-submenu">
                                  <Link href="/blog-grid-masonry">
                                    <span>Blog</span>
                                  </Link>
                                  <ul className="submenu">
                                    <li>
                                      <a href="#">
                                        <span>List Large Image</span>
                                      </a>
                                    </li>
                                    <li>
                                      <a href="#">
                                        <span>Left Large Image</span>
                                      </a>
                                    </li>
                                    <li>
                                      <a href="#">
                                        <span>Grid Classic</span>
                                      </a>
                                    </li>
                                    <li>
                                      <Link href="/blog-grid-masonry">
                                        <span>Grid Masonry</span>
                                      </Link>
                                    </li>
                                    <li className="has-children">
                                      <a href="#">
                                        <span>Single Layouts</span>
                                      </a>
                                      <ul className="submenu">
                                        <li>
                                          <a href="#">
                                            <span>Left Sidebar</span>
                                          </a>
                                        </li>
                                        <li>
                                          <a href="#">
                                            <span>Right Sidebar</span>
                                          </a>
                                        </li>
                                        <li>
                                          <a href="#">
                                            <span>No Sidebar</span>
                                          </a>
                                        </li>
                                      </ul>
                                    </li>
                                  </ul>
                                </li>
                              </ul>
                            </nav>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* header right box */}
                  <div className="header-right-box">
                    <div className="header-right-inner" id="hidden-icon-wrapper">
                      {/* language-menu */}
                      <div className="language-menu">
                        <ul>
                          <li>
                            <a href="#" className="">
                              <img className="ls-flag" src="/assets/images/flags/en.webp" alt="en" title="English" />
                              <span className="wpml-ls-native">English</span>
                            </a>

                            <ul className="ls-sub-menu">
                              <li className="">
                                <a href="#" className="">
                                  <img className="ls-flag" src="/assets/images/flags/fr.webp" alt="fr" title="Français" />
                                  <span className="wpml-ls-native">Français</span>
                                </a>
                              </li>
                              <li className="">
                                <a href="#" className="">
                                  <img className="wpml-ls-flag" src="/assets/images/flags/de.webp" alt="de" title="Deutsch" />
                                  <span className="wpml-ls-native">Deutsch</span>
                                </a>
                              </li>
                            </ul>
                          </li>
                        </ul>
                      </div>

                      {/* header-search-form */}
                      <div className="header-search-form default-search">
                        <form action="#" className="search-form-top">
                          <input className="search-field" type="text" placeholder="Search…" />
                          <button className="search-submit" type="submit">
                            <i className="search-btn-icon fa fa-search" />
                          </button>
                        </form>
                      </div>
                    </div>

                    {/* mobile menu */}
                    <div
                      className="mobile-navigation-icon d-block d-xl-none"
                      id="mobile-menu-trigger"
                      onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                      <i />
                    </div>
                    {/* hidden icons menu */}
                    <div className="hidden-icons-menu d-block d-md-none" id="hidden-icon-trigger">
                      <a href="#">
                        <i className="far fa-ellipsis-h-alt" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Header Bottom Wrap End */}
      </div>
      {/* ====================  End of header area  ==================== */}

      {/* breadcrumb-area start */}
      <div className="breadcrumb-area">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="breadcrumb_box text-center">
                <h1 className="breadcrumb-title text-color-primary">Box Icon</h1>
                {/* breadcrumb-list start */}
                <ul className="breadcrumb-list">
                  <li className="breadcrumb-item">
                    <Link href="/">Home</Link>
                  </li>
                  <li className="breadcrumb-item">
                    <a href="#">Elements</a>
                  </li>
                  <li className="breadcrumb-item active">Box Icon</li>
                </ul>
                {/* breadcrumb-list end */}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* breadcrumb-area end */}

      <div id="main-wrapper">
        <div className="site-wrapper-reveal">
          {/*===========  feature-icon-wrapper Style 01 Start =============*/}
          <div className="feature-icon-wrapper section-space--ptb_100">
            <div className="container">
              <div className="row">
                <div className="col-lg-12">
                  <div className="section-title-wrap text-center section-space--mb_40">
                    <h6 className="section-sub-title mb-20">Industries we Serve</h6>
                    <h3 className="heading">
                      For your very specific industry, <br /> we have{' '}
                      <span className="text-color-primary">highly-tailored IT solutions.</span>
                    </h3>
                  </div>
                </div>
              </div>

              <div className="row">
                <div className="col-12">
                  <div className="feature-list__one">
                    <div className="row">
                      <div className="col-lg-3 col-md-6">
                        <div className="ht-box-icon style-01 single-svg-icon-box">
                          <div className="icon-box-wrap">
                            <div className="icon">
                              <i className="far fa-heart fa-3x text-color-primary"></i>
                            </div>
                            <div className="content">
                              <h5 className="heading">IT Design</h5>
                              <div className="text">
                                We provide the most responsive and functional IT design for companies and businesses
                                worldwide.
                              </div>
                              <div className="feature-btn">
                                <a href="#">
                                  <span className="button-text">Discover now</span>
                                  <i className="fas fa-arrow-right"></i>
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="col-lg-3 col-md-6">
                        <div className="ht-box-icon style-01 single-svg-icon-box">
                          <div className="icon-box-wrap">
                            <div className="icon">
                              <i className="fas fa-briefcase fa-3x text-color-primary"></i>
                            </div>
                            <div className="content">
                              <h5 className="heading">IT Management</h5>
                              <div className="text">
                                It’s possible to simultaneously manage and transform information from one server to another.
                              </div>
                              <div className="feature-btn">
                                <a href="#">
                                  <span className="button-text">Discover now</span>
                                  <i className="fas fa-arrow-right"></i>
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="col-lg-3 col-md-6">
                        <div className="ht-box-icon style-01 single-svg-icon-box">
                          <div className="icon-box-wrap">
                            <div className="icon">
                              <i className="far fa-bell fa-3x text-color-primary"></i>
                            </div>
                            <div className="content">
                              <h5 className="heading">Data Security</h5>
                              <div className="text">
                                We provide the most responsive and functional IT design for companies and businesses
                                worldwide.
                              </div>
                              <div className="feature-btn">
                                <a href="#">
                                  <span className="button-text">Discover now</span>
                                  <i className="fas fa-arrow-right"></i>
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="col-lg-3 col-md-6">
                        <div className="ht-box-icon style-01 single-svg-icon-box">
                          <div className="icon-box-wrap">
                            <div className="icon">
                              <i className="fas fa-map-marker-alt fa-3x text-color-primary"></i>
                            </div>
                            <div className="content">
                              <h5 className="heading">Business Reform</h5>
                              <div className="text">
                                We provide the most responsive and functional IT design for companies and businesses
                                worldwide.
                              </div>
                              <div className="feature-btn">
                                <a href="#">
                                  <span className="button-text">Discover now</span>
                                  <i className="fas fa-arrow-right"></i>
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="col-lg-3 col-md-6">
                        <div className="ht-box-icon style-01 single-svg-icon-box">
                          <div className="icon-box-wrap">
                            <div className="icon">
                              <i className="fas fa-coins fa-3x text-color-primary"></i>
                            </div>
                            <div className="content">
                              <h5 className="heading">Infrastructure Plan</h5>
                              <div className="text">
                                We provide the most responsive and functional IT design for companies and businesses
                                worldwide.
                              </div>
                              <div className="feature-btn">
                                <a href="#">
                                  <span className="button-text">Discover now</span>
                                  <i className="fas fa-arrow-right"></i>
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="col-lg-3 col-md-6">
                        <div className="ht-box-icon style-01 single-svg-icon-box">
                          <div className="icon-box-wrap">
                            <div className="icon">
                              <i className="fas fa-bookmark fa-3x text-color-primary"></i>
                            </div>
                            <div className="content">
                              <h5 className="heading">Firewall Advance</h5>
                              <div className="text">
                                We provide the most responsive and functional IT design for companies and businesses
                                worldwide.
                              </div>
                              <div className="feature-btn">
                                <a href="#">
                                  <span className="button-text">Discover now</span>
                                  <i className="fas fa-arrow-right"></i>
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="col-lg-3 col-md-6">
                        <div className="ht-box-icon style-01 single-svg-icon-box">
                          <div className="icon-box-wrap">
                            <div className="icon">
                              <i className="fas fa-headphones fa-3x text-color-primary"></i>
                            </div>
                            <div className="content">
                              <h5 className="heading">Desktop Computing</h5>
                              <div className="text">
                                We provide the most responsive and functional IT design for companies and businesses
                                worldwide.
                              </div>
                              <div className="feature-btn">
                                <a href="#">
                                  <span className="button-text">Discover now</span>
                                  <i className="fas fa-arrow-right"></i>
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="col-lg-3 col-md-6">
                        <div className="ht-box-icon style-01 single-svg-icon-box">
                          <div className="icon-box-wrap">
                            <div className="icon">
                              <i className="fas fa-cog fa-3x text-color-primary"></i>
                            </div>
                            <div className="content">
                              <h5 className="heading">Software Engineering</h5>
                              <div className="text">
                                We provide the most responsive and functional IT design for companies and businesses
                                worldwide.
                              </div>
                              <div className="feature-btn">
                                <a href="#">
                                  <span className="button-text">Discover now</span>
                                  <i className="fas fa-arrow-right"></i>
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/*===========  feature-icon-wrapper Style 01 End =============*/}

          {/*===========  feature-icon-wrapper Style 02 Start =============*/}
          <div className="feature-icon-wrapper bg-gray section-space--ptb_100">
            <div className="container">
              <div className="row">
                <div className="col-lg-12">
                  <div className="section-title-wrap text-center section-space--mb_40">
                    <h6 className="section-sub-title mb-20">Industries we Serve</h6>
                    <h3 className="heading">
                      For your very specific industry, <br /> we have{' '}
                      <span className="text-color-primary">highly-tailored IT solutions.</span>
                    </h3>
                  </div>
                </div>
              </div>

              <div className="row">
                <div className="col-12">
                  <div className="feature-list__two">
                    <div className="row">
                      <div className="col-lg-4 col-md-6">
                        <div className="ht-box-icon style-02 single-svg-icon-box">
                          <div className="icon-box-wrap">
                            <div className="icon">
                              <i className="far fa-heart fa-3x text-color-primary"></i>
                            </div>
                            <div className="content">
                              <h5 className="heading">IT Design</h5>
                              <div className="text">
                                We provide the most responsive and functional IT design for companies and businesses
                                worldwide.
                              </div>
                              <div className="feature-btn">
                                <a href="#">
                                  <span className="button-text">Discover now</span>
                                  <i className="fas fa-arrow-right"></i>
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="col-lg-4 col-md-6">
                        <div className="ht-box-icon style-02 single-svg-icon-box">
                          <div className="icon-box-wrap">
                            <div className="icon">
                              <i className="fas fa-briefcase fa-3x text-color-primary"></i>
                            </div>
                            <div className="content">
                              <h5 className="heading">IT Management</h5>
                              <div className="text">
                                It’s possible to simultaneously manage and transform information from one server to another.
                              </div>
                              <div className="feature-btn">
                                <a href="#">
                                  <span className="button-text">Discover now</span>
                                  <i className="fas fa-arrow-right"></i>
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="col-lg-4 col-md-6">
                        <div className="ht-box-icon style-02 single-svg-icon-box">
                          <div className="icon-box-wrap">
                            <div className="icon">
                              <i className="far fa-bell fa-3x text-color-primary"></i>
                            </div>
                            <div className="content">
                              <h5 className="heading">Data Security</h5>
                              <div className="text">
                                We provide the most responsive and functional IT design for companies and businesses
                                worldwide.
                              </div>
                              <div className="feature-btn">
                                <a href="#">
                                  <span className="button-text">Discover now</span>
                                  <i className="fas fa-arrow-right"></i>
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="col-lg-4 col-md-6">
                        <div className="ht-box-icon style-02 single-svg-icon-box">
                          <div className="icon-box-wrap">
                            <div className="icon">
                              <i className="fas fa-map-marker-alt fa-3x text-color-primary"></i>
                            </div>
                            <div className="content">
                              <h5 className="heading">Business Reform</h5>
                              <div className="text">
                                We provide the most responsive and functional IT design for companies and businesses
                                worldwide.
                              </div>
                              <div className="feature-btn">
                                <a href="#">
                                  <span className="button-text">Discover now</span>
                                  <i className="fas fa-arrow-right"></i>
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="col-lg-4 col-md-6">
                        <div className="ht-box-icon style-02 single-svg-icon-box">
                          <div className="icon-box-wrap">
                            <div className="icon">
                              <i className="fas fa-coins fa-3x text-color-primary"></i>
                            </div>
                            <div className="content">
                              <h5 className="heading">Infrastructure Plan</h5>
                              <div className="text">
                                We provide the most responsive and functional IT design for companies and businesses
                                worldwide.
                              </div>
                              <div className="feature-btn">
                                <a href="#">
                                  <span className="button-text">Discover now</span>
                                  <i className="fas fa-arrow-right"></i>
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="col-lg-4 col-md-6">
                        <div className="ht-box-icon style-02 single-svg-icon-box">
                          <div className="icon-box-wrap">
                            <div className="icon">
                              <i className="fas fa-bookmark fa-3x text-color-primary"></i>
                            </div>
                            <div className="content">
                              <h5 className="heading">Firewall Advance</h5>
                              <div className="text">
                                We provide the most responsive and functional IT design for companies and businesses
                                worldwide.
                              </div>
                              <div className="feature-btn">
                                <a href="#">
                                  <span className="button-text">Discover now</span>
                                  <i className="fas fa-arrow-right"></i>
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-lg-12">
                  <div className="feature-list-button-box mt-30 text-center">
                    <a href="#" className="ht-btn ht-btn-md">
                      Talk to a consultant
                    </a>
                    <a href="#" className="ht-btn ht-btn-md ht-btn--outline">
                      Contact us now
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/*===========  feature-icon-wrapper Style 02 End =============*/}

          {/*===========  feature-icon-wrapper Style 03 Start =============*/}
          <div className="feature-icon-wrapper section-space--ptb_100 border-bottom">
            <div className="container">
              <div className="row">
                <div className="col-12">
                  <div className="feature-list__three">
                    <div className="row">
                      <div className="col-lg-6">
                        <div className="grid-item">
                          <div className="ht-box-icon style-03">
                            <div className="icon-box-wrap">
                              <div className="content-header">
                                <div className="icon">
                                  <i className="far fa-life-ring"></i>
                                </div>
                                <h5 className="heading">Quality Assurance &amp; Testing</h5>
                              </div>
                              <div className="content font-weight--regular">
                                At Mitech, we offer comprehensive quality assurance and testing services for various IT
                                systems to ensure optimal performance.
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="col-lg-6">
                        <div className="grid-item">
                          <div className="ht-box-icon style-03">
                            <div className="icon-box-wrap">
                              <div className="content-header">
                                <div className="icon">
                                  <i className="far fa-clock"></i>
                                </div>
                                <h5 className="heading">Infrastructure Integration</h5>
                              </div>
                              <div className="content font-weight--regular">
                                At Mitech, we offer comprehensive quality assurance and testing services for various IT
                                systems to ensure optimal performance.
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="col-lg-6">
                        <div className="grid-item">
                          <div className="ht-box-icon style-03">
                            <div className="icon-box-wrap">
                              <div className="content-header">
                                <div className="icon">
                                  <i className="far fa-sliders-h"></i>
                                </div>
                                <h5 className="heading">Information Database</h5>
                              </div>
                              <div className="content font-weight--regular">
                                At Mitech, we offer comprehensive quality assurance and testing services for various IT
                                systems to ensure optimal performance.
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="col-lg-6">
                        <div className="grid-item">
                          <div className="ht-box-icon style-03">
                            <div className="icon-box-wrap">
                              <div className="content-header">
                                <div className="icon">
                                  <i className="far fa-shield-alt"></i>
                                </div>
                                <h5 className="heading">Highly Confidential</h5>
                              </div>
                              <div className="content font-weight--regular">
                                At Mitech, we offer comprehensive quality assurance and testing services for various IT
                                systems to ensure optimal performance.
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/*===========  feature-icon-wrapper Style 03 End =============*/}

          {/*========== Call to Action Area Start ============*/}
          <div className="cta-image-area_one section-space--ptb_80 cta-bg-image_one">
            <div className="container">
              <div className="row align-items-center">
                <div className="col-xl-8 col-lg-7">
                  <div className="cta-content md-text-center">
                    <h3 className="heading text-white">
                      We run all kinds of IT services that vow your{' '}
                      <span className="text-color-secondary">success</span>
                    </h3>
                  </div>
                </div>
                <div className="col-xl-4 col-lg-5">
                  <div className="cta-button-group--one text-center">
                    <a href="#" className="btn btn--white btn-one">
                      <span className="btn-icon me-2">
                        <i className="far fa-comment-alt"></i>
                      </span>{' '}
                      Let's talk
                    </a>
                    <a href="#" className="btn btn--secondary btn-two">
                      <span className="btn-icon me-2">
                        <i className="fas fa-info-circle"></i>
                      </span>{' '}
                      Get info
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/*========== Call to Action Area End ============*/}
        </div>

        {/*====================  footer area ====================*/}
        <div className="footer-area-wrapper bg-gray">
          <div className="footer-area section-space--ptb_80">
            <div className="container">
              <div className="row footer-widget-wrapper">
                <div className="col-lg-4 col-md-6 col-sm-6 footer-widget">
                  <div className="footer-widget__logo mb-30">
                    <img
                      src="/assets/images/logo/dark-logo-160x48.webp"
                      width={160}
                      height={48}
                      className="img-fluid"
                      alt=""
                    />
                  </div>
                  <ul className="footer-widget__list">
                    <li>58 Howard Street #2 San Francisco, CA 941</li>
                    <li>
                      <a href="mailto:contact@aeroland.com" className="hover-style-link">
                        contact@aeroland.com
                      </a>
                    </li>
                    <li>
                      <a href="tel:123344556" className="hover-style-link text-black font-weight--bold">
                        (+68)1221 09876
                      </a>
                    </li>
                    <li>
                      <a href="https://hasthemes.com/" className="hover-style-link text-color-primary">
                        www.mitech.xperts.com
                      </a>
                    </li>
                  </ul>
                </div>
                <div className="col-lg-2 col-md-4 col-sm-6 footer-widget">
                  <h6 className="footer-widget__title mb-20">IT Services</h6>
                  <ul className="footer-widget__list">
                    <li>
                      <a href="#" className="hover-style-link">
                        Managed IT
                      </a>
                    </li>
                    <li>
                      <a href="#" className="hover-style-link">
                        IT Support
                      </a>
                    </li>
                    <li>
                      <a href="#" className="hover-style-link">
                        IT Consultancy
                      </a>
                    </li>
                    <li>
                      <a href="#" className="hover-style-link">
                        Cloud Computing
                      </a>
                    </li>
                    <li>
                      <a href="#" className="hover-style-link">
                        Cyber Security
                      </a>
                    </li>
                  </ul>
                </div>
                <div className="col-lg-2 col-md-4 col-sm-6 footer-widget">
                  <h6 className="footer-widget__title mb-20">Quick links</h6>
                  <ul className="footer-widget__list">
                    <li>
                      <a href="#" className="hover-style-link">
                        Pick up locations
                      </a>
                    </li>
                    <li>
                      <a href="#" className="hover-style-link">
                        Terms of Payment
                      </a>
                    </li>
                    <li>
                      <a href="#" className="hover-style-link">
                        Privacy Policy
                      </a>
                    </li>
                    <li>
                      <a href="#" className="hover-style-link">
                        Where to Find Us
                      </a>
                    </li>
                  </ul>
                </div>
                <div className="col-lg-2 col-md-4 col-sm-6 footer-widget">
                  <h6 className="footer-widget__title mb-20">Support</h6>
                  <ul className="footer-widget__list">
                    <li>
                      <a href="#" className="hover-style-link">
                        Forum Support
                      </a>
                    </li>
                    <li>
                      <a href="#" className="hover-style-link">
                        Help &amp; FAQ
                      </a>
                    </li>
                    <li>
                      <a href="#" className="hover-style-link">
                        Contact Us
                      </a>
                    </li>
                    <li>
                      <Link href="/pricing-plans" className="hover-style-link">
                        Pricing and plans
                      </Link>
                    </li>
                    <li>
                      <a href="#" className="hover-style-link">
                        Cookies Policy
                      </a>
                    </li>
                  </ul>
                </div>
                <div className="col-lg-2 col-md-4 col-sm-6 footer-widget">
                  <div className="footer-widget__title section-space--mb_50"></div>
                  <ul className="footer-widget__list">
                    <li>
                      <a href="#" className="image_btn" aria-label="Google play Button">
                        <img
                          className="img-fluid"
                          src="/assets/images/icons/aeroland-button-google-play.webp"
                          alt=""
                        />
                      </a>
                    </li>
                    <li>
                      <a href="#" className="image_btn" aria-label="App Store Button">
                        <img
                          className="img-fluid"
                          src="/assets/images/icons/aeroland-button-app-store.webp"
                          alt=""
                        />
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="footer-copyright-area section-space--pb_30">
            <div className="container">
              <div className="row align-items-center">
                <div className="col-md-6 text-center text-md-start">
                  <span className="copyright-text">
                    &copy; 2023 Mitech.{' '}
                    <a href="https://hasthemes.com/" target="_blank" rel="noopener noreferrer">
                      All Rights Reserved.
                    </a>
                  </span>
                </div>
                <div className="col-md-6 text-center text-md-end">
                  <ul className="list ht-social-networks solid-rounded-icon">
                    <li className="item">
                      <a
                        href="https://twitter.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Twitter"
                        className="social-link hint--bounce hint--top hint--primary"
                      >
                        <i className="fab fa-twitter link-icon"></i>
                      </a>
                    </li>
                    <li className="item">
                      <a
                        href="https://facebook.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Facebook"
                        className="social-link hint--bounce hint--top hint--primary"
                      >
                        <i className="fab fa-facebook-f link-icon"></i>
                      </a>
                    </li>
                    <li className="item">
                      <a
                        href="https://instagram.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Instagram"
                        className="social-link hint--bounce hint--top hint--primary"
                      >
                        <i className="fab fa-instagram link-icon"></i>
                      </a>
                    </li>
                    <li className="item">
                      <a
                        href="https://linkedin.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Linkedin"
                        className="social-link hint--bounce hint--top hint--primary"
                      >
                        <i className="fab fa-linkedin link-icon"></i>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* ====================  End of footer area  ==================== */}
      </div>
    </div>
  );
}
