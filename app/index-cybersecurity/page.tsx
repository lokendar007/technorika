'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function IndexCybersecurity() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div>
{/* ====================  header area ==================== */}
    <div className="header-area bg-white header-sticky only-mobile-sticky">
        <div className="container">
            <div className="row">
                <div className="col-lg-12">
                    <div className="header position-relative">
                        {/*  brand logo  */}
                        <div className="header__logo">
                            <Link href="/">
                                <img src="/assets/images/logo/logo-dark.webp" aria-label="Mitech Logo" width="160" height="48" className="img-fluid" alt="" />
                            </Link>
                        </div>

                        <div className="header-right flexible-image-slider-wrap">

                            <div className="header-right-inner" id="hidden-icon-wrapper">
                                {/*  Header Search Form  */}
                                <div className="header-search-form d-md-none d-block">
                                    <form action="#" className="search-form-top">
                                        <input className="search-field" type="text" placeholder="Search…" />
                                        <button className="search-submit">
                                            <i className="search-btn-icon fa fa-search"></i>
                                        </button>
                                    </form>
                                </div>

                                {/*  Header Top Info  */}
                                <div className="swiper-container header-top-info-slider-werap top-info-slider__container">
                                    <div className="swiper-wrapper header-top-info-inner">
                                        <div className="swiper-slide">
                                            <div className="info-item">
                                                <div className="info-icon">
                                                    <span className="fa fa-phone"></span>
                                                </div>
                                                <div className="info-content">
                                                    <h6 className="info-title">0122 8899900</h6>
                                                    <div className="info-sub-title">Info@example.com</div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="swiper-slide">
                                            <div className="info-item">
                                                <div className="info-icon">
                                                    <span className="fa fa-map-marker-alt"></span>
                                                </div>
                                                <div className="info-content">
                                                    <h6 className="info-title">219 Amara Fort Apt. 394</h6>
                                                    <div className="info-sub-title">New York, NY 941</div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="swiper-slide">
                                            <div className="info-item">
                                                <div className="info-icon">
                                                    <span className="fa fa-clock"></span>
                                                </div>
                                                <div className="info-content">
                                                    <h6 className="info-title">8:00AM - 6:00PM</h6>
                                                    <div className="info-sub-title">Monday to Saturday</div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="swiper-slide">
                                            <div className="info-item">
                                                <div className="info-icon">
                                                    <span className="fas fa-comment-alt"></span>
                                                </div>
                                                <div className="info-content">
                                                    <h6 className="info-title">Online 24/7</h6>
                                                    <div className="info-sub-title">+122 123 4567</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/*  Header Social Networks  */}
                                <div className="header-social-networks style-icons">
                                    <div className="inner">
                                        <a className=" social-link hint--bounce hint--bottom-left" aria-label="Twitter" href="https://twitter.com/" data-hover="Twitter" target="_blank">
                                            <i className="social-icon fab fa-twitter"></i>
                                        </a>
                                        <a className=" social-link hint--bounce hint--bottom-left" aria-label="Facebook" href="https://facebook.com/" data-hover="Facebook" target="_blank">
                                            <i className="social-icon fab fa-facebook-f"></i>
                                        </a>
                                        <a className=" social-link hint--bounce hint--bottom-left" aria-label="Instagram" href="https://instagram.com/" data-hover="Instagram" target="_blank">
                                            <i className="social-icon fab fa-instagram"></i>
                                        </a>
                                        <a className=" social-link hint--bounce hint--bottom-left" aria-label="Linkedin" href="https://linkedin.com/" data-hover="Linkedin" target="_blank">
                                            <i className="social-icon fab fa-linkedin"></i>
                                        </a>
                                    </div>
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

        <div className="header-bottom-wrap border-top d-md-block d-none header-sticky">
            <div className="container">
                <div className="row">
                    <div className="col-lg-12">
                        <div className="header-bottom-inner">
                            <div className="header-bottom-left-wrap">
                                {/*  navigation menu  */}
                                <div className="header__navigation d-none d-xl-block">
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
                            </div>

                            <div className="header-search-form">
                                <form action="#" className="search-form-top style-02">
                                    <input className="search-field" type="text" placeholder="Search…" />
                                    <button className="search-submit">
                                        <i className="search-btn-icon fa fa-search"></i>
                                    </button>
                                </form>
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
            <div className="bg-white">
                {/* ============ Cybersecurity Hero Start ============ */}
                <div className="cybersecurity-hero processing-hero-bg__color ">
                    <div className="container-fluid">
                        <div className="row align-items-center">{/* baseline */}
                            <div className="col-lg-6 col-md-7">
                                <div className="cybersecurity-hero-text wow move-up">
                                    <h6>figure plans out </h6>
                                    <h3 className="font-weight--reguler mb-30">Get insights into the <span className="text-color-primary">mechanism</span> & <span className="text-color-primary">prospects</span> of cyber security technology</h3>
                                    <div className="hero-button mt-30">
                                        <a href="#" className="ht-btn ht-btn-md">Dig deeper now </a>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6 col-md-5">
                                <div className="cybersecurity-hero-images-wrap wow move-up">
                                    <div className="cybersecurity-hero-images section-space--mt_80">
                                        <div className="inner-img-one">
                                            <img className="img-fluid worldRotate" src="/assets/images/hero/mitech-slider-cybersecurity-global-image.webp" alt="" />
                                        </div>
                                        <div className="inner-img-two">
                                            <img className="img-fluid  ml-5 " src="/assets/images/hero/slider-cybersecurity-slide-01-image-01.webp" alt="" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* ============ Cybersecurity Hero End ============ */}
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

                        <div className="cybersecurity-about-box section-space--pb_100">
                            <div className="row">
                                <div className="col-lg-4 offset-lg-1">
                                    <div className="modern-number-01">
                                        <h2 className="heading  me-5"><span className="mark-text">38</span>Years’ Experience in IT</h2>
                                        <h6 className="heading mt-30">Learn more about our Success Stories</h6>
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
                                <div className="row">

                                    <div className="col-lg-4 col-md-6 wow move-up">
                                        {/*  ht-box-icon Start  */}
                                        <a href="#" className="ht-large-box-images style-03">
                                            <div className="large-image-box">
                                                <div className="box-image">
                                                    <div className="default-image">
                                                        <img className="img-fluid" src="/assets/images/box-image/blog-01-480x298.webp" alt="" />
                                                    </div>
                                                </div>
                                                <div className="content">
                                                    <h5 className="heading">Quality Assurance System</h5>
                                                    <div className="text">At Mitech, we have a holistic and integrated approach towards core modernization to experience technological evolution.
                                                    </div>
                                                    <div className="box-images-arrow">
                                                        <span className="button-text">Discover now</span>
                                                        <i className="fas fa-arrow-right"></i>
                                                    </div>
                                                </div>
                                            </div>
                                        </a>
                                        {/*  ht-box-icon End  */}
                                    </div>
                                    <div className="col-lg-4 col-md-6 wow move-up">
                                        {/*  ht-box-icon Start  */}
                                        <a href="#" className="ht-large-box-images style-03">
                                            <div className="large-image-box">
                                                <div className="box-image">
                                                    <div className="default-image">
                                                        <img className="img-fluid" src="/assets/images/box-image/mitech-home-infotechno-box-large-image-03-480x298.webp" alt="" />
                                                    </div>
                                                </div>
                                                <div className="content">
                                                    <h5 className="heading">Highly Professional Staffs</h5>
                                                    <div className="text">Having obtained the official & formal training in IT technology and technical fields, our staffs know best.
                                                    </div>
                                                    <div className="box-images-arrow">
                                                        <span className="button-text">Discover now</span>
                                                        <i className="fas fa-arrow-right"></i>
                                                    </div>
                                                </div>
                                            </div>
                                        </a>
                                        {/*  ht-box-icon End  */}
                                    </div>
                                    <div className="col-lg-4 col-md-6 wow move-up">
                                        {/*  ht-box-icon Start  */}
                                        <a href="#" className="ht-large-box-images style-03">
                                            <div className="large-image-box">
                                                <div className="box-image">
                                                    <div className="default-image">
                                                        <img className="img-fluid" src="/assets/images/box-image/mitech-home-infotechno-box-large-image-02-480x298.webp" alt="" />
                                                    </div>
                                                </div>
                                                <div className="content">
                                                    <h5 className="heading">Info Security Management</h5>
                                                    <div className="text">At Mitech, we have a holistic and integrated approach towards core modernization to experience technological evolution.
                                                    </div>
                                                    <div className="box-images-arrow">
                                                        <span className="button-text">Discover now</span>
                                                        <i className="fas fa-arrow-right"></i>
                                                    </div>
                                                </div>
                                            </div>
                                        </a>
                                        {/*  ht-box-icon End  */}
                                    </div>


                                </div>

                                <div className="section-under-heading text-center section-space--mt_20">Challenges are just opportunities in disguise <a href="#">Take the challenge!</a></div>


                            </div>
                        </div>
                    </div>
                </div>
                {/* ===========  feature-large-images-wrapper  End ============= */}
                {/* ===========  feature-icon-wrapper  Start ============= */}
                <div className="feature-icon-wrapper bg-gray section-space--ptb_100">
                    <div className="container">

                        <div className="row">
                            <div className="col-lg-12">
                                <div className="section-title-wrap text-center section-space--mb_40">
                                    <h6 className="section-sub-title mb-20">Optimal Technology Solutions</h6>
                                    <h3 className="heading">Reach out to the world’s most <br /><span className="text-color-primary"> reliable IT services.</span></h3>
                                </div>
                            </div>
                        </div>

                        <div className="row">
                            <div className="col-12">
                                <div className="feature-list__two">
                                    <div className="row">
                                        <div className="col-lg-4 col-md-6 wow move-up">
                                            <div className="ht-box-icon style-02 single-svg-icon-box">
                                                <div className="icon-box-wrap">
                                                    <div className="icon">
                                                        <div className="svg-icon" id="svg-1" data-svg-icon="assets/images/svg/linea-basic-heart.svg"></div>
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
                                        </div>
                                        <div className="col-lg-4 col-md-6 wow move-up">
                                            <div className="ht-box-icon style-02 single-svg-icon-box">
                                                <div className="icon-box-wrap">
                                                    <div className="icon">
                                                        <div className="svg-icon" id="svg-2" data-svg-icon="assets/images/svg/linea-basic-case.svg"></div>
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
                                        </div>
                                        <div className="col-lg-4 col-md-6 wow move-up">
                                            <div className="ht-box-icon style-02 single-svg-icon-box">
                                                {/*  ht-box-icon Start  */}
                                                <div className="icon-box-wrap">
                                                    <div className="icon">
                                                        <div className="svg-icon" id="svg-3" data-svg-icon="assets/images/svg/linea-basic-alarm.svg"></div>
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
                                                {/*  ht-box-icon End  */}
                                            </div>
                                        </div>
                                        <div className="col-lg-4 col-md-6 wow move-up">
                                            <div className="ht-box-icon style-02 single-svg-icon-box">
                                                {/*  ht-box-icon Start  */}
                                                <div className="icon-box-wrap">
                                                    <div className="icon">
                                                        <div className="svg-icon" id="svg-4" data-svg-icon="assets/images/svg/linea-basic-geolocalize-05.svg"></div>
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
                                                {/*  ht-box-icon End  */}
                                            </div>
                                        </div>
                                        <div className="col-lg-4 col-md-6 wow move-up">
                                            <div className="ht-box-icon style-02 single-svg-icon-box">
                                                {/*  ht-box-icon Start  */}
                                                <div className="icon-box-wrap">
                                                    <div className="icon">
                                                        <div className="svg-icon" id="svg-5" data-svg-icon="assets/images/svg/linea-ecommerce-money.svg"></div>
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
                                                {/*  ht-box-icon End  */}
                                            </div>
                                        </div>
                                        <div className="col-lg-4 col-md-6 wow move-up">
                                            <div className="ht-box-icon style-02 single-svg-icon-box">
                                                {/*  ht-box-icon Start  */}
                                                <div className="icon-box-wrap">
                                                    <div className="icon">
                                                        <div className="svg-icon" id="svg-6" data-svg-icon="assets/images/svg/linea-basic-spread-text-bookmark.svg"></div>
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
                                                {/*  ht-box-icon End  */}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* ===========  feature-icon-wrapper  End ============= */}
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
                {/* =========== Service Projects Wrapper Start ============= */}
                <div className="service-projects-wrapper section-space--pt_100 mb-20">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-12">
                                <div className="section-title-wrap text-center section-space--mb_60">
                                    <h6 className="section-sub-title mb-20">Case studies</h6>
                                    <h3 className="heading">Proud projects that <span className="text-color-primary">make us stand out</span></h3>
                                </div>
                            </div>
                        </div>
                        <div className="swiper-container service-slider__project-active">
                            <div className="swiper-wrapper service-slider__project">
                                <div className="swiper-slide">
                                    <div className="row">
                                        <div className="slide-content col-lg-6 col-xl-5 order-2 order-lg-1">
                                            <div className="service-project-slide-info">
                                                <h4 className="heading font-weight--reguler mb-10">Aqua Technology Case Studies</h4>
                                                <p className="sub-text text-color-primary">Cyber Security</p>
                                                <div className="text">ARM Holdings is the world's leading semiconductor Intellectual Property (IP) supplier. A semiconductor is the electronic controller at the heart of many devices that we use every day.</div>
                                            </div>
                                        </div>

                                        <div className="col-lg-6 col-xl-7 order-1 order-lg-2">
                                            <div className="slide-image">
                                                <div className="image-wrap">
                                                    <div className="image">
                                                        <img className="img-fluid" src="/assets/images/features/home-services-case-study-slide-image-01.webp" alt="" />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="swiper-slide">
                                    <div className="row">
                                        <div className="slide-content col-lg-6 col-xl-5 order-2 order-lg-1">
                                            <div className="service-project-slide-info">
                                                <h4 className="heading font-weight--reguler mb-10">Aqua Technology Case Studies</h4>
                                                <p className="sub-text text-color-primary">Cyber Security</p>
                                                <div className="text">ARM Holdings is the world's leading semiconductor Intellectual Property (IP) supplier. A semiconductor is the electronic controller at the heart of many devices that we use every day.</div>
                                            </div>
                                        </div>

                                        <div className="col-lg-6 col-xl-7 order-1 order-lg-2">
                                            <div className="slide-image">
                                                <div className="image-wrap">
                                                    <div className="image">
                                                        <img className="img-fluid" src="/assets/images/features/home-services-case-study-slide-image-02.webp" alt="" />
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
                {/* =========== Service Projects Wrapper End ============= */}

                {/* ========= Pricing Table Area Start ========== */}
                <div className="pricing-table-area section-space--pb_100 bg-gradient">
                    <div className="pricing-table-title-area position-relative">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-12">
                                    <div className="section-title-wrapper text-center section-space--mb_60 wow move-up">
                                        <h6 className="section-sub-title mb-20">Pricing and plan</h6>
                                        <h3 className="section-title">1 monthly fee for <span className="text-color-primary">all IT services. </span></h3>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="pricing-table-content-area">
                        <div className="container">
                            <div className="row pricing-table-one">
                                <div className="col-12 col-md-6 col-lg-4 col-xl-4 pricing-table wow move-up">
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
                                <div className="col-12 col-md-6 col-lg-4 col-xl-4 pricing-table pricing-table--popular wow move-up">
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
                                <div className="col-12 col-md-6 col-lg-4 col-xl-4 pricing-table wow move-up">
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
                    </div>
                </div>
                {/* ========= Pricing Table Area End ========== */}
                {/* ====================  Blog Section Start ==================== */}
                <div className="blog-section-wrapper section-space--pt_100  section-space--pb_70">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-4 col-md-12 wow move-up">

                                <div className="section-title section-title tablet-mb__60 section-space--mb_30 tablet-mt__0 small-mt__0 small-mb__60 mt-30">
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
                {/* ===========  rev_redraw-wrapper  Start ============= */}
                <div className="rev_redraw-wrapper ">
                    <div className="rev_redraw-inner-box  bg-gray-2  section-space--mt_40 section-space--mb_40  rev_redraw-space">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-12">
                                    <div className="redraw-content text-center">
                                        <h3 className="font-weight--reguler">Qualified methods <span className="text-color-primary">at its best</span></h3>
                                        <p className="redwaw-dec">How IT services change people's life for the better </p>
                                        <div className="bedraw-button">
                                            <a href="#" className="ht-btn ht-btn-md">Download free proposal sample <i className="fas fa-arrow-right ml-2"></i></a>
                                        </div>
                                    </div>

                                    <div className="redraw-images">
                                        <img className="img-fluid redrow-1 animate wow fadeInLeft" data-wow-delay="0.1s" src="/assets/images/other/mitech-slider-client-logos-logo-02.webp" alt="" />

                                        <img className="img-fluid redrow-2 animate wow fadeInLeft" data-wow-delay="0.2s" src="/assets/images/other/mitech-slider-client-logos-logo-03.webp" alt="" />

                                        <img className="img-fluid redrow-3 animate wow fadeInLeft" data-wow-delay="0.3s" src="/assets/images/other/mitech-slider-client-logos-logo-04.webp" alt="" />

                                        <img className="img-fluid redrow-4 animate wow fadeInLeft" data-wow-delay="0.4s" src="/assets/images/other/mitech-slider-client-logos-logo-05.webp" alt="" />

                                        <img className="img-fluid redrow-5  animate wow fadeInLeft" data-wow-delay="0.1s" src="/assets/images/other/mitech-slider-client-logos-logo-01.webp" alt="" />

                                        <img className="img-fluid redrow-6 animate wow fadeInLeft" data-wow-delay="0.3s" src="/assets/images/other/mitech-slider-client-logos-logo-06.webp" alt="" />

                                        <img className="img-fluid redrow-7 animate wow fadeInLeft" data-wow-delay="0.4s" src="/assets/images/other/mitech-slider-client-logos-logo-07.webp" alt="" />
                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* ===========  rev_redraw-wrapper  End ============= */}


                {/* ====================  Conact us Section Start ==================== */}
                <div className="contact-us-section-wrappaer section-space--ptb_100">
                    <div className="container">
                        <div className="row align-items-center">
                            <div className="col-lg-6 col-lg-6">
                                <div className="conact-us-wrap-one">
                                    <h3 className="heading">Obtaining further information by <span className="text-color-primary">make a contact</span> with our experienced IT staffs. </h3>

                                    <div className="sub-heading">We’re available for 8 hours a day!<br />Contact to require a detailed analysis and assessment of your plan.</div>

                                </div>
                            </div>

                            <div className="col-lg-6 col-lg-6">
                                <div className="contact-form-wrap">
                                    {/*  <form className="contact-form" id="contact-form-2" action="https://whizthemes.com/mail-php/jowel/mitech/php/services-mail.php" method="post">  */}
                                    <form className="contact-form" id="contact-form-2" action="https://htmldemo.net/mitech/assets/php/services-mail.php" method="post">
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
                                        <select id="Visiting" name="Visiting">
                                            <option disabled defaultValue="">Select Department to email</option>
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
                                                <p className="form-messege-2"></p>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* ====================  Conact us Section End  ==================== */}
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
