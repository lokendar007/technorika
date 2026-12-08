'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function ItServicesDetails() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div>
{/* ====================  header area ==================== */}
    <div className="header-area header-area--default">

        {/*  Header Top Wrap Start  */}
        <div className="header-top-wrap border-bottom">
            <div className="container-fluid">
                <div className="row">
                    <div className="col-lg-12">
                        <p className="text-center top-message"><a href="#">Now Hiring:</a> Are you a driven and motivated 1st Line IT Support Engineer?</p>
                    </div>
                </div>
            </div>
        </div>
        {/*  Header Top Wrap End  */}

        {/*  Header Bottom Wrap Start  */}
        <div className="header-bottom-wrap header-sticky">
            <div className="container-fluid">
                <div className="row">
                    <div className="col-lg-12">
                        <div className="header default-menu-style position-relative">

                            {/*  brand logo  */}
                            <div className="header__logo">
                                <Link href="/">
                                    <img src="/assets/images/logo/logo-dark.webp" aria-label="Mitech Logo" width="160" height="48" className="img-fluid" alt="" />
                                </Link>
                            </div>

                            {/*  header midle box   */}
                            <div className="header-midle-box">
                                <div className="header-bottom-wrap d-md-block d-none">
                                    <div className="header-bottom-inner">
                                        <div className="header-bottom-left-wrap">
                                            {/*  navigation menu  */}
                                            <div className="header__navigation d-none d-xl-block">
                                                <nav className="navigation-menu primary--menu">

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
                                        </div>
                                    </div>
                                </div>

                            </div>

                            {/*  header right box  */}
                            <div className="header-right-box">
                                <div className="header-right-inner" id="hidden-icon-wrapper">

                                    {/*  language-menu  */}
                                    <div className="language-menu">
                                        <ul>
                                            <li>
                                                <a href="#" className="">
                                                    <img className="ls-flag" src="/assets/images/flags/en.webp" alt="en" title="English" />
                                                    <span className="wpml-ls-native">English
                                                </span></a>

                                                <ul className="ls-sub-menu">
                                                    <li className="">
                                                        <a href="#" className="">
                                                            <img className="ls-flag" src="/assets/images/flags/fr.webp" alt="en" title="Français" /><span className="wpml-ls-native">Français
                                                        </span></a>
                                                    </li>
                                                    <li className="">
                                                        <a href="#" className="">
                                                            <img className="wpml-ls-flag" src="/assets/images/flags/de.webp" alt="de" title="Deutsch" /><span className="wpml-ls-native">Deutsch
                                                        </span></a>
                                                    </li>

                                                </ul>

                                            </li>

                                        </ul>
                                    </div>

                                    {/*  header-search-form  */}
                                    <div className="header-search-form default-search">
                                        <form action="#" className="search-form-top">
                                            <input className="search-field" type="text" placeholder="Search…" />
                                            <button className="search-submit">
                                                <i className="search-btn-icon fa fa-search"></i>
                                            </button>
                                        </form>
                                    </div>
                                </div>

                                {/*  mobile menu  */}
                                <div className="mobile-navigation-icon d-block d-xl-none" id="mobile-menu-trigger">
                                    <i></i>
                                </div>
                                {/*  hidden icons menu  */}
                                <div className="hidden-icons-menu d-block d-md-none" id="hidden-icon-trigger">
                                    <a href="#">
                                        <i className="far fa-ellipsis-h-alt"></i>
                                    </a>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>
        {/*  Header Bottom Wrap End  */}

    </div>
    {/* ====================  End of header area  ==================== */}














    <div id="main-wrapper">
        <div className="site-wrapper-reveal">
            <div className="about-banner-wrap banner-space bg-img" style={{ backgroundImage: "url('/assets/images/bg/managed-it-services-hero-bg.webp')" }}>
                <div className="container">
                    <div className="row">
                        <div className="col-lg-8 m-auto">
                            <div className="about-banner-content text-center">
                                <h1 className="mb-15 text-white">Services Details</h1>
                                <h5 className="font-weight--normal text-white">Reach out to the world’s most reliable IT services.</h5>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* ===========  feature-large-images-wrapper  Start ============= */}
            <div className="feature-large-images-wrapper section-space--ptb_100">
                <div className="container">
                    <div className="cybersecurity-about-box">
                        <div className="row">
                            <div className="col-lg-4">
                                <div className="modern-number-01">
                                    <h3 className="heading mt-30">Learn More About Our <span className="text-color-primary"> Success <br /> Stories</span></h3>
                                </div>
                            </div>
                            <div className="col-lg-7 offset-lg-1">
                                <div className="conact-us-wrap-one managed-it">
                                    <h5 className="heading ">Mitech specializes in <span className="text-color-primary"> technological and IT-related services</span> such as product engineering, warranty management, building cloud, infrastructure, network, etc. </h5>

                                    <div className="sub-heading">We’re available for 8 hours a day!<br />Contact to require a detailed analysis and assessment of your plan.</div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
            {/* ===========  feature-large-images-wrapper  End ============= */}

            <div className="accordion-wrapper section-space--pb_100">
                <div className="container">
                    <div className="row ">
                        <div className="col-lg-6 pe-5">
                            <div className="faq-two-wrapper section-space--mt_40">
                                <div id="accordion_two">
                                    <div className="card">
                                        <div className="card-header" id="heading__10">
                                            <h5 className="mb-0 font-weight--bold">
                                                <button className="btn-link" data-bs-toggle="collapse" data-bs-target="#tab__10" aria-expanded="true" aria-controls="tab__10">
                                                    New multiple site connectivity <span>
                                            <i className="fas fa-chevron-circle-down"></i>
                                            <i className="fas fa-chevron-circle-right"></i> </span>
                                                </button>
                                            </h5>
                                        </div>

                                        <div id="tab__10" className="show" aria-labelledby="heading__10" data-bs-parent="#accordion_two">
                                            <div className="card-body">
                                                <p>We use a newly developed technology to connect sites that are based on different types of servers and networks, SiteConnect, which helps to reduce the misinterpretation of signals as well as the loss of data during transfering. </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="card">
                                        <div className="card-header" id="heading__11">
                                            <h5 className="mb-0">
                                                <button className="btn-link collapsed" data-bs-toggle="collapse" data-bs-target="#collapse__11" aria-expanded="false" aria-controls="collapse__11">
                                                    IT Security & Software<span>
                                            <i className="fas fa-chevron-circle-down"></i>
                                            <i className="fas fa-chevron-circle-right"></i>  </span>
                                                </button>
                                            </h5>
                                        </div>
                                        <div id="collapse__11" className="collapse" aria-labelledby="heading__11" data-bs-parent="#accordion_two">
                                            <div className="card-body">
                                                <p>To keep your systems, your devices, and network stay secure, we have developed a new program that limits the access of suspicious objects or people and authenticate all logins to the system. </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="card">
                                        <div className="card-header" id="heading__12">
                                            <h5 className="mb-0">
                                                <button className="btn-link collapsed" data-bs-toggle="collapse" data-bs-target="#collapse__12" aria-expanded="false" aria-controls="collapse__12">
                                                    Weak hosted capability<span><i className="fas fa-chevron-circle-down"></i>
                                    <i className="fas fa-chevron-circle-right"></i> </span>
                                                </button>
                                            </h5>
                                        </div>
                                        <div id="collapse__12" className="collapse" aria-labelledby="heading__12" data-bs-parent="#accordion_two">
                                            <div className="card-body">
                                                <p>Some hosts are unaware of the potential risks as well as security loopholes in their system. By detecting these errors and taking prompt actions on improving firewalls, we can upgrade the system security. </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="card">
                                        <div className="card-header" id="heading__13">
                                            <h5 className="mb-0">
                                                <button className="collapsed" data-bs-toggle="collapse" data-bs-target="#collapse__13" aria-expanded="false" aria-controls="collapse__13">
                                                    Build internal network <span><i className="fas fa-chevron-circle-down"></i>
                                    <i className="fas fa-chevron-circle-right"></i>  </span>
                                                </button>
                                            </h5>
                                        </div>
                                        <div id="collapse__13" className="collapse" aria-labelledby="heading__13" data-bs-parent="#accordion_two">
                                            <div className="card-body">
                                                <p>The internal network is essential for all companies and corporations, especially for those working in IT sector. To avoid possible risks when sharing internal confidential files and documentation to an external receiver, internal network must be strong. </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-6">
                            {/*  Start single-popup-wrap  */}
                            <div className="video-interview section-space--mt_40 video-popup">
                                <a href="https://www.youtube.com/watch?v=9No-FiEInLA" className="video-link mt-30">
                                    <div className="single-popup-wrap">
                                        <img className="img-fluid border-radus-5" src="/assets/images/bg/mitech-home-infotechno-box-large-image-03-540x320.webp" alt="" />
                                        <div className="ht-popup-video video-button">
                                            <div className="video-mark">
                                                <div className="wave-pulse wave-pulse-1"></div>
                                                <div className="wave-pulse wave-pulse-2"></div>
                                            </div>
                                            <div className="video-button__two">
                                                <div className="video-play">
                                                    <span className="video-play-icon"></span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </a>
                            </div>
                            {/*  End single-popup-wrap  */}
                        </div>
                    </div>
                </div>
            </div>

            {/* ===========  feature-icon-wrapper  Start ============= */}
            <div className="feature-icon-wrapper section-space--pb_70">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="section-title-wrap text-center section-space--mb_20">
                                <h3 className="heading">Prominent IT Security Services</h3>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-12">
                            <div className="feature-list__three">
                                <div className="row">
                                    <div className="col-lg-6">
                                        <div className="grid-item animate">
                                            <div className="ht-box-icon style-03">
                                                <div className="icon-box-wrap">
                                                    <div className="content-header">
                                                        <div className="icon">
                                                            <i className="far fa-life-ring"></i>
                                                        </div>
                                                        <h5 className="heading">
                                                            Mitech Management Systems
                                                        </h5>
                                                    </div>
                                                    <div className="content">
                                                        <div className="text">Our service offerings enhance customer experience throughout secure & highly functional end-to-end warranty management.</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-6">
                                        <div className="grid-item animate">
                                            <div className="ht-box-icon style-03">
                                                <div className="icon-box-wrap">
                                                    <div className="content-header">
                                                        <div className="icon">
                                                            <i className="fas fa-lock"></i>
                                                        </div>
                                                        <h5 className="heading">
                                                            Reliable Multi-function Technology
                                                        </h5>
                                                    </div>
                                                    <div className="content">
                                                        <div className="text">Develop and propose product improvements through periodical and accurate testing, repairing & refining every version.</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-6">
                                        <div className="grid-item animate">
                                            <div className="ht-box-icon style-03">
                                                <div className="icon-box-wrap">
                                                    <div className="content-header">
                                                        <div className="icon">
                                                            <i className="fas fa-globe"></i>
                                                        </div>
                                                        <h5 className="heading">
                                                            Highly Professional Staffs
                                                        </h5>
                                                    </div>
                                                    <div className="content">
                                                        <div className="text">Develop and propose product improvements through periodical and accurate testing, repairing & refining every version.</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-6">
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
            {/* ===========  feature-icon-wrapper  End ============= */}


            {/* ========= Pricing Table Area Start ========== */}
            <div className="pricing-table-area section-space--ptb_100 bg-gray">
                <div className="pricing-table-title-area position-relative">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-12">
                                <div className="section-title-wrapper text-center section-space--mb_40 wow move-up">
                                    <h6 className="section-sub-title mb-20">Style 01</h6>
                                    <h3 className="section-title">Affordable price plans<span className="text-color-primary"> for you! </span></h3>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="pricing-table-content-area">
                    <div className="container">

                        <div className="row">
                            <div className="col-12 text-center wow move-up">
                                <ul className="nav justify-content-center ht-plans-menu  section-space--mb_60" role="tablist">
                                    <li className="tab__item nav-item active">
                                        <a className="nav-link active" data-bs-toggle="tab" href="#month-tab" role="tab" aria-selected="true">Per month</a>
                                    </li>
                                    <li className="tab__item nav-item ">
                                        <a className="nav-link" data-bs-toggle="tab" href="#year-tab" role="tab" aria-selected="false">Per year</a>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        <div className="tab-content ht-tab__content wow move-up">
                            <div className="tab-pane fade show active" id="month-tab" role="tabpanel">
                                <div className="row pricing-table-one">
                                    <div className="col-12 col-md-6 col-lg-4 col-xl-4 pricing-table">
                                        <div className="pricing-table__inner">
                                            <div className="pricing-table__header">
                                                <h6 className="sub-title">Basic</h6>
                                                <div className="pricing-table__image">
                                                    <img src="/assets/images/icons/mitech-pricing-box-icon-01-90x90.webp" className="img-fluid" alt="" />
                                                </div>
                                                <div className="pricing-table__price-wrap">
                                                    <h6 className="currency">$</h6>
                                                    <h6 className="price">19</h6>
                                                    <h6 className="period">/mo</h6>
                                                </div>
                                            </div>
                                            <div className="pricing-table__body">
                                                <div className="pricing-table__footer">
                                                    <a href="#" className="ht-btn ht-btn-md ht-btn--outline">Get started</a>
                                                </div>
                                                <ul className="pricing-table__list text-left">
                                                    <li>03 projects</li>
                                                    <li>Quality &amp; Customer Experience</li>
                                                    <li><span className="featured">Try for free, forever!</span></li>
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
                                                    <img src="/assets/images/icons/mitech-pricing-box-icon-02-88x88.webp" className="img-fluid" alt="" />
                                                </div>
                                                <div className="pricing-table__price-wrap">
                                                    <h6 className="currency">$</h6>
                                                    <h6 className="price">59</h6>
                                                    <h6 className="period">/mo</h6>
                                                </div>
                                            </div>
                                            <div className="pricing-table__body">
                                                <div className="pricing-table__footer">
                                                    <a href="#" className="ht-btn  ht-btn-md ">Get started</a>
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
                                                    <img src="/assets/images/icons/mitech-pricing-box-icon-03-90x90.webp" className="img-fluid" alt="" />
                                                </div>
                                                <div className="pricing-table__price-wrap">
                                                    <h6 className="currency">$</h6>
                                                    <h6 className="price">29</h6>
                                                    <h6 className="period">/mo</h6>
                                                </div>
                                            </div>
                                            <div className="pricing-table__body">
                                                <div className="pricing-table__footer">
                                                    <a href="#" className="ht-btn ht-btn-md ht-btn--outline">Get started</a>
                                                </div>
                                                <ul className="pricing-table__list text-left">
                                                    <li>10 projects</li>
                                                    <li>Power And Predictive Dialing </li>
                                                    <li>Quality &amp; Customer Experience </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="tab-pane fade" id="year-tab" role="tabpanel">

                                <div className="row pricing-table-one">
                                    <div className="col-12 col-md-6 col-lg-4 col-xl-4 pricing-table">
                                        <div className="pricing-table__inner">
                                            <div className="pricing-table__header">
                                                <h6 className="sub-title">Basic</h6>
                                                <div className="pricing-table__image">
                                                    <img src="/assets/images/icons/mitech-pricing-box-icon-01-90x90.webp" className="img-fluid" alt="" />
                                                </div>
                                                <div className="pricing-table__price-wrap">
                                                    <h6 className="currency">$</h6>
                                                    <h6 className="price">199</h6>
                                                    <h6 className="period">/mo</h6>
                                                </div>
                                            </div>
                                            <div className="pricing-table__body">
                                                <div className="pricing-table__footer">
                                                    <a href="#" className="ht-btn ht-btn-md ht-btn--outline">Get started</a>
                                                </div>
                                                <ul className="pricing-table__list text-left">
                                                    <li>03 projects</li>
                                                    <li>Quality &amp; Customer Experience</li>
                                                    <li><span className="featured">Try for free, forever!</span></li>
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
                                                    <img src="/assets/images/icons/mitech-pricing-box-icon-02-88x88.webp" className="img-fluid" alt="" />
                                                </div>
                                                <div className="pricing-table__price-wrap">
                                                    <h6 className="currency">$</h6>
                                                    <h6 className="price">599</h6>
                                                    <h6 className="period">/mo</h6>
                                                </div>
                                            </div>
                                            <div className="pricing-table__body">
                                                <div className="pricing-table__footer">
                                                    <a href="#" className="ht-btn  ht-btn-md ">Get started</a>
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
                                                    <img src="/assets/images/icons/mitech-pricing-box-icon-03-90x90.webp" className="img-fluid" alt="" />
                                                </div>
                                                <div className="pricing-table__price-wrap">
                                                    <h6 className="currency">$</h6>
                                                    <h6 className="price">299</h6>
                                                    <h6 className="period">/mo</h6>
                                                </div>
                                            </div>
                                            <div className="pricing-table__body">
                                                <div className="pricing-table__footer">
                                                    <a href="#" className="ht-btn ht-btn-md ht-btn--outline">Get started</a>
                                                </div>
                                                <ul className="pricing-table__list text-left">
                                                    <li>10 projects</li>
                                                    <li>Power And Predictive Dialing </li>
                                                    <li>Quality &amp; Customer Experience </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* ========= Pricing Table Area End ========== */}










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

        </div>


        {/* ====================  footer area ==================== */}
        <div className="footer-area-wrapper bg-gray">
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
    {/* ====================  scroll top ==================== */}
    <a href="#" className="scroll-top" id="scroll-top">
        <i className="arrow-top fas fa-chevron-up"></i>
        <i className="arrow-bottom fas fa-chevron-up"></i>
    </a>
    {/* ====================  End of scroll top  ==================== */}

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
