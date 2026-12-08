'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function AboutUs02() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const faqs = [
    {
      id: 'collapseOne',
      title: 'How can we help your business?',
      content:
        "Through the collaboration with customers in discussing needs and demand, we're able to attain mutual understanding, gain customer trust to offer appropriate advice, and bring about suggestions on suitable technology to transform your business.",
    },
    {
      id: 'collapseTwo',
      title: 'What are the advantages of Mitech?',
      content:
        "Mitech takes into consideration every little detail to make sure the system run smoothly and responsively. Mitech employs a new technique called Minified Technology for securing customers' database & building up highly confidential firewalls.",
    },
    {
      id: 'collapseThree',
      title: 'How working process is simplified?',
      content:
        'We reduce redundant complex calculations and lengthy erroneous code texts with simpler ones to ensure Mitech would run seamlessly and the design is reserved in its best form when viewed from a wide range of mobile devices & browsers.',
    },
  ];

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
      {/* ====================  End of header area  ==================== */}

      <div id="main-wrapper">
        <div className="site-wrapper-reveal">
          {/* =========== feature-large-images-wrapper Start ============= */}
          <div className="feature-large-images-wrapper section-space--ptb_100">
            <div className="container">
              <div className="row">
                <div className="col-lg-12">
                  <div className="section-title-wrap text-center section-space--mb_60">
                    <h6 className="section-sub-title mb-20">Our company</h6>
                    <h3 className="heading">
                      Share the joy of achieving <span className="text-color-primary">glorious <br /> moments</span> &amp; climbed up <span className="text-color-primary">the top.</span>
                    </h3>
                  </div>
                </div>
              </div>

              <div className="cybersecurity-about-box">
                <div className="row">
                  <div className="col-lg-5 offset-lg-1">
                    <div className="modern-number-01 number-two">
                      <h2 className="heading me-5">
                        <span className="mark-text">38</span>Years’ Experience in IT
                      </h2>
                      <h5 className="heading mt-30">
                        We’ve been triumphing all these <span className="text-color-primary"> 38 years. </span> Sacrifices are made up with success.
                      </h5>
                    </div>
                  </div>

                  <div className="col-lg-5 ms-auto">
                    <div className="faq-wrapper">
                      <div id="accordion">
                        {faqs.map((faq, idx) => (
                          <div key={idx} className="card">
                            <div className="card-header">
                              <h5 className="mb-0">
                                <button
                                  className={`btn-link ${openFaq === idx ? '' : 'collapsed'}`}
                                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                                >
                                  {faq.title}{' '}
                                  <span>
                                    <i className={`fas fa-chevron-${openFaq === idx ? 'up' : 'down'}`} />
                                  </span>
                                </button>
                              </h5>
                            </div>

                            <div className={`collapse ${openFaq === idx ? 'show' : ''}`}>
                              <div className="card-body">
                                <p>{faq.content}</p>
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
          </div>
          {/* =========== feature-large-images-wrapper End ============= */}

          {/* =========== feature-large-images-wrapper Start (Excel Claims) ============= */}
          <div className="feature-large-images-wrapper bg-gray section-space--ptb_100">
            <div className="container">
              <div className="row">
                <div className="col-lg-12">
                  <div className="section-title-wrap text-center section-space--mb_30">
                    <h6 className="section-sub-title mb-20">Hire us, why not?</h6>
                    <h3 className="heading">
                      How we claim to<span className="text-color-primary"> excel?</span>
                    </h3>
                  </div>
                </div>
              </div>

              <div className="row">
                <div className="col-12">
                  <div className="row row--35">
                    <div className="col-lg-4 col-md-6 mt-30">
                      <a href="#" className="box-large-image__wrap">
                        <div className="box-large-image__box">
                          <div className="box-large-image__midea">
                            <div className="images-midea">
                              <img
                                src="/assets/images/box-image/blog-01-330x330.webp"
                                className="img-fluid"
                                alt=""
                              />
                              <div className="button-wrapper">
                                <div className="btn tm-button">
                                  <span className="button-text">Learn more</span>
                                </div>
                              </div>
                              <div className="heading-wrap">
                                <h5 className="heading">Mitech Management Systems</h5>
                              </div>
                            </div>
                          </div>
                          <div className="box-large-image__content mt-30 text-center">
                            <p>
                              Our technical experts have a flair for developing <strong>clean-coded websites</strong> based on customers’ needs, global guidelines and trends.
                            </p>
                          </div>
                        </div>
                      </a>
                    </div>

                    <div className="col-lg-4 col-md-6 mt-30">
                      <a href="#" className="box-large-image__wrap">
                        <div className="box-large-image__box">
                          <div className="box-large-image__midea">
                            <div className="images-midea">
                              <img
                                src="/assets/images/box-image/mitech-home-infotechno-box-large-image-02-330x330.webp"
                                className="img-fluid"
                                alt=""
                              />
                              <div className="button-wrapper">
                                <div className="btn tm-button">
                                  <span className="button-text">Learn more</span>
                                </div>
                              </div>
                              <div className="heading-wrap">
                                <h5 className="heading">Efficient Database Security</h5>
                              </div>
                            </div>
                          </div>
                          <div className="box-large-image__content mt-30 text-center">
                            <p>
                              Our technical experts have a flair for developing <strong>clean-coded websites</strong> based on customers’ needs, global guidelines and trends.
                            </p>
                          </div>
                        </div>
                      </a>
                    </div>

                    <div className="col-lg-4 col-md-6 mt-30">
                      <a href="#" className="box-large-image__wrap">
                        <div className="box-large-image__box">
                          <div className="box-large-image__midea">
                            <div className="images-midea">
                              <img
                                src="/assets/images/box-image/mitech-home-infotechno-box-large-image-03-330x330.webp"
                                className="img-fluid"
                                alt=""
                              />
                              <div className="button-wrapper">
                                <div className="btn tm-button">
                                  <span className="button-text">Learn more</span>
                                </div>
                              </div>
                              <div className="heading-wrap">
                                <h5 className="heading">Reliable Multi-function Technology</h5>
                              </div>
                            </div>
                          </div>
                          <div className="box-large-image__content mt-40 text-center">
                            <p>
                              Our technical experts have a flair for developing <strong>clean-coded websites</strong> based on customers’ needs, global guidelines and trends.
                            </p>
                          </div>
                        </div>
                      </a>
                    </div>
                  </div>

                  <div className="section-under-heading text-center section-space--mt_40">
                    Challenges are just opportunities in disguise. <a href="#">Take the challenge!</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* =========== feature-large-images-wrapper End ============= */}

          {/* =========== Gallery Section =========== */}
          <div className="gallery-section section-space--pt_100">
            <div className="container">
              <div className="row">
                <div className="col-lg-7">
                  <div className="section-title-wrap text-left">
                    <h3 className="section-title mb-15">
                      Bright future that we <span className="text-color-primary"> cherish. </span> We thrive for <span className="text-color-primary"> success.</span>
                    </h3>
                    <div className="contact-button section-space--mt_30">
                      <a href="#" className="hover-style-link">
                        View all team <i className="fas fa-arrow-right" />
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-5">
                  <div className="about-button mt-30">
                    <a href="#" className="ht-btn ht-btn-md">
                      Join us
                    </a>
                  </div>
                </div>
              </div>

              {/* gallery-wrapper Start */}
              <div className="gallery-wrapper section-space--pt_80">
                <div className="row">
                  <div className="col-lg-12">
                    <div className="gallery-warp popup-images">
                      {[
                        '/assets/images/gallery/blog-07-960x960.webp',
                        '/assets/images/gallery/careers-gallery-image-01-960x960.webp',
                        '/assets/images/gallery/blog-08-960x960.webp',
                        '/assets/images/gallery/blog-06-960x960.webp',
                      ].map((img, i) => (
                        <a key={i} className="single-gallery gallery-grid" href={img}>
                          <div className="single-gallery__item">
                            <div className="single-gallery__thum bg-item-images bg-img" style={{ backgroundImage: `url(${img})` }} />
                            <div className="ht-overlay" />
                            <div className="overlay-icon">
                              <i className="fas fa-search" />
                            </div>
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              {/* gallery-wrapper End */}
            </div>
          </div>

          {/* =========== feature-icon-wrapper Start ============= */}
          <div className="feature-icon-wrapper section-space--pb_80 section-space--pt_80 border-bottom">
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
                                  <i className="far fa-life-ring" />
                                </div>
                                <h5 className="heading">Quality Assurance System</h5>
                              </div>
                              <div className="content">
                                <div className="text">
                                  Our service offerings enhance customer experience throughout secure &amp; highly functional end-to-end warranty management.
                                </div>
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
                                  <i className="fas fa-lock" />
                                </div>
                                <h5 className="heading">Accurate Testing Processes</h5>
                              </div>
                              <div className="content">
                                <div className="text">
                                  Develop and propose product improvements through periodical and accurate testing, repairing &amp; refining every version.
                                </div>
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
                                  <i className="fas fa-globe" />
                                </div>
                                <h5 className="heading">Smart API Generation</h5>
                              </div>
                              <div className="content">
                                <div className="text">
                                  Develop and propose product improvements through periodical and accurate testing, repairing &amp; refining every version.
                                </div>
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
                                  <i className="fas fa-medal" />
                                </div>
                                <h5 className="heading">Infrastructure Integration Technology</h5>
                              </div>
                              <div className="content">
                                <div className="text">
                                  At Mitech, we have a holistic and integrated approach towards core modernization to experience technological evolution.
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
          </div>
          {/* =========== feature-icon-wrapper End ============= */}

          {/* =========== fun fact Wrapper Start ========== */}
          <div className="fun-fact-wrapper bg-theme-default section-space--pb_30 section-space--pt_60">
            <div className="container">
              <div className="row">
                <div className="col-md-3 col-sm-6">
                  <div className="fun-fact--two text-center">
                    <div className="fun-fact__count counter">120</div>
                    <h6 className="fun-fact__text">Happy clients</h6>
                  </div>
                </div>
                <div className="col-md-3 col-sm-6">
                  <div className="fun-fact--two text-center">
                    <div className="fun-fact__count counter">32</div>
                    <h6 className="fun-fact__text">Finished projects</h6>
                  </div>
                </div>
                <div className="col-md-3 col-sm-6">
                  <div className="fun-fact--two text-center">
                    <div className="fun-fact__count counter">73</div>
                    <h6 className="fun-fact__text">Skilled Experts</h6>
                  </div>
                </div>
                <div className="col-md-3 col-sm-6">
                  <div className="fun-fact--two text-center">
                    <div className="fun-fact__count counter">318</div>
                    <h6 className="fun-fact__text">Media Posts</h6>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* =========== fun fact Wrapper End ========== */}

          {/* ============ Contact Us Area Start ================= */}
          <div className="contact-us-area appointment-contact-bg section-space--ptb_100">
            <div className="container">
              <div className="row">
                <div className="col-lg-12">
                  <div className="contact-title section-space--mb_50">
                    <h3 className="mb-20">Need a hand?</h3>
                    <p className="sub-title">Reach out to the world’s most reliable IT services.</p>
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-lg-6">
                  <div className="contact-form-wrap">
                    <form className="contact-form" id="contact-form" action="https://htmldemo.net/mitech/assets/php/services-mail.php" method="post" onSubmit={(e) => e.preventDefault()}>
                      <div className="contact-form__two">
                        <div className="contact-input">
                          <div className="contact-inner">
                            <input name="con_name" type="text" placeholder="Name *" />
                          </div>
                          <div className="contact-inner">
                            <input name="con_email" type="email" placeholder="Email *" />
                          </div>
                        </div>
                        <div className="contact-select">
                          <div className="form-item contact-inner">
                            <span className="inquiry">
                              <select id="Visiting" name="Visiting" defaultValue="">
                                <option value="" disabled>Select Department to email</option>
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
                          <textarea name="con_message" placeholder="Please describe what you need."></textarea>
                        </div>
                        <div className="comment-submit-btn">
                          <button className="ht-btn ht-btn-md" type="submit">Get a free consultation</button>
                          <p className="form-messege"></p>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
                <div className="col-lg-5 ms-auto">
                  <div className="contact-info-three text-left">
                    <h6 className="heading font-weight--reguler">Reach out now!</h6>
                    <h3 className="call-us"><a href="tel:123 567990">(+00) 123 567990</a></h3>
                    <div className="text">Start the collaboration with us while figuring out the best solution based on your needs.</div>
                    <div className="location-button mt-20">
                      <a href="#" className="location-text-button">
                        <span className="button-icon"></span> <span className="button-text">View on Google map</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* ============ Contact Us Area End ================= */}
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
                      alt="Mitech Logo"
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
                    <li><a href="#" className="hover-style-link">Managed IT</a></li>
                    <li><a href="#" className="hover-style-link">IT Support</a></li>
                    <li><a href="#" className="hover-style-link">IT Consultancy</a></li>
                    <li><a href="#" className="hover-style-link">Cloud Computing</a></li>
                    <li><a href="#" className="hover-style-link">Cyber Security</a></li>
                  </ul>
                </div>
                <div className="col-lg-2 col-md-4 col-sm-6 footer-widget">
                  <h6 className="footer-widget__title mb-20">Quick links</h6>
                  <ul className="footer-widget__list">
                    <li><a href="#" className="hover-style-link">Pick up locations</a></li>
                    <li><a href="#" className="hover-style-link">Terms of Payment</a></li>
                    <li><a href="#" className="hover-style-link">Privacy Policy</a></li>
                    <li><a href="#" className="hover-style-link">Where to Find Us</a></li>
                  </ul>
                </div>
                <div className="col-lg-2 col-md-4 col-sm-6 footer-widget">
                  <h6 className="footer-widget__title mb-20">Support</h6>
                  <ul className="footer-widget__list">
                    <li><a href="#" className="hover-style-link">Forum Support</a></li>
                    <li><a href="#" className="hover-style-link">Help &amp; FAQ</a></li>
                    <li><a href="#" className="hover-style-link">Contact Us</a></li>
                    <li><a href="#" className="hover-style-link">Pricing and plans</a></li>
                    <li><a href="#" className="hover-style-link">Cookies Policy</a></li>
                  </ul>
                </div>
                <div className="col-lg-2 col-md-4 col-sm-6 footer-widget">
                  <div className="footer-widget__title section-space--mb_50" />
                  <ul className="footer-widget__list">
                    <li>
                      <a href="#" className="image_btn" aria-label="Google play Button">
                        <img className="img-fluid" src="/assets/images/icons/aeroland-button-google-play.webp" alt="Google Play" />
                      </a>
                    </li>
                    <li>
                      <a href="#" className="image_btn" aria-label="App Store Button">
                        <img className="img-fluid" src="/assets/images/icons/aeroland-button-app-store.webp" alt="App Store" />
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
                    &copy; 2023 Mitech. <a href="https://hasthemes.com/">All Rights Reserved.</a>
                  </span>
                </div>
                <div className="col-md-6 text-center text-md-end">
                  <ul className="list ht-social-networks solid-rounded-icon">
                    <li className="item">
                      <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="social-link hint--bounce hint--top hint--primary">
                        <i className="fab fa-twitter link-icon" />
                      </a>
                    </li>
                    <li className="item">
                      <a href="https://facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="social-link hint--bounce hint--top hint--primary">
                        <i className="fab fa-facebook-f link-icon" />
                      </a>
                    </li>
                    <li className="item">
                      <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="social-link hint--bounce hint--top hint--primary">
                        <i className="fab fa-instagram link-icon" />
                      </a>
                    </li>
                    <li className="item">
                      <a href="https://linkedin.com/" target="_blank" rel="noopener noreferrer" aria-label="Linkedin" className="social-link hint--bounce hint--top hint--primary">
                        <i className="fab fa-linkedin link-icon" />
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
