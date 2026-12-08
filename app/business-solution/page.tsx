'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function BusinessSolution() {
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

      <div id="main-wrapper">
        <div className="site-wrapper-reveal">
          <div className="bg-white">
            {/* Banner Hero */}
            <div
              className="about-banner-wrap banner-space bg-img"
              style={{ backgroundImage: "url('/assets/images/bg/business-solution-hero-bg.webp')" }}
            >
              <div className="container">
                <div className="row">
                  <div className="col-lg-8 m-auto">
                    <div className="about-banner-content text-center">
                      <h1 className="mb-15 text-white">Business solution</h1>
                      <h5 className="font-weight--normal text-white">
                        Reach out to the world’s most reliable IT services.
                      </h5>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/*===========  feature-large-images-wrapper  Start =============*/}
            <div className="feature-large-images-wrapper section-space--ptb_100">
              <div className="container">
                <div className="cybersecurity-about-box">
                  <div className="row">
                    <div className="col-lg-4">
                      <div className="conact-us-wrap-one managed-it">
                        <h5 className="heading">
                          Mitech specializes in{' '}
                          <span className="text-color-primary">technological and IT-related services</span> such as product
                          engineering, warranty management, building cloud, infrastructure, network, etc.
                        </h5>
                      </div>
                    </div>
                    <div className="col-lg-7 offset-lg-1">
                      <div className="cybersecurity-about-text">
                        <div className="text">
                          The IT services that Mitech are running can be segmented by the type of skills employed to
                          deliver the service (design, build, run). Technically, these fall into three main categories:
                          business process services, application services, and infrastructure services.
                        </div>
                        <div className="button-group-wrap">
                          <a href="#" className="ht-btn ht-btn-md me-md-3 mb-20">
                            Get a FREE no-obligation quote
                          </a>
                          <a href="#" className="ht-btn ht-btn-md ht-btn--solid">
                            Live chat with a consultant
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/*===========  feature-large-images-wrapper  End =============*/}

            {/*===========  feature-images-wrapper  Start =============*/}
            <div className="feature-images-wrapper bg-gray section-space--ptb_100">
              <div className="container">
                <div className="row">
                  <div className="col-lg-12">
                    {/* section-title-wrap Start */}
                    <div className="section-title-wrap text-center section-space--mb_30">
                      <h3 className="heading">
                        Reliable IT Services for <span className="text-color-primary">Businesses</span>
                      </h3>
                    </div>
                    {/* section-title-wrap Start */}
                  </div>
                </div>

                <div className="row">
                  <div className="col-12">
                    <div className="feature-images__four">
                      <div className="row">
                        <div className="single-item col-lg-4 col-md-6 mt-30">
                          {/* ht-box-icon Start */}
                          <a href="#" className="ht-box-images style-04">
                            <div className="image-box-wrap">
                              <div className="box-image">
                                <img
                                  className="img-fulid"
                                  src="/assets/images/icons/mitech-box-image-style-05-image-01-60x60.webp"
                                  alt=""
                                />
                              </div>
                              <div className="content">
                                <h5 className="heading">IT Design</h5>
                                <div className="text">
                                  We provide the most responsive and functional IT design for companies and businesses
                                  worldwide.
                                </div>
                              </div>
                            </div>
                          </a>
                          {/* ht-box-icon End */}
                        </div>
                        <div className="single-item col-lg-4 col-md-6 mt-30">
                          {/* ht-box-icon Start */}
                          <a href="#" className="ht-box-images style-04">
                            <div className="image-box-wrap">
                              <div className="box-image">
                                <img
                                  className="img-fulid"
                                  src="/assets/images/icons/mitech-box-image-style-05-image-02-60x60.webp"
                                  alt=""
                                />
                              </div>
                              <div className="content">
                                <h5 className="heading">IT Management</h5>
                                <div className="text">
                                  It’s possible to simultaneously manage and transform information from one server to another.
                                </div>
                              </div>
                            </div>
                          </a>
                          {/* ht-box-icon End */}
                        </div>
                        <div className="single-item col-lg-4 col-md-6 mt-30">
                          {/* ht-box-icon Start */}
                          <a href="#" className="ht-box-images style-04">
                            <div className="image-box-wrap">
                              <div className="box-image">
                                <img
                                  className="img-fulid"
                                  src="/assets/images/icons/mitech-box-image-style-05-image-03-60x60.webp"
                                  alt=""
                                />
                              </div>
                              <div className="content">
                                <h5 className="heading">Data Security</h5>
                                <div className="text">
                                  Back up your database, store in a safe and secure place while still maintaining its
                                  accessibility.
                                </div>
                              </div>
                            </div>
                          </a>
                          {/* ht-box-icon End */}
                        </div>
                        <div className="single-item col-lg-4 col-md-6 mt-30">
                          {/* ht-box-icon Start */}
                          <a href="#" className="ht-box-images style-04">
                            <div className="image-box-wrap">
                              <div className="box-image">
                                <img
                                  className="img-fulid"
                                  src="/assets/images/icons/mitech-box-image-style-05-image-04-60x60.webp"
                                  alt=""
                                />
                              </div>
                              <div className="content">
                                <h5 className="heading">Workforce Management</h5>
                                <div className="text">
                                  Suspe ndisse suscipit sagittis leo sit met condime ntum esti laiolainx bulum iscipit
                                  sagittis leo sit met con ndisse suscipit sagittis leo sit met cone su
                                </div>
                              </div>
                            </div>
                          </a>
                          {/* ht-box-icon End */}
                        </div>
                        <div className="single-item col-lg-4 col-md-6 mt-30">
                          {/* ht-box-icon Start */}
                          <a href="#" className="ht-box-images style-04">
                            <div className="image-box-wrap">
                              <div className="box-image">
                                <img
                                  className="img-fulid"
                                  src="/assets/images/icons/mitech-box-image-style-05-image-05-60x60.webp"
                                  alt=""
                                />
                              </div>
                              <div className="content">
                                <h5 className="heading">Business Reform</h5>
                                <div className="text">
                                  We provide the most responsive and functional IT design for companies and businesses
                                  worldwide.
                                </div>
                              </div>
                            </div>
                          </a>
                          {/* ht-box-icon End */}
                        </div>
                        <div className="single-item col-lg-4 col-md-6 mt-30">
                          {/* ht-box-icon Start */}
                          <a href="#" className="ht-box-images style-04">
                            <div className="image-box-wrap">
                              <div className="box-image">
                                <img
                                  className="img-fulid"
                                  src="/assets/images/icons/mitech-box-image-style-05-image-06-60x60.webp"
                                  alt=""
                                />
                              </div>
                              <div className="content">
                                <h5 className="heading">Infrastructure Plan</h5>
                                <div className="text">
                                  Mitech takes into account all conditions and budgets needed for building infrastructure plan..
                                </div>
                              </div>
                            </div>
                          </a>
                          {/* ht-box-icon End */}
                        </div>
                      </div>
                    </div>

                    <div className="section-under-heading text-center section-space--mt_60">
                      Challenges are just opportunities in disguise. <a href="#">Take the challenge!</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/*===========  feature-images-wrapper  End =============*/}

            {/*========= About Delivering Wrapper Start ===========*/}
            <div className="about-delivering-wrapper section-space--ptb_100">
              <div className="container">
                <div className="row">
                  <div className="col-lg-12">
                    <div className="section-title-wrap text-center section-space--mb_20">
                      <h3 className="heading">Business IT Support Features</h3>
                    </div>
                  </div>
                </div>
                <div className="row">
                  <div className="col-lg-6">
                    <div className="delivering-optimal-wrap">
                      <div className="list-item">
                        <div className="marker"></div>
                        <div className="title-wrap">
                          <h5 className="title">IT Design</h5>
                          <div className="desc">
                            We provide the most responsive and functional IT design for companies and businesses worldwide.
                          </div>
                        </div>
                      </div>
                      <div className="list-item">
                        <div className="marker"></div>
                        <div className="title-wrap">
                          <h5 className="title">Data Security</h5>
                          <div className="desc">
                            Back up your database, store in a safe and secure place while still maintaining its accessibility.
                          </div>
                        </div>
                      </div>
                      <div className="list-item">
                        <div className="marker"></div>
                        <div className="title-wrap">
                          <h5 className="title">Infrastructure Plan</h5>
                          <div className="desc">
                            Mitech takes into account all conditions and budgets needed for building infrastructure plan.
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="delivering-optimal-wrap">
                      <div className="list-item">
                        <div className="marker"></div>
                        <div className="title-wrap">
                          <h5 className="title">IT Management</h5>
                          <div className="desc">
                            It’s possible to simultaneously manage and transform key information from one server to another.
                          </div>
                        </div>
                      </div>
                      <div className="list-item">
                        <div className="marker"></div>
                        <div className="title-wrap">
                          <h5 className="title">Business Reform</h5>
                          <div className="desc">
                            We propose feasible &amp; practical plans for successfully transform businesses based on their needs.
                          </div>
                        </div>
                      </div>
                      <div className="list-item">
                        <div className="marker"></div>
                        <div className="title-wrap">
                          <h5 className="title">Firewall Advancement</h5>
                          <div className="desc">
                            Enhancing the strength and security of firewalls to protect online data from malicious sources.
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/*========= About Resources Wrapper Start ===========*/}
            <div className="about-resources-wrapper">
              <div className="container-fluid">
                <div className="row align-items-center">
                  <div className="col-lg-6 order-2 order-lg-1">
                    <div className="resources-left-box">
                      <div className="resources-inner">
                        <h6 className="sub-title mb-20">Resources</h6>
                        <h3 className="heading">
                          Get a copy of brochure on <span className="text-color-primary">Brand New IT Tech.</span>
                        </h3>
                        <div className="button mt-30">
                          <a href="#" className="ht-btn ht-btn-md">
                            Download now (3MB)
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6 order-1 order-lg-2">
                    <div className="resources-right-box">
                      <div className="resources-right-inner text-center">
                        <div className="resources-images">
                          <img
                            className="img-fluid"
                            src="/assets/images/banners/managed-it-services-book-cover.webp"
                            alt=""
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/*========= About Resources Wrapper End ===========*/}

            {/*====================  testimonial section ====================*/}
            <div className="testimonial-slider-area section-space--pt_100">
              <div className="container">
                <div className="row">
                  <div className="col-lg-12">
                    <div className="section-title-wrap text-center section-space--mb_40">
                      <h6 className="section-sub-title mb-20">Testimonials</h6>
                      <h3 className="heading">
                        What do people praise about <span className="text-color-primary">Mitech?</span>
                      </h3>
                    </div>
                    <div className="testimonial-slider">
                      <div className="row">
                        <div className="col-lg-4 col-md-6 mb-30">
                          <div className="testimonial-slider__one">
                            <div className="testimonial-slider--info">
                              <div className="testimonial-slider__media">
                                <img
                                  src="/assets/images/testimonial/mitech-testimonial-avata-02-90x90.webp"
                                  className="img-fluid"
                                  alt=""
                                />
                              </div>
                              <div className="testimonial-slider__author">
                                <div className="testimonial-rating">
                                  <span className="fa fa-star"></span>
                                  <span className="fa fa-star"></span>
                                  <span className="fa fa-star"></span>
                                  <span className="fa fa-star"></span>
                                  <span className="fa fa-star"></span>
                                </div>
                                <div className="author-info">
                                  <h6 className="name">Abbie Ferguson</h6>
                                  <span className="designation">Marketing</span>
                                </div>
                              </div>
                            </div>
                            <div className="testimonial-slider__text">
                              I’ve been working with over 35 IT companies on more than 200 projects of our company, but @Mitech
                              is one of the most impressive to me.
                            </div>
                          </div>
                        </div>

                        <div className="col-lg-4 col-md-6 mb-30">
                          <div className="testimonial-slider__one">
                            <div className="testimonial-slider--info">
                              <div className="testimonial-slider__media">
                                <img
                                  src="/assets/images/testimonial/mitech-testimonial-avata-03-90x90.webp"
                                  className="img-fluid"
                                  alt=""
                                />
                              </div>
                              <div className="testimonial-slider__author">
                                <div className="testimonial-rating">
                                  <span className="fa fa-star"></span>
                                  <span className="fa fa-star"></span>
                                  <span className="fa fa-star"></span>
                                  <span className="fa fa-star"></span>
                                  <span className="fa fa-star"></span>
                                </div>
                                <div className="author-info">
                                  <h6 className="name">Monica Blews</h6>
                                  <span className="designation">Web designer</span>
                                </div>
                              </div>
                            </div>
                            <div className="testimonial-slider__text">
                              I’ve been working with over 35 IT companies on more than 200 projects of our company, but @Mitech
                              is one of the most impressive to me.
                            </div>
                          </div>
                        </div>

                        <div className="col-lg-4 col-md-6 mb-30">
                          <div className="testimonial-slider__one">
                            <div className="testimonial-slider--info">
                              <div className="testimonial-slider__media">
                                <img
                                  src="/assets/images/testimonial/mitech-testimonial-avata-04-90x90.webp"
                                  className="img-fluid"
                                  alt=""
                                />
                              </div>
                              <div className="testimonial-slider__author">
                                <div className="testimonial-rating">
                                  <span className="fa fa-star"></span>
                                  <span className="fa fa-star"></span>
                                  <span className="fa fa-star"></span>
                                  <span className="fa fa-star"></span>
                                  <span className="fa fa-star"></span>
                                </div>
                                <div className="author-info">
                                  <h6 className="name">Abbie Ferguson</h6>
                                  <span className="designation">WEB DESIGNER</span>
                                </div>
                              </div>
                            </div>
                            <div className="testimonial-slider__text">
                              I’ve been working with over 35 IT companies on more than 200 projects of our company, but @Mitech
                              is one of the most impressive to me.
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/*====================  End of testimonial section  ====================*/}

            {/*====================  brand logo slider area ====================*/}
            <div className="brand-logo-slider-area section-space--ptb_60">
              <div className="container">
                <div className="row">
                  <div className="col-lg-12">
                    <div className="brand-logo-slider__container-area">
                      <div className="swiper-container brand-logo-slider__container">
                        <div className="swiper-wrapper brand-logo-slider__one row">
                          <div className="col-lg-2 col-md-3 col-4 brand-logo brand-logo--slider mb-20">
                            <a href="#">
                              <div className="brand-logo__image">
                                <img
                                  src="/assets/images/brand/mitech-client-logo-01.webp"
                                  className="img-fluid"
                                  alt="Client Logo 01"
                                />
                              </div>
                              <div className="brand-logo__image-hover">
                                <img
                                  src="/assets/images/brand/mitech-client-logo-01-hover.webp"
                                  className="img-fluid"
                                  alt="Client Logo 01 Hover"
                                />
                              </div>
                            </a>
                          </div>
                          <div className="col-lg-2 col-md-3 col-4 brand-logo brand-logo--slider mb-20">
                            <a href="#">
                              <div className="brand-logo__image">
                                <img
                                  src="/assets/images/brand/mitech-client-logo-02.webp"
                                  className="img-fluid"
                                  alt="Client Logo 02"
                                />
                              </div>
                              <div className="brand-logo__image-hover">
                                <img
                                  src="/assets/images/brand/mitech-client-logo-02-hover.webp"
                                  className="img-fluid"
                                  alt="Client Logo 02 Hover"
                                />
                              </div>
                            </a>
                          </div>
                          <div className="col-lg-2 col-md-3 col-4 brand-logo brand-logo--slider mb-20">
                            <a href="#">
                              <div className="brand-logo__image">
                                <img
                                  src="/assets/images/brand/mitech-client-logo-03.webp"
                                  className="img-fluid"
                                  alt="Client Logo 03"
                                />
                              </div>
                              <div className="brand-logo__image-hover">
                                <img
                                  src="/assets/images/brand/mitech-client-logo-03-hover.webp"
                                  className="img-fluid"
                                  alt="Client Logo 03 Hover"
                                />
                              </div>
                            </a>
                          </div>
                          <div className="col-lg-2 col-md-3 col-4 brand-logo brand-logo--slider mb-20">
                            <a href="#">
                              <div className="brand-logo__image">
                                <img
                                  src="/assets/images/brand/mitech-client-logo-04.webp"
                                  className="img-fluid"
                                  alt="Client Logo 04"
                                />
                              </div>
                              <div className="brand-logo__image-hover">
                                <img
                                  src="/assets/images/brand/mitech-client-logo-04-hover.webp"
                                  className="img-fluid"
                                  alt="Client Logo 04 Hover"
                                />
                              </div>
                            </a>
                          </div>
                          <div className="col-lg-2 col-md-3 col-4 brand-logo brand-logo--slider mb-20">
                            <a href="#">
                              <div className="brand-logo__image">
                                <img
                                  src="/assets/images/brand/mitech-client-logo-05.webp"
                                  className="img-fluid"
                                  alt="Client Logo 05"
                                />
                              </div>
                              <div className="brand-logo__image-hover">
                                <img
                                  src="/assets/images/brand/mitech-client-logo-05-hover.webp"
                                  className="img-fluid"
                                  alt="Client Logo 05 Hover"
                                />
                              </div>
                            </a>
                          </div>
                          <div className="col-lg-2 col-md-3 col-4 brand-logo brand-logo--slider mb-20">
                            <a href="#">
                              <div className="brand-logo__image">
                                <img
                                  src="/assets/images/brand/mitech-client-logo-06.webp"
                                  className="img-fluid"
                                  alt="Client Logo 06"
                                />
                              </div>
                              <div className="brand-logo__image-hover">
                                <img
                                  src="/assets/images/brand/mitech-client-logo-06-hover.webp"
                                  className="img-fluid"
                                  alt="Client Logo 06 Hover"
                                />
                              </div>
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/*====================  End of brand logo slider area  ====================*/}

            {/*============ Contact Us Area Start =================*/}
            <div className="contact-us-area service-contact-bg section-space--ptb_100">
              <div className="container">
                <div className="row align-items-center">
                  <div className="col-lg-4 me-auto">
                    <div className="contact-info sytle-one text-left">
                      <div className="contact-info-title-wrap text-center">
                        <h3 className="heading text-white mb-10">4.9/5.0</h3>
                        <div className="ht-star-rating lg-style">
                          <span className="fa fa-star"></span>
                          <span className="fa fa-star"></span>
                          <span className="fa fa-star"></span>
                          <span className="fa fa-star"></span>
                          <span className="fa fa-star"></span>
                        </div>
                        <p className="sub-text">by 700+ customers for 3200+ clients</p>
                      </div>

                      <div className="contact-list-item">
                        <a href="tel:190068668" className="single-contact-list">
                          <div className="content-wrap">
                            <div className="content">
                              <div className="icon">
                                <span className="fas fa-phone"></span>
                              </div>
                              <div className="main-content">
                                <h6 className="heading">Call for advice now!</h6>
                                <div className="text">1900 68668</div>
                              </div>
                            </div>
                          </div>
                        </a>
                        <a href="mailto:hello@mitech.com" className="single-contact-list">
                          <div className="content-wrap">
                            <div className="content">
                              <div className="icon">
                                <span className="far fa-envelope"></span>
                              </div>
                              <div className="main-content">
                                <h6 className="heading">Say hello</h6>
                                <div className="text">hello@mitech.com</div>
                              </div>
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="col-lg-5 me-auto ms-auto">
                    <div className="business-solution-form-wrap">
                      <div className="contact-title text-center section-space--mb_40">
                        <h5 className="mb-10">Book appointment</h5>
                        <p className="text">It's out pleasure to have a chance to cooperate.</p>
                      </div>

                      <form id="contact-form" action="#" method="post">
                        <div className="contact-form__two">
                          <div className="contact-input">
                            <div className="contact-inner">
                              <input name="con_name" type="text" placeholder="Name *" required />
                            </div>
                            <div className="contact-inner">
                              <input name="con_email" type="email" placeholder="Email *" required />
                            </div>
                          </div>
                          <div className="contact-select">
                            <div className="form-item contact-inner">
                              <span className="inquiry">
                                <select id="Visiting" name="Visiting" defaultValue="">
                                  <option value="" disabled>
                                    Select Department to email
                                  </option>
                                  <option value="Your inquiry about">Your inquiry about</option>
                                  <option value="General Information Request">General Information Request</option>
                                  <option value="Partner Relations">Partner Relations</option>
                                  <option value="Careers">Careers</option>
                                  <option value="Software Licencing">Software Licencing</option>
                                </select>
                              </span>
                            </div>
                          </div>
                          <div className="contact-inner contact-message">
                            <textarea name="con_message" placeholder="Please describe what you need." defaultValue="" />
                          </div>
                          <div className="comment-submit-btn">
                            <button className="ht-btn ht-btn-md" type="submit">
                              Get a free consultation
                            </button>
                            <p className="form-messege" />
                          </div>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/*============ Contact Us Area End =================*/}
          </div>
        </div>

        {/*====================  footer area ====================*/}
        <div className="footer-area-wrapper reveal-footer bg-gray">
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
