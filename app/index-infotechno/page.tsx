'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function IndexInfotechno() {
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
            {/* ============ Infotechno Hero Start ============ */}
            <div className="infotechno-hero infotechno-bg">
                <div className="container-fluid">
                    <div className="row align-items-center">{/* baseline */}
                        <div className="col-lg-6 col-md-6">
                            <div className="infotechno-hero-text  wow move-up">
                                <h6>IT Design & Consulting </h6>
                                <h1 className="font-weight--reguler mb-15">Facilitate All <br />  Local IT-related Service Providers </h1>
                                <p>Highly Tailored IT Design, Management & Support Services. </p>
                                <div className="hero-button  mt-30">
                                    <a href="#" className="ht-btn ht-btn-md">Get details</a>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-6">
                            <div className="infotechno-hero-inner-images">
                                <div className="infotechno-inner-one">
                                    <img className="img-fluid" src="/assets/images/hero/home-infotechno-main-slider-slide-01-image-01.webp" alt="" />
                                </div>
                                <div className="infotechno-inner-two  wow move-up">
                                    <img className="img-fluid" src="/assets/images/hero/home-infotechno-main-slider-slide-01-image-02.webp" alt="" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* ============ Infotechno Hero End ============ */}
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
            {/* ===========  feature-images-wrapper  Start ============= */}
            <div className="feature-images-wrapper bg-gray section-space--ptb_100">
                <div className="container">

                    <div className="row">
                        <div className="col-lg-12">
                            {/*  section-title-wrap Start  */}
                            <div className="section-title-wrap text-center">
                                <h6 className="section-sub-title mb-20">Our services</h6>
                                <h3 className="heading">For your very specific industry, <br /> we have <span className="text-color-primary"> highly-tailored IT solutions.</span></h3>
                            </div>
                            {/*  section-title-wrap Start  */}
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-12">
                            <div className="feature-images__one">
                                <div className="row">

                                    <div className="col-lg-4 col-md-6 wow move-up">
                                        {/*  ht-box-icon Start  */}
                                        <div className="ht-box-images style-01">
                                            <div className="image-box-wrap">
                                                <div className="box-image">
                                                    <img className="img-fulid" src="/assets/images/icons/mitech-box-image-style-01-image-01-100x108.webp" alt="" />
                                                </div>
                                                <div className="content">
                                                    <h5 className="heading">IT Design </h5>
                                                    <div className="text">We provide the most responsive and functional IT design for companies and businesses worldwide.
                                                    </div>
                                                    <div className="circle-arrow">
                                                        <div className="middle-dot"></div>
                                                        <div className="middle-dot dot-2"></div>
                                                        <a href="#">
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
                                        <div className="ht-box-images style-01">
                                            <div className="image-box-wrap">
                                                <div className="box-image">
                                                    <img className="img-fulid" src="/assets/images/icons/mitech-box-image-style-01-image-02-100x108.webp" alt="" />
                                                </div>
                                                <div className="content">
                                                    <h5 className="heading">IT Management</h5>
                                                    <div className="text">It’s possible to simultaneously manage and transform information from one server to another.
                                                    </div>
                                                    <div className="circle-arrow">
                                                        <div className="middle-dot"></div>
                                                        <div className="middle-dot dot-2"></div>
                                                        <a href="#">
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
                                        <div className="ht-box-images style-01">
                                            <div className="image-box-wrap">
                                                <div className="box-image">
                                                    <img className="img-fulid" src="/assets/images/icons/mitech-box-image-style-01-image-03-100x108.webp" alt="" />
                                                </div>
                                                <div className="content">
                                                    <h5 className="heading">Data Security</h5>
                                                    <div className="text">Back up your database, store in a safe and secure place while still maintaining its accessibility.
                                                    </div>
                                                    <div className="circle-arrow">
                                                        <div className="middle-dot"></div>
                                                        <div className="middle-dot dot-2"></div>
                                                        <a href="#">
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

                            <div className="section-under-heading text-center section-space--mt_60 section-space--pt_30">Challenges are just opportunities in disguise. <a href="#">Take the challenge!</a></div>

                        </div>
                    </div>
                </div>
            </div>
            {/* ===========  feature-images-wrapper  End ============= */}

            {/*  ============ Our Experience Wrapper Start ===============  */}
            <div className="section-space--ptb_100 infotechno-section-bg-01">

                <div className="our-experience-wrapper">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-5">
                                <div className="section-title small-mb__40 tablet-mb__40">
                                    <h6 className="section-sub-title mb-20">Our company</h6>
                                    <h3 className="heading">We’ve been thriving in <span className="text-color-primary">38 years</span></h3>
                                    <p className="text mt-20">Mitech specializes in technological and IT-related services such as product engineering, warranty management, building cloud, infrastructure, network, etc. We put a strong focus on the needs of your business to figure out solutions that best fits your demand and nail it.</p>

                                    <div className="sider-title-button-box mt-30">
                                        <a href="#" className="ht-btn ht-btn-md">Join us now</a>
                                    </div>

                                </div>
                            </div>

                            <div className="col-lg-5 offset-lg-2">
                                <div className="ht-list style-auto-numbered-02">
                                    <div className="list-item">
                                        <a className="link" href="#">
                                            <div className="list-header">
                                                <div className="marker">
                                                    01
                                                </div>
                                                <div className="title-wrap">
                                                    <h6 className="title">How we can help your business? </h6>
                                                </div>
                                            </div>
                                        </a>
                                    </div>
                                    <div className="list-item">
                                        <a className="link" href="#">
                                            <div className="list-header">
                                                <div className="marker">
                                                    02
                                                </div>
                                                <div className="title-wrap">
                                                    <h6 className="title">Why become our partner? </h6>
                                                </div>
                                            </div>
                                        </a>
                                    </div>
                                    <div className="list-item">
                                        <a className="link" href="#">
                                            <div className="list-header">
                                                <div className="marker"> 03</div>
                                                <div className="title-wrap">
                                                    <h6 className="title"> What are the best of Mitech? </h6>
                                                </div>
                                            </div>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ===========  feature-large-images-wrapper  Start ============= */}
                <div className="feature-large-images-wrapper section-space--pt_100">
                    <div className="container">

                        <div className="row">
                            <div className="col-lg-12">
                                {/*  section-title-wrap Start  */}
                                <div className="section-title-wrap text-center section-space--mb_30">
                                    <h6 className="section-sub-title mb-20">Hire us, why not?</h6>
                                    <h3 className="heading">How we claim to <span className="text-color-primary"> excel?</span></h3>
                                </div>
                                {/*  section-title-wrap Start  */}
                            </div>
                        </div>

                        <div className="row">
                            <div className="col-12">
                                <div className="row row--35">

                                    <div className="col-lg-4 col-md-6 mt-30">
                                        {/*  Box large image warap Start  */}
                                        <a href="#" className="box-large-image__wrap wow move-up">
                                            <div className="box-large-image__box">
                                                <div className="box-large-image__midea">
                                                    <div className="images-midea">
                                                        <img src="/assets/images/box-image/blog-01-330x330.webp" width="330" height="330" className="img-fluid" alt="" />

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
                                                    <p>Our technical experts have a flair for developing <strong>clean-coded websites</strong> based on customers’ needs, global guidelines and trends.</p>
                                                </div>
                                            </div>
                                        </a>
                                        {/*  Box large image warap End  */}
                                    </div>

                                    <div className="col-lg-4 col-md-6  mt-30">
                                        {/*  Box large image warap Start  */}
                                        <a href="#" className="box-large-image__wrap wow move-up">
                                            <div className="box-large-image__box">
                                                <div className="box-large-image__midea">
                                                    <div className="images-midea">
                                                        <img src="/assets/images/box-image/mitech-home-infotechno-box-large-image-02-330x330.webp" width="330" height="330" className="img-fluid" alt="" />

                                                        <div className="button-wrapper">
                                                            <div className="btn tm-button">
                                                                <span className="button-text">Learn more</span>
                                                            </div>
                                                        </div>
                                                        <div className="heading-wrap">
                                                            <h5 className="heading">Efficient Database Security </h5>
                                                        </div>

                                                    </div>
                                                </div>

                                                <div className="box-large-image__content mt-30 text-center">
                                                    <p>Our technical experts have a flair for developing <strong>clean-coded websites</strong> based on customers’ needs, global guidelines and trends.</p>
                                                </div>
                                            </div>
                                        </a>
                                        {/*  Box large image warap End  */}
                                    </div>


                                    <div className="col-lg-4 col-md-6  mt-30">
                                        {/*  Box large image warap Start  */}
                                        <a href="#" className="box-large-image__wrap wow move-up">
                                            <div className="box-large-image__box">
                                                <div className="box-large-image__midea">
                                                    <div className="images-midea">
                                                        <img src="/assets/images/box-image/mitech-home-infotechno-box-large-image-03-330x330.webp" width="330" height="330" className="img-fluid" alt="" />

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
                                                    <p>Our technical experts have a flair for developing <strong>clean-coded websites</strong> based on customers’ needs, global guidelines and trends.</p>
                                                </div>
                                            </div>
                                        </a>
                                        {/*  Box large image warap End  */}
                                    </div>
                                </div>

                                <div className="section-under-heading text-center section-space--mt_40"><a href="#">Learn more about how we work span <i className="ml-1 button-icon fas fa-arrow-right"></i></a></div>

                            </div>
                        </div>
                    </div>
                </div>
                {/* ===========  feature-large-images-wrapper  End ============= */}


            </div>
            {/*  ============ Our Experience Wrapper End ===============  */}
            {/* =========== fun fact Wrapper Start ========== */}
            <div className="fun-fact-wrapper">
                <div className="container">
                    <div className="fun-fact-grid-4">
                        <div className="grid-item  wow move-up">
                            <div className="fun-fact--one text-center">
                                <h5 className="fun-fact__title">Successfully work <br /> with </h5>
                                <div className="fun-fact__count counter">1056</div>
                                <span className="fun-fact__text">HAPPY CLIENTS</span>
                            </div>
                        </div>
                        <div className="grid-item  wow move-up">
                            <div className="fun-fact--one text-center">
                                <h5 className="fun-fact__title">Successfully <br /> completed</h5>
                                <div className="fun-fact__count counter">491</div>
                                <span className="fun-fact__text">Finished projects</span>
                            </div>
                        </div>
                        <div className="grid-item  wow move-up">
                            <div className="fun-fact--one text-center">
                                <h5 className="fun-fact__title">Recruit more <br /> than</h5>
                                <div className="fun-fact__count counter">245</div>
                                <span className="fun-fact__text">SKilled Experts</span>
                            </div>
                        </div>
                        <div className="grid-item  wow move-up">
                            <div className="fun-fact--one text-center">
                                <h5 className="fun-fact__title">Blog <br /> update </h5>
                                <div className="fun-fact__count counter">1090</div>
                                <span className="fun-fact__text">Media Posts</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* =========== fun fact Wrapper End ========== */}
            {/* =========== Infotechno Video Wrapper Start ========== */}
            <div className="infotechno-video-wrapper infotechno-video-ptb infotechno-video-bg">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6 col-md-10 col-11 offset-md-2 offset-1 offset-lg-6 ms-auto">
                            <div className="video-content-wrap">
                                <div className="vieeo-content-inner">
                                    <h2 className="heading">Share the joy of achieving glorious moments<br />&amp; climbing up the top.</h2>

                                    <div className="viewo-text-wrap">
                                        <div className="video-popup infotech-video-box">
                                            <a href="https://www.youtube.com/watch?v=9No-FiEInLA" className="single-popup-wrap video-link">
                                                <div className="video-content">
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
                                                    <div className="video-text">
                                                        Watch video<br />intro
                                                    </div>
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
            {/* =========== Infotechno Video Wrapper End ========== */}
            {/* ===========  Projects wrapper Start ============= */}
            <div className="projects-wrapper projectinfotechno-bg section-space--ptb_100">
                <div className="container">

                    <div className="row">
                        <div className="col-lg-12">
                            {/*  section-title-wrap Start  */}
                            <div className="section-title-wrap text-center section-space--mb_40">
                                <h6 className="section-sub-title mb-20">Case studies</h6>
                                <h3 className="heading">Proud projects that<span className="text-color-primary">  make us stand out</span></h3>
                            </div>
                            {/*  section-title-wrap Start  */}
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-12">
                            <div className="projects-wrap swiper-container projects-slider__container">
                                <div className="swiper-wrapper">
                                    <div className="swiper-slide">
                                        {/*  Projects Wrap Start  */}
                                        <a href="#" className="projects-wrap style-01 wow move-up">
                                            <div className="projects-image-box">
                                                <div className="projects-image">
                                                    <img className="img-fluid" src="/assets/images/projects/case-study-01-480x298.webp" alt="" />
                                                </div>
                                                <div className="content">
                                                    <h6 className="heading">Mitech-Smart Vision</h6>
                                                    <div className="post-categories">Cyber Security</div>
                                                    <div className="text">At Mitech, we have a holistic and integrated approach towards core modernization to experience technological evolution.
                                                    </div>
                                                    <div className="box-projects-arrow">
                                                        <span className="button-text">View case study</span>
                                                        <i className="fas fa-arrow-right ml-1"></i>
                                                    </div>
                                                </div>
                                            </div>
                                        </a>
                                        {/*  Projects Wrap End  */}
                                    </div>

                                    <div className="swiper-slide">
                                        {/*  Projects Wrap Start  */}
                                        <a href="#" className="projects-wrap style-01 wow move-up">
                                            <div className="projects-image-box">
                                                <div className="projects-image">
                                                    <img className="img-fluid" src="/assets/images/projects/case-study-02-480x298.webp" alt="" />
                                                </div>
                                                <div className="content">
                                                    <h6 className="heading">Arden-Internal Networking</h6>
                                                    <div className="post-categories">Cyber Security</div>
                                                    <div className="text">The prospects for a company operating in this new market are varied and exciting. The potential …
                                                    </div>
                                                    <div className="box-projects-arrow">
                                                        <span className="button-text">View case study</span>
                                                        <i className="fas fa-arrow-right ml-1"></i>
                                                    </div>
                                                </div>
                                            </div>
                                        </a>
                                        {/*  Projects Wrap End  */}
                                    </div>

                                    <div className="swiper-slide">
                                        {/*  Projects Wrap Start  */}
                                        <a href="#" className="projects-wrap style-01 wow move-up">
                                            <div className="projects-image-box">
                                                <div className="projects-image">
                                                    <img className="img-fluid" src="/assets/images/projects/case-study-03-480x298.webp" alt="" />
                                                </div>
                                                <div className="content">
                                                    <h6 className="heading">A Freeserve case study</h6>
                                                    <div className="post-categories">Cyber Security</div>
                                                    <div className="text">The prospects for a company operating in this new market are varied and exciting. The potential …
                                                    </div>
                                                    <div className="box-projects-arrow">
                                                        <span className="button-text">View case study</span>
                                                        <i className="fas fa-arrow-right ml-1"></i>
                                                    </div>
                                                </div>
                                            </div>
                                        </a>
                                        {/*  Projects Wrap End  */}
                                    </div>

                                    <div className="swiper-slide">
                                        {/*  Projects Wrap Start  */}
                                        <a href="#" className="projects-wrap style-01 wow move-up">
                                            <div className="projects-image-box">
                                                <div className="projects-image">
                                                    <img className="img-fluid" src="/assets/images/projects/case-study-04-480x298.webp" alt="" />
                                                </div>
                                                <div className="content">
                                                    <h6 className="heading">Aqua – Research and Energy</h6>
                                                    <div className="post-categories">Cyber Security</div>
                                                    <div className="text">The prospects for a company operating in this new market are varied and exciting. The potential …
                                                    </div>
                                                    <div className="box-projects-arrow">
                                                        <span className="button-text">View case study</span>
                                                        <i className="fas fa-arrow-right ml-1"></i>
                                                    </div>
                                                </div>
                                            </div>
                                        </a>
                                        {/*  Projects Wrap End  */}
                                    </div>

                                </div>
                                <div className="swiper-pagination swiper-pagination-project mt_20"></div>
                            </div>

                            <div className="section-under-heading text-center section-space--mt_40">Challenges are just opportunities in disguise. <a href="#">Take the challenge!</a></div>

                        </div>
                    </div>
                </div>
            </div>
            {/* ===========  Projects wrapper End ============= */}

            {/* ====================  testimonial section ==================== */}
            <div className="testimonial-slider-area section-space--ptb_120 bg-gray-3">
                <div className="container-fluid container-fluid--cp-80">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="section-title-wrap text-center section-space--mb_60">
                                <h6 className="section-sub-title mb-20">Testimonials</h6>
                                <h3 className="heading">Why do people praise about<span className="text-color-primary"> Mitech?</span></h3>
                            </div>
                            <div className="testimonial-slider">
                                <div className="swiper-container testimonial-slider__container-two">
                                    <div className="swiper-wrapper testimonial-slider__wrapper">
                                        <div className="swiper-slide">
                                            <div className="testimonial-slider__single wow move-up">
                                                <h6 className="testimonial-subject">The Mitech team works really hard to ensure high level of quality</h6>
                                                <div className="testimonial-slider__text">There are thousands of IT service companies in the US. But there’s nothing like @Mitech. Their popularity and reputation are just evident. </div>
                                                <div className="author-info">
                                                    <div className="testimonial-slider__media">
                                                        <img src="/assets/images/testimonial/mitech-testimonial-avata-04-70x70.webp" className="img-fluid" alt="" />
                                                    </div>
                                                    <div className="testimonial-slider__author">
                                                        <h6 className="name">Maggie Strickland</h6>
                                                        <span className="designation">WEB DESIGNER</span>
                                                    </div>
                                                </div>

                                            </div>
                                        </div>
                                        <div className="swiper-slide">
                                            <div className="testimonial-slider__single wow move-up">
                                                <h6 className="testimonial-subject">The Mitech team works really hard to ensure high level of quality</h6>
                                                <div className="testimonial-slider__text">I discovered @Mitech services by chance on the Internet to find a suitable IT services provider. This must be fate, not an accident at all.</div>
                                                <div className="author-info">
                                                    <div className="testimonial-slider__media">
                                                        <img src="/assets/images/testimonial/mitech-testimonial-avata-02-70x70.webp" className="img-fluid" alt="" />
                                                    </div>
                                                    <div className="testimonial-slider__author">
                                                        <h6 className="name">Robert Amplilian</h6>
                                                        <span className="designation">Marketing</span>
                                                    </div>
                                                </div>

                                            </div>
                                        </div>
                                        <div className="swiper-slide">
                                            <div className="testimonial-slider__single wow move-up">
                                                <h6 className="testimonial-subject">The Mitech team works really hard to ensure high level of quality</h6>
                                                <div className="testimonial-slider__text">IT service is not an easy path to follow. But these guys can make it to the top with premium services and dedicated customer support.</div>
                                                <div className="author-info">
                                                    <div className="testimonial-slider__media">
                                                        <img src="/assets/images/testimonial/mitech-testimonial-avata-01-70x70.webp" className="img-fluid" alt="" />
                                                    </div>
                                                    <div className="testimonial-slider__author">
                                                        <h6 className="name">Stephen Mearsley</h6>
                                                        <span className="designation">PR Officer</span>
                                                    </div>
                                                </div>

                                            </div>
                                        </div>
                                        <div className="swiper-slide">
                                            <div className="testimonial-slider__single wow move-up">
                                                <h6 className="testimonial-subject">The Mitech team works really hard to ensure high level of quality</h6>
                                                <div className="testimonial-slider__text">There are thousands of IT service companies in the US. But there’s nothing like @Mitech. Their popularity and reputation are just evident. </div>
                                                <div className="author-info">
                                                    <div className="testimonial-slider__media">
                                                        <img src="/assets/images/testimonial/mitech-testimonial-avata-03-70x70.webp" className="img-fluid" alt="" />
                                                    </div>
                                                    <div className="testimonial-slider__author">
                                                        <h6 className="name">Monica Blews</h6>
                                                        <span className="designation">PR Officer</span>
                                                    </div>
                                                </div>

                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="swiper-pagination swiper-pagination-t0 section-space--mt_40"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* ====================  End of testimonial section  ==================== */}


            {/* ====================  Blog Section Start ==================== */}
            <div className="blog-section-wrapper section-space--pt_100  section-space--pb_70">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-4 col-md-12 wow move-up">

                            <div className="section-title tablet-mb__60 section-space--mb_30 tablet-mt__0 small-mt__0 small-mb__60 mt-30">
                                <h6 className="section-sub-title mb-20">Blogs & news</h6>
                                <h3 className="heading">Interesting articles<span className="text-color-primary"> updated daily</span></h3>
                                <ul className="infotechno-blog-list mt-30">
                                    <li>
                                        <a href="#">Ideas for High Returns on Investment</a>
                                    </li>
                                    <li>
                                        <a href="#">How Technology Made Businesses More Efficient</a>
                                    </li>
                                    <li>
                                        <a href="#">Data Secure on Transitioning to a New Office</a>
                                    </li>
                                    <li>
                                        <a href="#">The Keys to Persuading Customers Nowadays</a>
                                    </li>
                                    <li>
                                        <a href="#">Blockchain Technology Effects on Logistics Sector?</a>
                                    </li>
                                </ul>

                            </div>

                        </div>

                        <div className="col-lg-4 col-md-6 wow move-up">
                            {/* ======= Single Blog Item Start ======== */}
                            <div className="single-blog-item blog-grid">
                                {/*  Post Feature Start  */}
                                <div className="post-feature blog-thumbnail">
                                    <Link href="/blog-post-layout-one">
                                        <img className="img-fluid" src="/assets/images/blog/blog-03-370x230.webp" alt="Blog Images" />
                                    </Link>
                                </div>
                                {/*  Post Feature End  */}

                                {/*  Post info Start  */}
                                <div className="post-info lg-blog-post-info">
                                    <div className="post-meta">
                                        <div className="post-date">
                                            <span className="far fa-calendar meta-icon"></span>
                                            February 28, 2019
                                        </div>
                                    </div>

                                    <h5 className="post-title font-weight--bold">
                                        <a href="#">5 Ways Technology Has Improved Business Today</a>
                                    </h5>

                                    <div className="post-excerpt mt-15">
                                        <p>They play a role in making operations more seamless, bridging the gap between authorities, consumers and businesses. …</p>
                                    </div>
                                    <div className="btn-text">
                                        <a href="#">Read more <i className="ml-1 button-icon fas fa-arrow-right"></i></a>
                                    </div>
                                </div>
                                {/*  Post info End  */}
                            </div>
                            {/* ===== Single Blog Item End ========= */}

                        </div>

                        <div className="col-lg-4 col-md-6 wow move-up">
                            {/* ======= Single Blog Item Start ======== */}
                            <div className="single-blog-item blog-grid">
                                {/*  Post Feature Start  */}
                                <div className="post-feature blog-thumbnail">
                                    <Link href="/blog-post-layout-one">
                                        <img className="img-fluid" src="/assets/images/blog/blog-02-370x230.webp" alt="Blog Images" />
                                    </Link>
                                </div>
                                {/*  Post Feature End  */}

                                {/*  Post info Start  */}
                                <div className="post-info lg-blog-post-info">
                                    <div className="post-meta">
                                        <div className="post-date">
                                            <span className="far fa-calendar meta-icon"></span>
                                            February 28, 2019
                                        </div>
                                    </div>

                                    <h5 className="post-title font-weight--bold">
                                        <a href="#">How Wireless Technology is Changing Business</a>
                                    </h5>

                                    <div className="post-excerpt mt-15">
                                        <p>It is far wiser to do your own installations and ensure that all data flowing through the organization has end-to-end encryption. …</p>
                                    </div>
                                    <div className="btn-text">
                                        <a href="#">Read more <i className="ml-1 button-icon fas fa-arrow-right"></i></a>
                                    </div>
                                </div>
                                {/*  Post info End  */}
                            </div>
                            {/* ===== Single Blog Item End ========= */}

                        </div>


                    </div>
                </div>
            </div>
            {/* ====================  Blog Section End  ==================== */}
            {/* ====================  Conact us Section Start ==================== */}
            <div className="contact-us-section-wrappaer infotechno-contact-us-bg section-space--ptb_120">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6 col-lg-6">
                            <div className="conact-us-wrap-one">
                                <h3 className="heading">Obtaining further information by <span className="text-color-primary">make a contact</span> with our experienced IT staffs. </h3>

                                <div className="sub-heading">We’re available for 8 hours a day!<br />Contact to require a detailed analysis and assessment of your plan.</div>

                            </div>
                        </div>

                        <div className="col-lg-6 col-lg-6">
                            <div className="contact-info-one text-center">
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
