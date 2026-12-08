'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function IndexResolutions() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div>
{/* ====================  header area ==================== */}
    <div className="header-area header-area--absolute">

        <div className="header-top-bar-info border-bottom d-none d-lg-block">
            <div className="container">
                <div className="row">
                    <div className="col-md-12">
                        <div className="top-bar-wrap">
                            <div className="top-bar-left">
                                <div className="top-bar-text text-white"><a href="#" className="font-medium display-inline">Now Hiring:</a> Are you a driven and motivated 1st Line IT Support Engineer?</div>
                            </div>
                            <div className="top-bar-right">
                                <ul className="top-bar-info">
                                    <li className="info-item">
                                        <a href="tel:01228899900" className="info-link text-white">
                                            <i className="info-icon fa fa-phone"></i>
                                            <span className="info-text"><strong>0122 8899900</strong>
                                        </span></a>
                                    </li>
                                    <li className="info-item text-white">
                                        <i className="info-icon fa fa-map-marker-alt"></i>
                                        <span className="info-text">58 Howard Street #2 San Francisco</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div className="header-bottom-wrap header-sticky">
            <div className="container">
                <div className="row">
                    <div className="col-lg-12">
                        <div className="header position-relative">
                            {/*  brand logo  */}
                            <div className="header__logo">
                                <Link href="/">
                                    <img src="/assets/images/logo/light-logo.webp" aria-label="Mitech Logo" width="160" height="48" className="img-fluid light-logo" alt="" />
                                    <img src="/assets/images/logo/logo-dark.webp" aria-label="Mitech Logo" width="160" height="48" className="img-fluid dark-logo" alt="" />
                                </Link>
                            </div>

                            <div className="header-right">
                                {/*  navigation menu  */}
                                <div className="header__navigation menu-style-four d-none d-xl-block">
                                    <nav className="navigation-menu">

                                        <ul>
                                            <li className="has-children has-children--multilevel-submenu">
                                                <a href="#"><span>Home</span></a>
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
                                                {/*  mega menu  */}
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
                                                {/*  multilevel submenu  */}
                                                <ul className="submenu">
                                                    <li><Link href="/case-studies"><span>Case Studies 01</span></Link></li>
                                                    <li><Link href="/case-studies-02"><span>Case Studies 02</span></Link></li>
                                                    <li><Link href="/single-smart-vision"><span>Single Layout</span></Link></li>
                                                </ul>
                                            </li>
                                            <li className="has-children has-children--multilevel-submenu">
                                                <Link href="/blog-list-large-image"><span>Blog</span></Link>
                                                {/*  multilevel submenu  */}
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

                                <div className="header-search-form-two white-icon">
                                    <form action="#" className="search-form-top-active">
                                        <div className="search-icon" id="search-overlay-trigger">
                                            <a href="#">
                                                <i className="fa fa-search"></i>
                                            </a>
                                        </div>
                                    </form>
                                </div>

                                {/*  mobile menu  */}
                                <div className="mobile-navigation-icon white-md-icon d-block d-xl-none" id="mobile-menu-trigger">
                                    <i></i>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    </div>
    {/* ====================  End of header area  ==================== */}








    <div id="main-wrapper">
        <div className="site-wrapper-reveal">








            {/* ============ Resolutions Hero Start ============ */}
            <div className="resolutions-hero-slider position-relative">
                <div className="swiper-container hero-slider__container">
                    <div className="swiper-wrapper">
                        <div className="swiper-slide">
                            <div className="hero-wrapper resolutions-hero-space resolutions-hero-bg" data-swiper-autoplay="5000">
                                <div className="resolutions-hero-area-content">
                                    <div className="container">
                                        <div className="row">
                                            <div className="col-lg-12 col-md-12 m-auto">
                                                <div className="service-hero-wrap wow move-up">
                                                    <div className="service-hero-text text-center">
                                                        <h3 className="text-white">IT Services Designed For</h3>
                                                        <h1 className="font-weight--reguler text-white mb-30">Your Business</h1>
                                                        <p className="text-white">Highly Tailored IT Design, Management & Support Services.</p>

                                                        <div className="hero-button-group section-space--mt_50">
                                                            <a href="#" className="ht-btn ht-btn-md">Free consultation</a>
                                                            <a href="#" className="ht-btn ht-btn-md btn--white"><span className="btn-icon me-2"><i className="fa fa-play"></i></span> How we work</a>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="swiper-slide">
                            <div className="hero-wrapper resolutions-hero-space resolutions-hero-bg-2" data-swiper-autoplay="5000">
                                <div className="resolutions-hero-area-content">
                                    <div className="container">
                                        <div className="row">
                                            <div className="col-lg-12 col-md-12 m-auto">
                                                <div className="service-hero-wrap wow move-up">
                                                    <div className="service-hero-text text-center">
                                                        <h3 className="text-white">IT Services Designed For</h3>
                                                        <h1 className="font-weight--reguler text-white mb-30">Your Company</h1>
                                                        <p className="text-white">Highly Tailored IT Design, Management & Support Services.</p>

                                                        <div className="hero-button-group section-space--mt_50">
                                                            <a href="#" className="ht-btn ht-btn-md">Free consultation</a>
                                                            <a href="#" className="ht-btn ht-btn-md btn--white"><span className="btn-icon me-2"><i className="fa fa-play"></i></span> How we work</a>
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
                <div className="vc_row-separator center_curve_alt bottom">
                    <svg xmlns="http://www.w3.org/2000/svg" version="1.1" preserveAspectRatio="none" viewBox="0 0 100 100">
                        <path d="M 0 0 L0 100 L100 100 L100 0 Q 50 200 0 0"></path>
                    </svg>
                </div>
            </div>
            {/* ============ Resolutions Hero End ============ */}


            {/* ===========  feature-images-wrapper  Start ============= */}
            <div className="feature-images-wrapper bg-gray">
                <div className="container">

                    <div className="row">
                        <div className="col-12">
                            <div className="feature-images__five resolutions-hero-bottom">
                                <div className="row">

                                    <div className="col-lg-4 col-md-6 wow move-up">
                                        {/*  ht-box-icon Start  */}
                                        <div className="ht-box-images style-05">
                                            <div className="image-box-wrap">
                                                <div className="box-image">
                                                    <div className="default-image">
                                                        <img className="img-fulid" src="/assets/images/icons/mitech-home-resolutions-box-image-01-100x98.webp" alt="" />
                                                    </div>
                                                    <div className="hover-images">
                                                        <img className="img-fulid" src="/assets/images/icons/mitech-home-resolutions-box-image-01-hover-100x98.webp" alt="" />
                                                    </div>
                                                </div>
                                                <div className="content">
                                                    <h5 className="heading">IT Design </h5>
                                                    <div className="text">We provide the most responsive and functional IT design for companies and businesses worldwide.
                                                    </div>
                                                    <div className="box-images-arrow">
                                                        <a href="#">
                                                            <span className="button-text">Discover now</span>
                                                            <i className="fas fa-arrow-right"></i>
                                                        </a>

                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        {/*  ht-box-icon End  */}
                                    </div>

                                    <div className="col-lg-4 col-md-6 wow move-up">
                                        {/*  ht-box-icon Start  */}
                                        <div className="ht-box-images style-05">
                                            <div className="image-box-wrap">
                                                <div className="box-image">
                                                    <div className="default-image">
                                                        <img className="img-fulid" src="/assets/images/icons/mitech-home-resolutions-box-image-02-100x98.webp" alt="" />
                                                    </div>
                                                    <div className="hover-images">
                                                        <img className="img-fulid" src="/assets/images/icons/mitech-home-resolutions-box-image-02-hover-100x98.webp" alt="" />
                                                    </div>
                                                </div>
                                                <div className="content">
                                                    <h5 className="heading">IT Management</h5>
                                                    <div className="text">It’s possible to simultaneously manage and transform information from one server to another.
                                                    </div>
                                                    <div className="box-images-arrow">
                                                        <a href="#">
                                                            <span className="button-text">Discover now</span>
                                                            <i className="fas fa-arrow-right"></i>
                                                        </a>

                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        {/*  ht-box-icon End  */}
                                    </div>

                                    <div className="col-lg-4 col-md-6 wow move-up">
                                        {/*  ht-box-icon Start  */}
                                        <div className="ht-box-images style-05">
                                            <div className="image-box-wrap">
                                                <div className="box-image">
                                                    <div className="default-image">
                                                        <img className="img-fulid" src="/assets/images/icons/mitech-home-resolutions-box-image-03-100x98.webp" alt="" />
                                                    </div>
                                                    <div className="hover-images">
                                                        <img className="img-fulid" src="/assets/images/icons/mitech-home-resolutions-box-image-03-hover-100x98.webp" alt="" />
                                                    </div>
                                                </div>
                                                <div className="content">
                                                    <h5 className="heading">Data Security</h5>
                                                    <div className="text">Back up your database, store in a safe and secure place while still maintaining its accessibility.
                                                    </div>
                                                    <div className="box-images-arrow">
                                                        <a href="#">
                                                            <span className="button-text">Discover now</span>
                                                            <i className="fas fa-arrow-right"></i>
                                                        </a>

                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        {/*  ht-box-icon End  */}
                                    </div>

                                </div>
                            </div>

                            <div className="section-under-heading text-center section-space--mt_80">Challenges are just opportunities in disguise. <a href="#">Take the challenge!</a></div>

                        </div>
                    </div>
                </div>
            </div>
            {/* ===========  feature-images-wrapper  End ============= */}





            {/* =========== fun fact Wrapper Start ========== */}
            <div className="fun-fact-wrapper bg-gray section-space--ptb_120">
                <div className="container">

                    <div className="row">
                        <div className="col-lg-4 offset-lg-1">
                            <div className="modern-number-01 me-5">
                                <h2 className="heading"><span className="mark-text">38</span>Years’ Experience in IT</h2>
                                <h3 className="heading">Learn more about our <span className="text-color-primary">Success Stories</span></h3>
                            </div>
                        </div>
                        <div className="col-lg-7 col-md-8">
                            <div className="row">
                                <div className="col-md-6 col-sm-6 wow move-up">
                                    <div className="fun-fact--three text-center">
                                        <div className="fun-fact__count counter">1790</div>
                                        <h6 className="fun-fact__text">Account numbers</h6>
                                    </div>
                                </div>
                                <div className="col-md-6 col-sm-6 wow move-up">
                                    <div className="fun-fact--three text-center">
                                        <div className="fun-fact__count counter">32</div>
                                        <h6 className="fun-fact__text">Finished projects</h6>
                                    </div>
                                </div>
                                <div className="col-md-6 col-sm-6 wow move-up">
                                    <div className="fun-fact--three text-center">
                                        <div className="fun-fact__count counter">73</div>
                                        <h6 className="fun-fact__text">Happy clients</h6>
                                    </div>
                                </div>
                                <div className="col-md-6 col-sm-6 wow move-up">
                                    <div className="fun-fact--three text-center">
                                        <div className="fun-fact__count counter">318</div>
                                        <h6 className="fun-fact__text">Blog posts</h6>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>


                </div>
            </div>
            {/* =========== fun fact Wrapper End ========== */}

            {/* ===========  feature-icon-wrapper  Start ============= */}
            <div className="feature-icon-wrapper section-space--ptb_100">
                <div className="container">

                    <div className="row">
                        <div className="col-lg-12">
                            <div className="section-title-wrap text-center section-space--mb_40">
                                <h6 className="section-sub-title mb-20">Industries we Serve</h6>
                                <h3 className="heading">For your very specific industry, <br /> we have <span className="text-color-primary"> highly-tailored IT solutions.</span></h3>
                            </div>
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-12">
                            <div className="feature-list__one">
                                <div className="row">
                                    <div className="col-lg-3 col-md-6 wow move-up">
                                        {/*  ht-box-icon Start  */}
                                        <div className="ht-box-icon style-01 single-svg-icon-box">
                                            <div className="icon-box-wrap">
                                                <div className="icon">
                                                    <div className="svg-icon" id="svg-icon-1" data-svg-icon="assets/images/svg/linea-basic-heart.svg"></div>
                                                </div>
                                                <div className="content">
                                                    <h5 className="heading">IT Design </h5>
                                                    <div className="text">We provide the most responsive and functional IT design for companies and businesses worldwide.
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
                                        {/*  ht-box-icon End  */}
                                    </div>
                                    <div className="col-lg-3 col-md-6 wow move-up">
                                        {/*  ht-box-icon Start  */}
                                        <div className="ht-box-icon style-01 single-svg-icon-box">
                                            <div className="icon-box-wrap">
                                                <div className="icon">
                                                    <div className="svg-icon" id="svg-icon-2" data-svg-icon="assets/images/svg/linea-basic-case.svg"></div>
                                                </div>
                                                <div className="content">
                                                    <h5 className="heading">IT Management</h5>
                                                    <div className="text">It’s possible to simultaneously manage and transform information from one server to another.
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
                                        {/*  ht-box-icon End  */}
                                    </div>
                                    <div className="col-lg-3 col-md-6 wow move-up">
                                        {/*  ht-box-icon Start  */}
                                        <div className="ht-box-icon style-01 single-svg-icon-box">
                                            <div className="icon-box-wrap">
                                                <div className="icon">
                                                    <div className="svg-icon" id="svg-icon-3" data-svg-icon="assets/images/svg/linea-basic-alarm.svg"></div>
                                                </div>
                                                <div className="content">
                                                    <h5 className="heading">Data Security</h5>
                                                    <div className="text">We provide the most responsive and functional IT design for companies and businesses worldwide.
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
                                        {/*  ht-box-icon End  */}
                                    </div>
                                    <div className="col-lg-3 col-md-6 wow move-up">
                                        {/*  ht-box-icon Start  */}
                                        <div className="ht-box-icon style-01 single-svg-icon-box">
                                            <div className="icon-box-wrap">
                                                <div className="icon">
                                                    <div className="svg-icon" id="svg-icon-4" data-svg-icon="assets/images/svg/linea-basic-geolocalize-05.svg"></div>
                                                </div>
                                                <div className="content">
                                                    <h5 className="heading">Business Reform</h5>
                                                    <div className="text">We provide the most responsive and functional IT design for companies and businesses worldwide.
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
                                        {/*  ht-box-icon End  */}
                                    </div>
                                    <div className="col-lg-3 col-md-6 wow move-up">
                                        {/*  ht-box-icon Start  */}
                                        <div className="ht-box-icon style-01 single-svg-icon-box">
                                            <div className="icon-box-wrap">
                                                <div className="icon">
                                                    <div className="svg-icon" id="svg-icon-5" data-svg-icon="assets/images/svg/linea-ecommerce-money.svg"></div>
                                                </div>
                                                <div className="content">
                                                    <h5 className="heading">Infrastructure Plan</h5>
                                                    <div className="text">We provide the most responsive and functional IT design for companies and businesses worldwide.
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
                                        {/*  ht-box-icon End  */}
                                    </div>
                                    <div className="col-lg-3 col-md-6 wow move-up">
                                        {/*  ht-box-icon Start  */}
                                        <div className="ht-box-icon style-01 single-svg-icon-box">
                                            <div className="icon-box-wrap">
                                                <div className="icon">
                                                    <div className="svg-icon" id="svg-icon-6" data-svg-icon="assets/images/svg/linea-basic-spread-text-bookmark.svg"></div>
                                                </div>
                                                <div className="content">
                                                    <h5 className="heading">Firewall Advance</h5>
                                                    <div className="text">We provide the most responsive and functional IT design for companies and businesses worldwide.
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
                                        {/*  ht-box-icon End  */}
                                    </div>
                                    <div className="col-lg-3 col-md-6 wow move-up">
                                        {/*  ht-box-icon Start  */}
                                        <div className="ht-box-icon style-01 single-svg-icon-box">
                                            <div className="icon-box-wrap">
                                                <div className="icon">
                                                    <div className="svg-icon" id="svg-icon-7" data-svg-icon="assets/images/svg/linea-music-headphones.svg"></div>
                                                </div>
                                                <div className="content">
                                                    <h5 className="heading">Desktop Computing</h5>
                                                    <div className="text">We provide the most responsive and functional IT design for companies and businesses worldwide.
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
                                        {/*  ht-box-icon End  */}
                                    </div>
                                    <div className="col-lg-3 col-md-6 wow move-up">
                                        {/*  ht-box-icon Start  */}
                                        <div className="ht-box-icon style-01 single-svg-icon-box">
                                            <div className="icon-box-wrap">
                                                <div className="icon">
                                                    <div className="svg-icon" id="svg-icon-8" data-svg-icon="assets/images/svg/linea-basic-gear.svg"></div>
                                                </div>
                                                <div className="content">
                                                    <h5 className="heading">Software Engineering</h5>
                                                    <div className="text">We provide the most responsive and functional IT design for companies and businesses worldwide.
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
                                        {/*  ht-box-icon End  */}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* ===========  feature-icon-wrapper  End ============= */}
            {/* ====================  Conact us Section Start ==================== */}
            <div className="contact-us-section-wrappaer processing-contact-us-bg section-space--ptb_120">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6 col-lg-6">
                            <div className="conact-us-wrap-one">
                                <h3 className="heading text-white">Obtaining further information by make a contact with our experienced IT staffs. </h3>

                                <div className="sub-heading text-white">We’re available for 8 hours a day!<br />Contact to require a detailed analysis and assessment of your plan.</div>

                            </div>
                        </div>

                        <div className="col-lg-6 col-lg-6">
                            <div className="contact-info-two text-center">
                                <div className="icon">
                                    <span className="fas fa-phone"></span>
                                </div>
                                <h6 className="heading font-weight--reguler">Reach out now!</h6>
                                <h2 className="call-us"><a href="tel:190068668">1900 68668</a></h2>
                                <div className="contact-us-button mt-20">
                                    <a href="#" className="btn btn--secondary">Contact us</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* ====================  Conact us Section End  ==================== */}
            {/* ====================  testimonial section ==================== */}
            <div className="testimonial-slider-area bg-gray section-space--ptb_100">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="section-title-wrap text-center section-space--mb_40">
                                <h6 className="section-sub-title mb-20">Testimonials</h6>
                                <h3 className="heading">What do people praise about <span className="text-color-primary"> Mitech?</span></h3>
                            </div>
                            <div className="testimonial-slider">
                                <div className="swiper-container testimonial-slider__container">
                                    <div className="swiper-wrapper testimonial-slider__wrapper">
                                        <div className="swiper-slide">
                                            <div className="testimonial-slider__one wow move-up">

                                                <div className="testimonial-slider--info">
                                                    <div className="testimonial-slider__media">
                                                        <img src="/assets/images/testimonial/mitech-testimonial-avata-02-90x90.webp" className="img-fluid" alt="" />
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

                                                <div className="testimonial-slider__text">I’ve been working with over 35 IT companies on more than 200 projects of our company, but @Mitech is one of the most impressive to me.</div>

                                            </div>
                                        </div>
                                        <div className="swiper-slide">
                                            <div className="testimonial-slider__one wow move-up">

                                                <div className="testimonial-slider--info">
                                                    <div className="testimonial-slider__media">
                                                        <img src="/assets/images/testimonial/mitech-testimonial-avata-03-90x90.webp" className="img-fluid" alt="" />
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

                                                <div className="testimonial-slider__text">I’ve been working with over 35 IT companies on more than 200 projects of our company, but @Mitech is one of the most impressive to me.</div>

                                            </div>
                                        </div>
                                        <div className="swiper-slide">
                                            <div className="testimonial-slider__one wow move-up">

                                                <div className="testimonial-slider--info">
                                                    <div className="testimonial-slider__media">
                                                        <img src="/assets/images/testimonial/mitech-testimonial-avata-04-90x90.webp" className="img-fluid" alt="" />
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

                                                <div className="testimonial-slider__text">I’ve been working with over 35 IT companies on more than 200 projects of our company, but @Mitech is one of the most impressive to me.</div>

                                            </div>
                                        </div>
                                        <div className="swiper-slide">
                                            <div className="testimonial-slider__one wow move-up">

                                                <div className="testimonial-slider--info">
                                                    <div className="testimonial-slider__media">
                                                        <img src="/assets/images/testimonial/mitech-testimonial-avata-01-90x90.webp" className="img-fluid" alt="" />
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

                                                <div className="testimonial-slider__text">I’ve been working with over 35 IT companies on more than 200 projects of our company, but @Mitech is one of the most impressive to me.</div>

                                            </div>
                                        </div>
                                    </div>
                                    <div className="swiper-pagination swiper-pagination-t01 section-space--mt_30"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* ====================  End of testimonial section  ==================== */}

            {/* ===========  feature-icon-wrapper  Start ============= */}
            <div className="feature-icon-wrapper section-space--ptb_80 border-bottom">
                <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <div className="feature-list__three">
                                <div className="row">
                                    <div className="col-lg-6 wow move-up">
                                        <div className="grid-item animate">
                                            <div className="ht-box-icon style-03">
                                                <div className="icon-box-wrap">
                                                    <div className="content-header">
                                                        <div className="icon">
                                                            <i className="far fa-life-ring"></i>
                                                        </div>
                                                        <h5 className="heading">
                                                            Quality Assurance System
                                                        </h5>
                                                    </div>
                                                    <div className="content">
                                                        <div className="text">Our service offerings enhance customer experience throughout secure & highly functional end-to-end warranty management.</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-6 wow move-up">
                                        <div className="grid-item animate">
                                            <div className="ht-box-icon style-03">
                                                <div className="icon-box-wrap">
                                                    <div className="content-header">
                                                        <div className="icon">
                                                            <i className="fas fa-lock"></i>
                                                        </div>
                                                        <h5 className="heading">
                                                            Accurate Testing Processes
                                                        </h5>
                                                    </div>
                                                    <div className="content">
                                                        <div className="text">Develop and propose product improvements through periodical and accurate testing, repairing & refining every version.</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-6 wow move-up">
                                        <div className="grid-item animate">
                                            <div className="ht-box-icon style-03">
                                                <div className="icon-box-wrap">
                                                    <div className="content-header">
                                                        <div className="icon">
                                                            <i className="fas fa-globe"></i>
                                                        </div>
                                                        <h5 className="heading">
                                                            Smart API Generation
                                                        </h5>
                                                    </div>
                                                    <div className="content">
                                                        <div className="text">Develop and propose product improvements through periodical and accurate testing, repairing & refining every version.</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-6 wow move-up">
                                        <div className="grid-item animate">
                                            <div className="ht-box-icon style-03">
                                                <div className="icon-box-wrap">
                                                    <div className="content-header">
                                                        <div className="icon">
                                                            <i className="fas fa-medal"></i>
                                                        </div>
                                                        <h5 className="heading">
                                                            Infrastructure Integration Technology
                                                        </h5>
                                                    </div>
                                                    <div className="content">
                                                        <div className="text">At Mitech, we have a holistic and integrated approach towards core modernization to experience technological evolution.</div>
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










            {/* ========== Call to Action Area Start ============ */}
            <div className="cta-image-area_one section-space--ptb_80 cta-bg-image_one">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-xl-8 col-lg-7">
                            <div className="cta-content md-text-center">
                                <h3 className="heading text-white">We run all kinds of IT services that vow your <span className="text-color-secondary"> success</span></h3>
                            </div>
                        </div>
                        <div className="col-xl-4 col-lg-5">
                            <div className="cta-button-group--one text-center">
                                <a href="#" className="btn btn--white btn-one"><span className="btn-icon me-2"><i className="far fa-comment-alt"></i></span> Let's talk</a>
                                <a href="#" className="btn btn--secondary  btn-two"><span className="btn-icon me-2"><i className="fas fa-info-circle"></i></span> Get info</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* ========== Call to Action Area End ============ */}

            {/* ====================  brand logo slider area ==================== */}
            <div className="brand-logo-slider-area section-space--ptb_60">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            {/*  brand logo slider  */}
                            <div className="brand-logo-slider__container-area">
                                <div className="swiper-container brand-logo-slider__container">
                                    <div className="swiper-wrapper brand-logo-slider__one">
                                        <div className="swiper-slide brand-logo brand-logo--slider">
                                            <a href="#">
                                                <div className="brand-logo__image">
                                                    <img src="/assets/images/brand/mitech-client-logo-01.webp" className="img-fluid" alt="" />
                                                </div>
                                                <div className="brand-logo__image-hover">
                                                    <img src="/assets/images/brand/mitech-client-logo-01-hover.webp" className="img-fluid" alt="" />
                                                </div>
                                            </a>
                                        </div>
                                        <div className="swiper-slide brand-logo brand-logo--slider">
                                            <a href="#">
                                                <div className="brand-logo__image">
                                                    <img src="/assets/images/brand/mitech-client-logo-02.webp" className="img-fluid" alt="" />
                                                </div>
                                                <div className="brand-logo__image-hover">
                                                    <img src="/assets/images/brand/mitech-client-logo-02-hover.webp" className="img-fluid" alt="" />
                                                </div>
                                            </a>
                                        </div>
                                        <div className="swiper-slide brand-logo brand-logo--slider">
                                            <a href="#">
                                                <div className="brand-logo__image">
                                                    <img src="/assets/images/brand/mitech-client-logo-03.webp" className="img-fluid" alt="" />
                                                </div>
                                                <div className="brand-logo__image-hover">
                                                    <img src="/assets/images/brand/mitech-client-logo-03-hover.webp" className="img-fluid" alt="" />
                                                </div>
                                            </a>
                                        </div>
                                        <div className="swiper-slide brand-logo brand-logo--slider">
                                            <a href="#">
                                                <div className="brand-logo__image">
                                                    <img src="/assets/images/brand/mitech-client-logo-04.webp" className="img-fluid" alt="" />
                                                </div>
                                                <div className="brand-logo__image-hover">
                                                    <img src="/assets/images/brand/mitech-client-logo-04-hover.webp" className="img-fluid" alt="" />
                                                </div>
                                            </a>
                                        </div>
                                        <div className="swiper-slide brand-logo brand-logo--slider">
                                            <a href="#">
                                                <div className="brand-logo__image">
                                                    <img src="/assets/images/brand/mitech-client-logo-05.webp" className="img-fluid" alt="" />
                                                </div>
                                                <div className="brand-logo__image-hover">
                                                    <img src="/assets/images/brand/mitech-client-logo-05-hover.webp" className="img-fluid" alt="" />
                                                </div>
                                            </a>
                                        </div>
                                        <div className="swiper-slide brand-logo brand-logo--slider">
                                            <a href="#">
                                                <div className="brand-logo__image">
                                                    <img src="/assets/images/brand/mitech-client-logo-06.webp" className="img-fluid" alt="" />
                                                </div>
                                                <div className="brand-logo__image-hover">
                                                    <img src="/assets/images/brand/mitech-client-logo-06-hover.webp" className="img-fluid" alt="" />
                                                </div>
                                            </a>
                                        </div>
                                        <div className="swiper-slide brand-logo brand-logo--slider">
                                            <a href="#">
                                                <div className="brand-logo__image">
                                                    <img src="/assets/images/brand/mitech-client-logo-07.webp" className="img-fluid" alt="" />
                                                </div>
                                                <div className="brand-logo__image-hover">
                                                    <img src="/assets/images/brand/mitech-client-logo-07-hover.webp" className="img-fluid" alt="" />
                                                </div>
                                            </a>
                                        </div>
                                        <div className="swiper-slide brand-logo brand-logo--slider">
                                            <a href="#">
                                                <div className="brand-logo__image">
                                                    <img src="/assets/images/brand/mitech-client-logo-08.webp" className="img-fluid" alt="" />
                                                </div>
                                                <div className="brand-logo__image-hover">
                                                    <img src="/assets/images/brand/mitech-client-logo-08-hover.webp" className="img-fluid" alt="" />
                                                </div>
                                            </a>
                                        </div>
                                        <div className="swiper-slide brand-logo brand-logo--slider">
                                            <a href="#">
                                                <div className="brand-logo__image">
                                                    <img src="/assets/images/brand/mitech-client-logo-09.webp" className="img-fluid" alt="" />
                                                </div>
                                                <div className="brand-logo__image-hover">
                                                    <img src="/assets/images/brand/mitech-client-logo-09-hover.webp" className="img-fluid" alt="" />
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
            {/* ====================  End of brand logo slider area  ==================== */}
        </div>





        {/* ====================  footer area ==================== */}
        <div className="footer-area-wrapper reveal-footer bg-gray">
            <div className="footer-area section-space--ptb_80">
                <div className="container">
                    <div className="row footer-widget-wrapper">
                        <div className="col-lg-4 col-md-6 col-sm-6 footer-widget">
                            <div className="footer-widget__logo mb-30">
                                <img src="/assets/images/logo/dark-logo-160x48.webp" width="160" height="48" className="img-fluid" alt="" />
                            </div>
                            <ul className="footer-widget__list">
                                <li>58 Howard Street #2 San Francisco, CA 941</li>
                                <li><a href="mailto:contact@aeroland.com" className="hover-style-link">contact@aeroland.com</a></li>
                                <li><a href="tel:123344556" className="hover-style-link text-black font-weight--bold">(+68)1221 09876</a></li>
                                <li><a href="https://hasthemes.com/" className="hover-style-link text-color-primary">www.mitech.xperts.com</a></li>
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
                                <li><a href="#" className="hover-style-link">Help & FAQ</a></li>
                                <li><a href="#" className="hover-style-link">Contact Us</a></li>
                                <li><a href="#" className="hover-style-link">Pricing and plans</a></li>
                                <li><a href="#" className="hover-style-link">Cookies Policy</a></li>
                            </ul>
                        </div>

                        <div className="col-lg-2 col-md-4 col-sm-6 footer-widget">
                            <div className="footer-widget__title section-space--mb_50"></div>
                            <ul className="footer-widget__list">
                                <li><a href="#" className="image_btn" aria-label="Google play Button"><img className="img-fluid" src="/assets/images/icons/aeroland-button-google-play.webp" alt="" /></a></li>
                                <li><a href="#" className="image_btn" aria-label="App Store Button"><img className="img-fluid" src="/assets/images/icons/aeroland-button-app-store.webp" alt="" /></a></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
            <div className="footer-copyright-area section-space--pb_30">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-md-6 text-center text-md-start">
                            <span className="copyright-text">&copy; 2023 Mitech. <a href="https://hasthemes.com/">All Rights Reserved.</a></span>
                        </div>
                        <div className="col-md-6 text-center text-md-end">
                            <ul className="list ht-social-networks solid-rounded-icon">

                                <li className="item">
                                    <a href="https://twitter.com/" target="_blank" aria-label="Twitter" className="social-link hint--bounce hint--top hint--primary">
                                        <i className="fab fa-twitter link-icon"></i>
                                    </a>
                                </li>
                                <li className="item">
                                    <a href="https://facebook.com/" target="_blank" aria-label="Facebook" className="social-link hint--bounce hint--top hint--primary">
                                        <i className="fab fa-facebook-f link-icon"></i>
                                    </a>
                                </li>
                                <li className="item">
                                    <a href="https://instagram.com/" target="_blank" aria-label="Instagram" className="social-link hint--bounce hint--top hint--primary">
                                        <i className="fab fa-instagram link-icon"></i>
                                    </a>
                                </li>
                                <li className="item">
                                    <a href="https://linkedin.com/" target="_blank" aria-label="Linkedin" className="social-link hint--bounce hint--top hint--primary">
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
    {/* ====================  scroll top ==================== */}
    <a href="#" className="scroll-top" id="scroll-top">
        <i className="arrow-top fas fa-chevron-up"></i>
        <i className="arrow-bottom fas fa-chevron-up"></i>
    </a>
    {/* ====================  End of scroll top  ==================== */}
    {/*  Start Toolbar  */}
    <div className="demo-option-container">
        {/*  Start Toolbar  */}
        <div className="aeroland__toolbar">
            <div className="inner">
                <a className="quick-option hint--bounce hint--left hint--black primary-color-hover-important" href="#" aria-label="Quick Options">
                    <i className="fas fa-project-diagram"></i>
                </a>
                <a className="hint--bounce hint--left hint--black primary-color-hover-important" target="_blank" href="https://hasthemes.com/contact-us/" aria-label="Support Center">
                    <i className="far fa-life-ring"></i>
                </a>
                <a className="hint--bounce hint--left hint--black primary-color-hover-important" target="_blank" href="https://1.envato.market/c/417168/275988/4415?subId1=hastheme&amp;subId2=mitech-preview&amp;subId3=https%3A%2F%2Fthemeforest.net%2Fcart%2Fconfigure_before_adding%2F24906742%3Flicense%3Dregular%26size%3Dsource&amp;u=https%3A%2F%2Fthemeforest.net%2Fcart%2Fconfigure_before_adding%2F24906742%3Flicense%3Dregular%26size%3Dsource" aria-label="Purchase Mitech">
                    <i className="fas fa-shopping-cart"></i>
                </a>
            </div>
        </div>
        {/*  End Toolbar  */}
        {/*  Start Quick Link  */}
        <div className="demo-option-wrapper">
            <div className="demo-panel-header">
                <div className="title">
                    <h6 className="heading mt-30">IT Solutions Mitech - Technology, IT Solutions & Services Html5 Template</h6>
                </div>

                <div className="panel-btn mt-20">
                    <a className="ht-btn ht-btn-md" href="https://1.envato.market/c/417168/275988/4415?subId1=hastheme&amp;subId2=mitech-preview&amp;subId3=https%3A%2F%2Fthemeforest.net%2Fcart%2Fconfigure_before_adding%2F24906742%3Flicense%3Dregular%26size%3Dsource&amp;u=https%3A%2F%2Fthemeforest.net%2Fcart%2Fconfigure_before_adding%2F24906742%3Flicense%3Dregular%26size%3Dsource"><i className="fa fa-shopping-cart me-2"></i> Buy Now </a>
                </div>
            </div>
            <div className="demo-quick-option-list">
                <Link className="link hint--bounce hint--black hint--top hint--dark" href="/index-appointment" aria-label="Appointment">
                    <img className="img-fluid" src="/assets/images/demo-images/home-01.webp" alt="Images" />
                </Link>
                <Link className="link hint--bounce hint--black hint--top hint--dark" href="/index-infotechno" aria-label="Infotechno">
                    <img className="img-fluid" src="/assets/images/demo-images/home-02.webp" alt="Images" />
                </Link>
                <Link className="link hint--bounce hint--black hint--top hint--dark" href="/index-processing" aria-label="Processing">
                    <img className="img-fluid" src="/assets/images/demo-images/home-03.webp" alt="Images" />
                </Link>
                <Link className="link hint--bounce hint--black hint--top hint--dark" href="/index-services" aria-label="Services">
                    <img className="img-fluid" src="/assets/images/demo-images/home-04.webp" alt="Images" />
                </Link>
                <Link className="link hint--bounce hint--black hint--top hint--dark" href="/index-resolutions" aria-label="Resolutions">
                    <img className="img-fluid" src="/assets/images/demo-images/home-05.webp" alt="Images" />
                </Link>
                <Link className="link hint--bounce hint--black hint--top hint--dark" href="/index-cybersecurity" aria-label="Cybersecurity">
                    <img className="img-fluid" src="/assets/images/demo-images/home-06.webp" alt="Images" />
                </Link>
                <Link className="link hint--bounce hint--black hint--top hint--dark" href="/index-modern-it-company" aria-label="Modern IT Company">
                    <img className="img-fluid" src="/assets/images/demo-images/modern-it-company.webp" alt="Images" />
                </Link>
                <Link className="link hint--bounce hint--black hint--top hint--dark" href="/index-machine-learning" aria-label="Machine Learning">
                    <img className="img-fluid" src="/assets/images/demo-images/machine-learning.webp" alt="Images" />
                </Link>
                <Link className="link hint--bounce hint--black hint--top hint--dark" href="/index-software-innovation" aria-label="Software Innovation">
                    <img className="img-fluid" src="/assets/images/demo-images/software-innovation.webp" alt="Images" />
                </Link>
            </div>
        </div>
        {/*  End Quick Link  */}
    </div>
    {/*  End Toolbar  */}

    {/* ====================  mobile menu overlay ==================== */}
    <div className="mobile-menu-overlay" id="mobile-menu-overlay">
        <div className="mobile-menu-overlay__inner">
            <div className="mobile-menu-overlay__header">
                <div className="container-fluid">
                    <div className="row align-items-center">
                        <div className="col-md-6 col-8">
                            {/*  logo  */}
                            <div className="logo">
                                <Link href="/">
                                    <img src="/assets/images/logo/logo-dark.webp" className="img-fluid" alt="" />
                                </Link>
                            </div>
                        </div>
                        <div className="col-md-6 col-4">
                            {/*  mobile menu content  */}
                            <div className="mobile-menu-content text-end">
                                <span className="mobile-navigation-close-icon" id="mobile-menu-close-trigger"></span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="mobile-menu-overlay__body">
                <nav className="offcanvas-navigation">
                    <ul>
                        <li className="has-children">
                            <Link href="/">Home</Link>
                            <ul className="sub-menu">
                                <li><Link href="/index-infotechno"><span>Infotechno</span></Link></li>
                                <li><Link href="/index-processing"><span>Processing</span></Link></li>
                                <li><Link href="/index-appointment"><span>Appointment</span></Link></li>
                                <li><Link href="/index-services"><span>Services</span></Link></li>
                                <li><Link href="/index-resolutions"><span>Resolutions</span></Link></li>
                                <li><Link href="/index-cybersecurity"><span>cybersecurity</span></Link></li>
                                <li><Link href="/index-modern-it-company"><span>Modern IT Company</span></Link></li>
                                <li><Link href="/index-machine-learning"><span>Machine Learning</span></Link></li>
                                <li><Link href="/index-software-innovation"><span>Software Innovation</span></Link></li>
                            </ul>
                        </li>
                        <li className="has-children">
                            <a href="#">Company</a>
                            <ul className="sub-menu">
                                <li className="has-children">
                                    <Link href="/about-us-01"><span>About us</span></Link>
                                    <ul className="sub-menu">
                                        <li><Link href="/about-us-01"><span>About us 01</span></Link></li>
                                        <li><Link href="/about-us-02"><span>About us 02</span></Link></li>
                                        <li className="has-children">
                                            <a href="#"><span>Submenu Level Two</span></a>
                                            <ul className="sub-menu">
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
                        <li className="has-children">
                            <a href="#">IT solutions</a>
                            <ul className="sub-menu">
                                <li><Link href="/it-services"><span>IT Services</span></Link></li>
                                <li><Link href="/managed-it-service"><span>Managed IT Services</span></Link></li>
                                <li><Link href="/industries"><span>Industries</span></Link></li>
                                <li><Link href="/business-solution"><span>Business solution</span></Link></li>
                                <li><Link href="/it-services-details"><span>IT Services Details</span></Link></li>
                            </ul>
                        </li>
                        <li className="has-children">
                            <a href="#">Elements</a>
                            <ul className="sub-menu">
                                <li className="has-children">
                                    <a href="#">Element Group 01</a>
                                    <ul className="sub-menu">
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
                                <li className="has-children">
                                    <a href="#">Element Group 02</a>
                                    <ul className="sub-menu">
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
                                <li className="has-children">
                                    <a href="#">Element Group 03</a>
                                    <ul className="sub-menu">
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
                                <li className="has-children">
                                    <a href="#">Element Group 04</a>
                                    <ul className="sub-menu">
                                        <li><Link href="/element-testimonials"><span>Testimonials</span></Link></li>
                                        <li><Link href="/element-timeline"><span>Timeline</span></Link></li>
                                        <li><Link href="/element-carousel-sliders"><span>Carousel Sliders</span></Link></li>
                                        <li><Link href="/element-typed-text"><span>Typed Text</span></Link></li>
                                    </ul>
                                </li>

                            </ul>
                        </li>
                        <li className="has-children">
                            <a href="#">Case Studies</a>
                            <ul className="sub-menu">
                                <li><Link href="/case-studies"><span>Case Studies 01</span></Link></li>
                                <li><Link href="/case-studies-02"><span>Case Studies 02</span></Link></li>
                                <li><Link href="/single-smart-vision"><span>Single Layout</span></Link></li>
                            </ul>
                        </li>
                        <li className="has-children">
                            <a href="#">Blogs</a>
                            <ul className="sub-menu">
                                <li><Link href="/blog-list-large-image"><span>List Large Image</span></Link></li>
                                <li><Link href="/blog-list-left-large-image"><span>Left Large Image</span></Link></li>
                                <li><Link href="/blog-grid-classic"><span>Grid Classic</span></Link></li>
                                <li><Link href="/blog-grid-masonry"><span>Grid Masonry</span></Link></li>
                                <li className="has-children">
                                    <Link href="/blog-post-layout-one"><span>Single Layouts</span></Link>
                                    <ul className="sub-menu">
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
        </div>
    </div>
    {/* ====================  End of mobile menu overlay  ==================== */}







    {/* ====================  search overlay ==================== */}
    <div className="search-overlay" id="search-overlay">

        <div className="search-overlay__header">
            <div className="container-fluid">
                <div className="row align-items-center">
                    <div className="col-md-6 ms-auto col-4">
                        {/*  search content  */}
                        <div className="search-content text-end">
                            <span className="mobile-navigation-close-icon" id="search-close-trigger"></span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div className="search-overlay__inner">
            <div className="search-overlay__body">
                <div className="search-overlay__form">
                    <form action="#">
                        <input type="text" placeholder="Search" />
                    </form>
                </div>
            </div>
        </div>
    </div>
    {/* ====================  End of search overlay  ==================== */}








    
    </div>
  );
}
