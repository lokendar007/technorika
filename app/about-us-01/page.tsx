'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function AboutUs01() {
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
            <div className="about-banner-wrap banner-space about-us-bg">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-8 m-auto">
                            <div className="about-banner-content text-center">
                                <h1 className="mb-15 text-white">About Mitech</h1>
                                <h5 className="font-weight--normal text-white">Mitech specializes in technological and IT-related services such as product engineering, warranty management, building cloud, infrastructure, network, etc. </h5>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* ===========  feature-large-images-wrapper  Start ============= */}
            <div className="feature-large-images-wrapper section-space--ptb_100">
                <div className="container">

                    <div className="row">
                        <div className="col-lg-12">
                            {/*  section-title-wrap Start  */}
                            <div className="section-title-wrap text-center section-space--mb_60">
                                <h6 className="section-sub-title mb-20">Our company</h6>
                                <h3 className="heading">We run all kinds of IT services that <br /> vow your <span className="text-color-primary"> success</span></h3>
                            </div>
                            {/*  section-title-wrap Start  */}
                        </div>
                    </div>

                    <div className="cybersecurity-about-box section-space--pb_70">
                        <div className="row">
                            <div className="col-lg-4 offset-lg-1">
                                <div className="modern-number-01">
                                    <h2 className="heading  me-5"><span className="mark-text">38</span>Years’ Experience in IT</h2>
                                    <h6 className="heading mt-30">More About Our Success Stories</h6>
                                </div>
                            </div>

                            <div className="col-lg-5 offset-lg-1">
                                <div className="cybersecurity-about-text">
                                    <div className="text">Mitech specializes in technological and IT-related services such as product engineering, warranty management, building cloud, infrastructure, network, etc. We put a strong focus on the needs of your business to figure out solutions that best fits your demand and nail it.</div>
                                    <div className="button-text">
                                        <a href="#" className="btn-text">
                                            Discover now
                                            <span className="button-icon ml-1">
                                    <i className="fas fa-arrow-right"></i>
                                
                                        </span></a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>


                    <div className="row">
                        <div className="col-12">
                            <div className="feature-images__six">
                                <div className="row">
                                    <div className="col-lg-4 col-md-6 wow move-up">
                                        {/*  ht-box-icon Start  */}
                                        <div className="ht-box-images style-06">
                                            <div className="image-box-wrap">
                                                <div className="box-image">
                                                    <div className="default-image">
                                                        <img className="img-fulid" src="/assets/images/icons/mitech-box-image-style-06-image-01-120x120.webp" alt="" />
                                                    </div>
                                                </div>
                                                <div className="content">
                                                    <h5 className="heading">What we can do?</h5>
                                                    <div className="text">We put a strong focus on the needs of your business to figure out solutions that best fits your demand and nail it.
                                                    </div>
                                                    <a href="#" className="box-images-arrow">
                                                        <span className="button-text">Discover now</span>
                                                        <i className="fas fa-arrow-right"></i>
                                                    </a>
                                                </div>
                                            </div>
                                        </div>
                                        {/*  ht-box-icon End  */}
                                    </div>
                                    <div className="col-lg-4 col-md-6 wow move-up">
                                        {/*  ht-box-icon Start  */}
                                        <div className="ht-box-images style-06">
                                            <div className="image-box-wrap">
                                                <div className="box-image">
                                                    <div className="default-image">
                                                        <img className="img-fulid" src="/assets/images/icons/mitech-box-image-style-06-image-02-120x120.webp" alt="" />
                                                    </div>
                                                </div>
                                                <div className="content">
                                                    <h5 className="heading">Become our partners?</h5>
                                                    <div className="text">Our preventive and progressive approach will help you take the lead while addressing possible threats in managing data.
                                                    </div>
                                                    <a href="#" className="box-images-arrow">
                                                        <span className="button-text">Discover now</span>
                                                        <i className="fas fa-arrow-right"></i>
                                                    </a>
                                                </div>
                                            </div>
                                        </div>
                                        {/*  ht-box-icon End  */}
                                    </div>
                                    <div className="col-lg-4 col-md-6 wow move-up">
                                        {/*  ht-box-icon Start  */}
                                        <div className="ht-box-images style-06">
                                            <div className="image-box-wrap">
                                                <div className="box-image">
                                                    <div className="default-image">
                                                        <img className="img-fulid" src="/assets/images/icons/mitech-box-image-style-06-image-03-120x120.webp" alt="" />
                                                    </div>
                                                </div>
                                                <div className="content">
                                                    <h5 className="heading">Need a hand?</h5>
                                                    <div className="text">Our support team is available 24/7 a day, 7 days a week and can get ready for solving any of your situational rising problems.
                                                    </div>
                                                    <a href="#" className="box-images-arrow">
                                                        <span className="button-text">Discover now</span>
                                                        <i className="fas fa-arrow-right"></i>
                                                    </a>
                                                </div>
                                            </div>
                                        </div>
                                        {/*  ht-box-icon End  */}
                                    </div>

                                </div>
                            </div>

                            <div className="section-under-heading text-center section-space--mt_60">Challenges are just opportunities in disguise. <a href="#">Take the challenge!</a></div>

                        </div>
                    </div>
                </div>
            </div>
            {/* ===========  feature-large-images-wrapper  End ============= */}




            {/* ========= About Resources Wrapper Start =========== */}
            <div className="about-resources-wrapper">
                <div className="container-fluid">
                    <div className="row align-items-center">
                        <div className="col-lg-6 order-2 order-lg-1">
                            <div className="resources-left-box">
                                <div className="resources-inner">
                                    <h6 className="sub-title mb-20">Resources</h6>
                                    <h3 className="heading">Get a copy of brochure on <span className="text-color-primary"> Brand New IT Tech.</span></h3>
                                    <div className="button mt-30">
                                        <a href="#" className="ht-btn ht-btn-md">Download now (3MB)</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 order-1 order-lg-2">
                            <div className="resources-right-box">
                                <div className="resources-right-inner text-center">
                                    <div className="resources-images">
                                        <img className="img-fluid" src="/assets/images/banners/managed-it-services-book-cover.webp" alt="" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* ========= About Resources Wrapper End =========== */}
            {/* ========= About Delivering Wrapper Start =========== */}
            <div className="about-delivering-wrapper section-space--ptb_100">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="section-title-wrap text-center section-space--mb_20">
                                <h3 className="heading">We excel in delivering <br />optimal solutions.</h3>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-6">
                            <div className="delivering-optimal-wrap">
                                <div className="list-item">
                                    <div className="marker"></div>
                                    <div className="title-wrap">
                                        <h5 className="title"> Warranty Management IT </h5>
                                        <div className="desc">Our service offerings enhance customer experience throughout secure &amp; highly functional end-to-end warranty management. </div>
                                    </div>
                                </div>
                                <div className="list-item">
                                    <div className="marker"></div>
                                    <div className="title-wrap">
                                        <h5 className="title"> Quality Control System </h5>
                                        <div className="desc">It's more than a responsibility but a guarantee from us to gain customer trust with highly reliable quality control system. </div>
                                    </div>
                                </div>
                                <div className="list-item">
                                    <div className="marker"></div>
                                    <div className="title-wrap">
                                        <h5 className="title">Highly Professional Staffs </h5>
                                        <div className="desc">Having obtained the official & formal training in IT technology and technical fields, our staffs know more than what they show. </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="delivering-optimal-wrap">
                                <div className="list-item">
                                    <div className="marker"></div>
                                    <div className="title-wrap">
                                        <h5 className="title">Product Engineering & Services </h5>
                                        <div className="desc">Develop and propose product improvements through periodical and accurate testing, repairing & refining every version. </div>
                                    </div>
                                </div>
                                <div className="list-item">
                                    <div className="marker"></div>
                                    <div className="title-wrap">
                                        <h5 className="title">Infrastructure Integration Technology </h5>
                                        <div className="desc">At Mitech, we have a holistic and integrated approach towards core modernization to experience technological evolution. </div>
                                    </div>
                                </div>
                                <div className="list-item">
                                    <div className="marker"></div>
                                    <div className="title-wrap">
                                        <h5 className="title">Information Security Management </h5>
                                        <div className="desc">Information security has been a rising issue lately due to a series of scandals from big companies, rest assured, we're here. </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* =========== fun fact Wrapper Start ========== */}
            <div className="fun-fact-wrapper bg-theme-default section-space--pb_30 section-space--pt_60">
                <div className="container">
                    <div className="row">
                        <div className="col-md-3 col-sm-6 wow move-up">
                            <div className="fun-fact--two text-center">
                                <div className="fun-fact__count counter">120</div>
                                <h6 className="fun-fact__text">Happy clients</h6>
                            </div>
                        </div>
                        <div className="col-md-3 col-sm-6 wow move-up">
                            <div className="fun-fact--two text-center">
                                <div className="fun-fact__count counter">32</div>
                                <h6 className="fun-fact__text">Finished projects</h6>
                            </div>
                        </div>
                        <div className="col-md-3 col-sm-6 wow move-up">
                            <div className="fun-fact--two text-center">
                                <div className="fun-fact__count counter">73</div>
                                <h6 className="fun-fact__text">Skilled Experts</h6>
                            </div>
                        </div>
                        <div className="col-md-3 col-sm-6 wow move-up">
                            <div className="fun-fact--two text-center">
                                <div className="fun-fact__count counter">318</div>
                                <h6 className="fun-fact__text">Media Posts</h6>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* =========== fun fact Wrapper End ========== */}
            {/* ====================  testimonial section ==================== */}
            <div className="testimonial-slider-area section-space--pt_100">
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
            {/* ============ Contact Us Area Start ================= */}
            <div className="contact-us-area infotechno-contact-us-bg section-space--pt_100">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-7">
                            <div className="image">
                                <img className="img-fluid" src="/assets/images/banners/home-cybersecurity-contact-bg-image.webp" alt="" />
                            </div>
                        </div>

                        <div className="col-lg-4 ms-auto">
                            <div className="contact-info style-two text-left">

                                <div className="contact-info-title-wrap text-center">
                                    <h3 className="heading  mb-10">4.9/5.0</h3>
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
                    </div>
                </div>
            </div>
            {/* ============ Contact Us Area End ================= */}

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
