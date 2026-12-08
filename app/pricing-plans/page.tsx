'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function PricingPlans() {
  const [activeTab, setActiveTab] = useState<'month' | 'year'>('month');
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
                                      <a href="#">
                                        <span>Business solution</span>
                                      </a>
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
                                          <a href="#">
                                            <span>Box Icon</span>
                                          </a>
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
                                      <a href="#">
                                        <span>Case Studies 02</span>
                                      </a>
                                    </li>
                                    <li>
                                      <a href="#">
                                        <span>Single Layout</span>
                                      </a>
                                    </li>
                                  </ul>
                                </li>
                                <li className="has-children has-children--multilevel-submenu">
                                  <a href="#">
                                    <span>Blog</span>
                                  </a>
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
                                      <a href="#">
                                        <span>Grid Masonry</span>
                                      </a>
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
      {/* ==================== End of header area ==================== */}

      {/* breadcrumb-area start */}
      <div className="breadcrumb-area">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="breadcrumb_box text-center">
                <h2 className="breadcrumb-title">Pricing Plans</h2>
                <ul className="breadcrumb-list">
                  <li className="breadcrumb-item">
                    <Link href="/">Home</Link>
                  </li>
                  <li className="breadcrumb-item active">Pricing Plans</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* breadcrumb-area end */}

      <div id="main-wrapper">
        <div className="site-wrapper-reveal">
          {/* ========= Pricing Table Area Start (Style 01) ========== */}
          <div className="pricing-table-area section-space--ptb_100 bg-gray">
            <div className="pricing-table-title-area position-relative">
              <div className="container">
                <div className="row">
                  <div className="col-lg-12">
                    <div className="section-title-wrapper text-center section-space--mb_40">
                      <h6 className="section-sub-title mb-20">Style 01</h6>
                      <h3 className="section-title">
                        Affordable price plans<span className="text-color-primary"> for you!</span>
                      </h3>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="pricing-table-content-area">
              <div className="container">
                {/* Month / Year Tab Toggle */}
                <div className="row">
                  <div className="col-12 text-center">
                    <ul className="nav justify-content-center ht-plans-menu section-space--mb_60" role="tablist">
                      <li className="tab__item nav-item">
                        <button
                          className={`nav-link border-0 bg-transparent ${activeTab === 'month' ? 'active' : ''}`}
                          onClick={() => setActiveTab('month')}
                        >
                          Per month
                        </button>
                      </li>
                      <li className="tab__item nav-item">
                        <button
                          className={`nav-link border-0 bg-transparent ${activeTab === 'year' ? 'active' : ''}`}
                          onClick={() => setActiveTab('year')}
                        >
                          Per year
                        </button>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Tab Content */}
                <div className="tab-content ht-tab__content">
                  {/* MONTH TAB */}
                  {activeTab === 'month' && (
                    <div className="tab-pane fade show active">
                      <div className="row pricing-table-one">
                        <div className="col-12 col-md-6 col-lg-4 col-xl-4 pricing-table">
                          <div className="pricing-table__inner">
                            <div className="pricing-table__header">
                              <h6 className="sub-title">Basic</h6>
                              <div className="pricing-table__image">
                                <img
                                  src="/assets/images/icons/mitech-pricing-box-icon-01-90x90.webp"
                                  className="img-fluid"
                                  alt="Basic"
                                />
                              </div>
                              <div className="pricing-table__price-wrap">
                                <h6 className="currency">$</h6>
                                <h6 className="price">19</h6>
                                <h6 className="period">/mo</h6>
                              </div>
                            </div>
                            <div className="pricing-table__body">
                              <div className="pricing-table__footer">
                                <a href="#" className="ht-btn ht-btn-md ht-btn--outline">
                                  Get started
                                </a>
                              </div>
                              <ul className="pricing-table__list text-left">
                                <li>03 projects</li>
                                <li>Quality &amp; Customer Experience</li>
                                <li>
                                  <span className="featured">Try for free, forever!</span>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>

                        <div className="col-12 col-md-6 col-lg-4 col-xl-4 pricing-table pricing-table--popular">
                          <div className="pricing-table__inner">
                            <div className="pricing-table__feature-mark">
                              <span>Popular Choice</span>
                            </div>
                            <div className="pricing-table__header">
                              <h6 className="sub-title">Professional</h6>
                              <div className="pricing-table__image">
                                <img
                                  src="/assets/images/icons/mitech-pricing-box-icon-02-88x88.webp"
                                  className="img-fluid"
                                  alt="Popular"
                                />
                              </div>
                              <div className="pricing-table__price-wrap">
                                <h6 className="currency">$</h6>
                                <h6 className="price">59</h6>
                                <h6 className="period">/mo</h6>
                              </div>
                            </div>
                            <div className="pricing-table__body">
                              <div className="pricing-table__footer">
                                <a href="#" className="ht-btn ht-btn-md">
                                  Get started
                                </a>
                              </div>
                              <ul className="pricing-table__list text-left">
                                <li>Unlimited project</li>
                                <li>Power And Predictive Dialing</li>
                                <li>Quality &amp; Customer Experience</li>
                                <li>24/7 phone and email support</li>
                              </ul>
                            </div>
                          </div>
                        </div>

                        <div className="col-12 col-md-6 col-lg-4 col-xl-4 pricing-table">
                          <div className="pricing-table__inner">
                            <div className="pricing-table__header">
                              <h6 className="sub-title">Professional</h6>
                              <div className="pricing-table__image">
                                <img
                                  src="/assets/images/icons/mitech-pricing-box-icon-03-90x90.webp"
                                  className="img-fluid"
                                  alt="Pro"
                                />
                              </div>
                              <div className="pricing-table__price-wrap">
                                <h6 className="currency">$</h6>
                                <h6 className="price">29</h6>
                                <h6 className="period">/mo</h6>
                              </div>
                            </div>
                            <div className="pricing-table__body">
                              <div className="pricing-table__footer">
                                <a href="#" className="ht-btn ht-btn-md ht-btn--outline">
                                  Get started
                                </a>
                              </div>
                              <ul className="pricing-table__list text-left">
                                <li>10 projects</li>
                                <li>Power And Predictive Dialing</li>
                                <li>Quality &amp; Customer Experience</li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* YEAR TAB */}
                  {activeTab === 'year' && (
                    <div className="tab-pane fade show active">
                      <div className="row pricing-table-one">
                        <div className="col-12 col-md-6 col-lg-4 col-xl-4 pricing-table">
                          <div className="pricing-table__inner">
                            <div className="pricing-table__header">
                              <h6 className="sub-title">Basic</h6>
                              <div className="pricing-table__image">
                                <img
                                  src="/assets/images/icons/mitech-pricing-box-icon-01-90x90.webp"
                                  className="img-fluid"
                                  alt="Basic"
                                />
                              </div>
                              <div className="pricing-table__price-wrap">
                                <h6 className="currency">$</h6>
                                <h6 className="price">199</h6>
                                <h6 className="period">/yr</h6>
                              </div>
                            </div>
                            <div className="pricing-table__body">
                              <div className="pricing-table__footer">
                                <a href="#" className="ht-btn ht-btn-md ht-btn--outline">
                                  Get started
                                </a>
                              </div>
                              <ul className="pricing-table__list text-left">
                                <li>03 projects</li>
                                <li>Quality &amp; Customer Experience</li>
                                <li>
                                  <span className="featured">Try for free, forever!</span>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>

                        <div className="col-12 col-md-6 col-lg-4 col-xl-4 pricing-table pricing-table--popular">
                          <div className="pricing-table__inner">
                            <div className="pricing-table__feature-mark">
                              <span>Popular Choice</span>
                            </div>
                            <div className="pricing-table__header">
                              <h6 className="sub-title">Professional</h6>
                              <div className="pricing-table__image">
                                <img
                                  src="/assets/images/icons/mitech-pricing-box-icon-02-88x88.webp"
                                  className="img-fluid"
                                  alt="Popular"
                                />
                              </div>
                              <div className="pricing-table__price-wrap">
                                <h6 className="currency">$</h6>
                                <h6 className="price">599</h6>
                                <h6 className="period">/yr</h6>
                              </div>
                            </div>
                            <div className="pricing-table__body">
                              <div className="pricing-table__footer">
                                <a href="#" className="ht-btn ht-btn-md">
                                  Get started
                                </a>
                              </div>
                              <ul className="pricing-table__list text-left">
                                <li>Unlimited project</li>
                                <li>Power And Predictive Dialing</li>
                                <li>Quality &amp; Customer Experience</li>
                                <li>24/7 phone and email support</li>
                              </ul>
                            </div>
                          </div>
                        </div>

                        <div className="col-12 col-md-6 col-lg-4 col-xl-4 pricing-table">
                          <div className="pricing-table__inner">
                            <div className="pricing-table__header">
                              <h6 className="sub-title">Professional</h6>
                              <div className="pricing-table__image">
                                <img
                                  src="/assets/images/icons/mitech-pricing-box-icon-03-90x90.webp"
                                  className="img-fluid"
                                  alt="Pro"
                                />
                              </div>
                              <div className="pricing-table__price-wrap">
                                <h6 className="currency">$</h6>
                                <h6 className="price">299</h6>
                                <h6 className="period">/yr</h6>
                              </div>
                            </div>
                            <div className="pricing-table__body">
                              <div className="pricing-table__footer">
                                <a href="#" className="ht-btn ht-btn-md ht-btn--outline">
                                  Get started
                                </a>
                              </div>
                              <ul className="pricing-table__list text-left">
                                <li>10 projects</li>
                                <li>Power And Predictive Dialing</li>
                                <li>Quality &amp; Customer Experience</li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
          {/* ========= Pricing Table Area End (Style 01) ========== */}

          {/* ========= Pricing Table Area Start (Style 02) ========== */}
          <div className="pricing-table-area section-space--ptb_100">
            <div className="pricing-table-title-area position-relative">
              <div className="container">
                <div className="row">
                  <div className="col-lg-12">
                    <div className="section-title-wrapper text-center section-space--mb_60">
                      <h6 className="section-sub-title mb-20">Style 02</h6>
                      <h3 className="section-title">
                        Affordable price plans <span className="text-color-primary"> for you!</span>
                      </h3>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="pricing-table-content-area">
              <div className="container">
                <div className="row pricing-table-two">
                  <div className="col-12 col-md-6 col-lg-6 col-xl-3 pricing-table">
                    <div className="pricing-table__inner">
                      <div className="pricing-table__header">
                        <h5 className="pricing-table__title">Free</h5>
                        <div className="pricing-table__price-wrap">
                          <h6 className="currency">$</h6>
                          <h6 className="price">0</h6>
                          <h6 className="period">/mo</h6>
                        </div>
                      </div>
                      <div className="pricing-table__body">
                        <ul className="pricing-table__list">
                          <li>03 projects</li>
                          <li>Power And Predictive Dialing</li>
                          <li>Quality &amp; Customer Experience</li>
                          <li>
                            <span className="featured">Try for free, forever!</span>
                          </li>
                        </ul>
                      </div>
                      <div className="pricing-table__footer">
                        <a href="#" className="ht-btn ht-btn-default btn--secondary">
                          Get started
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="col-12 col-md-6 col-lg-6 col-xl-3 pricing-table pricing-table--popular">
                    <div className="pricing-table__inner">
                      <div className="pricing-table__feature-mark">
                        <span>Popular Choice</span>
                      </div>
                      <div className="pricing-table__header">
                        <h5 className="pricing-table__title">Personal</h5>
                        <div className="pricing-table__price-wrap">
                          <h6 className="currency">$</h6>
                          <h6 className="price">19</h6>
                          <h6 className="period">/mo</h6>
                        </div>
                      </div>
                      <div className="pricing-table__body">
                        <ul className="pricing-table__list">
                          <li>10 projects</li>
                          <li>Power And Predictive Dialing</li>
                          <li>Quality &amp; Customer Experience</li>
                          <li>24/7 phone and email support</li>
                        </ul>
                      </div>
                      <div className="pricing-table__footer">
                        <a href="#" className="ht-btn ht-btn-default btn--secondary">
                          Get started
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="col-12 col-md-6 col-lg-6 col-xl-3 pricing-table">
                    <div className="pricing-table__inner">
                      <div className="pricing-table__header">
                        <h5 className="pricing-table__title">Group</h5>
                        <div className="pricing-table__price-wrap">
                          <h6 className="currency">$</h6>
                          <h6 className="price">29</h6>
                          <h6 className="period">/mo</h6>
                        </div>
                      </div>
                      <div className="pricing-table__body">
                        <ul className="pricing-table__list">
                          <li>50 projects</li>
                          <li>Power And Predictive Dialing</li>
                          <li>Quality &amp; Customer Experience</li>
                          <li>24/7 phone and email support</li>
                        </ul>
                      </div>
                      <div className="pricing-table__footer">
                        <a href="#" className="ht-btn ht-btn-default btn--secondary">
                          Get started
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="col-12 col-md-6 col-lg-6 col-xl-3 pricing-table">
                    <div className="pricing-table__inner">
                      <div className="pricing-table__header">
                        <h5 className="pricing-table__title">Enterprise</h5>
                        <div className="pricing-table__price-wrap">
                          <h6 className="currency">$</h6>
                          <h6 className="price">49</h6>
                          <h6 className="period">/mo</h6>
                        </div>
                      </div>
                      <div className="pricing-table__body">
                        <ul className="pricing-table__list">
                          <li>Unlimited projects</li>
                          <li>Power And Predictive Dialing</li>
                          <li>Quality &amp; Customer Experience</li>
                          <li>24/7 phone and email support</li>
                        </ul>
                      </div>
                      <div className="pricing-table__footer">
                        <a href="#" className="ht-btn ht-btn-default btn--secondary">
                          Get started
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* ========= Pricing Table Area End (Style 02) ========== */}

          {/* ==================== Contact us Section Start ==================== */}
          <div className="contact-us-section-wrappaer infotechno-contact-us-bg section-space--ptb_120">
            <div className="container">
              <div className="row align-items-center">
                <div className="col-lg-6">
                  <div className="conact-us-wrap-one">
                    <h3 className="heading">
                      Obtaining further information by{' '}
                      <span className="text-color-primary">making a contact</span> with our experienced IT staffs.
                    </h3>
                    <div className="sub-heading">
                      We’re available for 8 hours a day!
                      <br />
                      Contact to require a detailed analysis and assessment of your plan.
                    </div>
                  </div>
                </div>

                <div className="col-lg-6">
                  <div className="contact-info-one text-center">
                    <div className="icon">
                      <span className="fas fa-phone" />
                    </div>
                    <h6 className="heading font-weight--reguler">Reach out now!</h6>
                    <h2 className="call-us">
                      <a href="tel:190068668">1900 68668</a>
                    </h2>
                    <div className="contact-us-button mt-20">
                      <a href="#" className="btn btn--secondary">
                        Contact us
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* ==================== Contact us Section End ==================== */}
        </div>

        {/* ==================== footer area ==================== */}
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
                      alt="Mitech Dark Logo"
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
                  </ul>
                </div>
                <div className="col-lg-2 col-md-4 col-sm-6 footer-widget">
                  <h6 className="footer-widget__title mb-20">IT Services</h6>
                  <ul className="footer-widget__list">
                    <li><a href="#" className="hover-style-link">Managed IT</a></li>
                    <li><a href="#" className="hover-style-link">IT Support</a></li>
                    <li><a href="#" className="hover-style-link">IT Consultancy</a></li>
                  </ul>
                </div>
                <div className="col-lg-2 col-md-4 col-sm-6 footer-widget">
                  <h6 className="footer-widget__title mb-20">Quick links</h6>
                  <ul className="footer-widget__list">
                    <li><a href="#" className="hover-style-link">Terms of Payment</a></li>
                    <li><a href="#" className="hover-style-link">Privacy Policy</a></li>
                  </ul>
                </div>
                <div className="col-lg-4 col-md-6 col-sm-6 footer-widget">
                  <h6 className="footer-widget__title mb-20">App Download</h6>
                  <div className="d-flex gap-2">
                    <img src="/assets/images/icons/play-store.webp" className="img-fluid" width={140} alt="Play Store" />
                    <img src="/assets/images/icons/app-store.webp" className="img-fluid" width={140} alt="App Store" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="footer-copyright-area border-top font-weight--reguler py-3 text-center">
            <p className="mb-0 text-muted small">
              &copy; {new Date().getFullYear()} Mitech. All Rights Reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
