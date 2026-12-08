'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function IndexSoftwareInnovation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div>
{/* ====================  header area ==================== */}
    <div className="header-area">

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

        <div className="header-bottom-wrap">
            <div className="container">
                <div className="row">
                    <div className="col-lg-12">
                        <div className="header position-relative">
                            {/*  brand logo  */}
                            <div className="header__logo top-logo">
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
                                        <div className="swiper-wrapper header-top-info-inner default-color">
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
                                            <a className=" social-link hint--black hint--bottom-left" aria-label="Twitter" href="https://twitter.com/" data-hover="Twitter" target="_blank">
                                                <i className="social-icon fab fa-twitter"></i>
                                            </a>
                                            <a className=" social-link hint--black hint--bottom-left" aria-label="Facebook" href="https://facebook.com/" data-hover="Facebook" target="_blank">
                                                <i className="social-icon fab fa-facebook-f"></i>
                                            </a>
                                            <a className=" social-link hint--black hint--bottom-left" aria-label="Instagram" href="https://instagram.com/" data-hover="Instagram" target="_blank">
                                                <i className="social-icon fab fa-instagram"></i>
                                            </a>
                                            <a className=" social-link hint--black hint--bottom-left" aria-label="Linkedin" href="https://linkedin.com/" data-hover="Linkedin" target="_blank">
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

            <div className="header-bottom-wrap bg-theme-default d-md-block d-none header-sticky">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="header-bottom-inner position-relative">
                                <div className="header-bottom-left-wrap">
                                    {/*  navigation menu  */}
                                    <div className="header__navigation d-none d-xl-block">
                                        <nav className="navigation-menu navigation-menu--text_white">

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

                                <div className="header-search-form ">
                                    <form action="#" className="search-form-top style-03 ">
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

    </div>


    <div id="main-wrapper">
        <div className="site-wrapper-reveal">

            {/* ============ Software Innovation Hero Start ============ */}
            <div className="software-innovation-hero-wrapper section-space--pt_80">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6 col-md-6">
                            <div className="software-innovation-hero-wrap wow move-up">
                                <div className="software-innovation-hero-text">
                                    <p className="sub-heading">Find your solution</p>
                                    <h3>Best choice for your</h3>
                                    <h1 className="font-weight--reguler mb-30">Startup. </h1>
                                    <h6 className="info-heading">The full set of services around development and maintenance <br /> of complex business-critical applications.</h6>
                                    <div className="hero-button  mt-30">
                                        <a href="#" className="ht-btn ht-btn-md">Learn more</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-6">
                            <div className="software-innovation-hero-image animation_images three mt-30">
                                <img src="/assets/images/hero/soft-01.webp" className="img-fluid" alt="" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* ============ Software Innovation Hero End ============ */}

            {/* ===========  Projects wrapper Start ============= */}
            <div className="projects-wrapper section-space--ptb_100">
                <div className="container">

                    <div className="row">
                        <div className="col-12">
                            <div className="projects-wrap">

                                <div className="row">

                                    <div className="col-lg-4 col-md-6">
                                        {/*  Projects Wrap Start  */}
                                        <a href="#" className="projects-wrap style-04 wow move-up">
                                            <div className="projects-image-box">
                                                <div className="projects-image">
                                                    <div className="image">
                                                        <img className="img-fluid" src="/assets/images/icons/soft-s1-01-120x120.webp" alt="" />
                                                    </div>
                                                </div>
                                                <div className="content text-center">
                                                    <h5 className="heading">Business & Finance</h5>
                                                    <div className="text">Lorem dolor sit amet, consectetur elit. Suspeo sitea. spe ndisse suscipit sagittis leo sitea rem ipsum dolor sit
                                                    </div>
                                                    <div className="box-projects-arrow">
                                                        <span className="button-text">Discover now</span>
                                                        <i className="fas fa-arrow-right ml-1"></i>
                                                    </div>
                                                </div>
                                            </div>
                                        </a>
                                        {/*  Projects Wrap End  */}
                                    </div>

                                    <div className="col-lg-4 col-md-6">
                                        {/*  Projects Wrap Start  */}
                                        <a href="#" className="projects-wrap style-04 wow move-up">
                                            <div className="projects-image-box">
                                                <div className="projects-image">
                                                    <div className="image">
                                                        <img className="img-fluid" src="/assets/images/icons/soft-s1-02-120x120.webp" alt="" />
                                                    </div>
                                                </div>
                                                <div className="content text-center">
                                                    <h5 className="heading">Gaming & Enterteinment</h5>
                                                    <div className="text">Lorem dolor sit amet, consectetur elit. Suspeo sitea. spe ndisse suscipit sagittis leo sitea rem ipsum dolor sit
                                                    </div>
                                                    <div className="box-projects-arrow">
                                                        <span className="button-text">Discover now</span>
                                                        <i className="fas fa-arrow-right ml-1"></i>
                                                    </div>
                                                </div>
                                            </div>
                                        </a>
                                        {/*  Projects Wrap End  */}
                                    </div>

                                    <div className="col-lg-4 col-md-6">
                                        {/*  Projects Wrap Start  */}
                                        <a href="#" className="projects-wrap style-04 wow move-up">
                                            <div className="projects-image-box">
                                                <div className="projects-image">
                                                    <div className="image">
                                                        <img className="img-fluid" src="/assets/images/icons/soft-s1-03-120x120.webp" alt="" />
                                                    </div>
                                                </div>
                                                <div className="content text-center">
                                                    <h5 className="heading">Information Technology</h5>
                                                    <div className="text">Lorem dolor sit amet, consectetur elit. Suspeo sitea. spe ndisse suscipit sagittis leo sitea rem ipsum dolor sit
                                                    </div>
                                                    <div className="box-projects-arrow">
                                                        <span className="button-text">Discover now</span>
                                                        <i className="fas fa-arrow-right ml-1"></i>
                                                    </div>
                                                </div>
                                            </div>
                                        </a>
                                        {/*  Projects Wrap End  */}
                                    </div>


                                </div>

                            </div>

                            <div className="section-under-heading text-center section-space--mt_40">Stop wasting time and money on technology. <a href="#">Let’s get started</a></div>

                        </div>
                    </div>
                </div>
            </div>
            {/* ===========  Projects wrapper End ============= */}



            {/* =========== About Company Area Start ========== */}
            <div className="software-innovation-about-company-area software-innovation-about-bg section-space--ptb_120">
                <div className="container">

                    <div className="row">

                        <div className="col-lg-6">
                            <div className="image-inner-video-section">
                                <img className="img-fluid border-radus-5" src="/assets/images/banners/soft-s2-01.webp" alt="" />
                            </div>
                        </div>
                        <div className="col-lg-6 ms-auto mt-30">
                            <div className="machine-learning-about-content">
                                <div className="section-title mb-20">
                                    {/*  section-title-wrap Start  */}
                                    <div className="section-title-wrap text-left section-space--mb_30">
                                        <h6 className="section-sub-title mb-20">INDUSTRIES WE SERVE</h6>
                                        <h3 className="heading">For your very specific industry, we <span className="text-color-primary">have highly-tailored IT solutions.
                                        </span></h3>
                                    </div>
                                    {/*  section-title-wrap Start  */}

                                    <p className="dec-text mt-20">Engitech is the partner of choice for many of the world’s leading enterprises, SMEs and technology challengers. We help businesses elevate their value through custom software development, product design, QA and consultancy services.</p>
                                    <div className="button-box mt-5">
                                        <div className="hero-button">
                                            <div className="video-popup software-innovation-video-box">
                                                <a href="https://www.youtube.com/watch?v=9No-FiEInLA" className="single-popup-wrap video-link">
                                                    <div className="video-content">
                                                        <div className="ht-popup-video video-button">
                                                            <div className="video-button__two">
                                                                <div className="video-play">
                                                                    <span className="video-play-icon"></span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="video-text">
                                                            How we work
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
            </div>
            {/* =========== About Company Area End ========== */}


            {/* ===========  feature-icon-wrapper  Start ============= */}
            <div className="feature-icon-wrapper section-space--ptb_100">
                <div className="container">

                    <div className="row align-items-center">
                        <div className="col-lg-8 col-md-8">
                            <div className="section-title-wrap text-left section-space--mb_40">
                                <h6 className="section-sub-title mb-20">INDUSTRIES WE SERVE </h6>
                                <h3 className="heading">For your very specific industry, <br />
                                we have <span className="text-color-primary"> highly-tailored IT solutions.</span></h3>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-4">
                            <div className="button--box text-left text-md-end">
                                <a href="#" className="ht-btn ht-btn-md">Talk to a consultant</a>
                            </div>
                        </div>

                    </div>

                    <div className="row">
                        <div className="col-12">
                            <div className="feature-list__two">
                                <div className="row">
                                    <div className="col-lg-3 col-md-6 col-sm-6 col-12 wow move-up">
                                        {/*  ht-box-icon Start  */}
                                        <div className="ht-box-images style-10">
                                            <div className="image-box-wrap">
                                                <div className="box-image">
                                                    <img className="img-fulid" src="/assets/images/icons/soft-s3-01.webp" alt="" />
                                                </div>
                                                <div className="content">
                                                    <h5 className="heading">Offshore Software Development</h5>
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
                                    <div className="col-lg-3 col-md-6 col-sm-6 col-12 wow move-up">
                                        {/*  ht-box-icon Start  */}
                                        <div className="ht-box-images style-10">
                                            <div className="image-box-wrap">
                                                <div className="box-image">
                                                    <img className="img-fulid" src="/assets/images/icons/soft-s3-02.webp" alt="" />
                                                </div>
                                                <div className="content">
                                                    <h5 className="heading">Custom Software Development</h5>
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
                                    <div className="col-lg-3 col-md-6 col-sm-6 col-12 wow move-up">
                                        {/*  ht-box-icon Start  */}
                                        <div className="ht-box-images style-10">
                                            <div className="image-box-wrap">
                                                <div className="box-image">
                                                    <img className="img-fulid" src="/assets/images/icons/soft-s3-03.webp" alt="" />
                                                </div>
                                                <div className="content">
                                                    <h5 className="heading">Software Outsourcing Services</h5>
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
                                    <div className="col-lg-3 col-md-6 col-sm-6 col-12 wow move-up">
                                        {/*  ht-box-icon Start  */}
                                        <div className="ht-box-images style-10">
                                            <div className="image-box-wrap">
                                                <div className="box-image">
                                                    <img className="img-fulid" src="/assets/images/icons/soft-s3-04.webp" alt="" />
                                                </div>
                                                <div className="content">
                                                    <h5 className="heading">Software Product Development</h5>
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
                                    <div className="col-lg-3 col-md-6 col-sm-6 col-12 wow move-up">
                                        {/*  ht-box-icon Start  */}
                                        <div className="ht-box-images style-10">
                                            <div className="image-box-wrap">
                                                <div className="box-image">
                                                    <img className="img-fulid" src="/assets/images/icons/soft-s3-05.webp" alt="" />
                                                </div>
                                                <div className="content">
                                                    <h5 className="heading">Web Development Services</h5>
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

                                    <div className="col-lg-3 col-md-6 col-sm-6 col-12 wow move-up">
                                        {/*  ht-box-icon Start  */}
                                        <div className="ht-box-images style-10">
                                            <div className="image-box-wrap">
                                                <div className="box-image">
                                                    <img className="img-fulid" src="/assets/images/icons/soft-s3-06.webp" alt="" />
                                                </div>
                                                <div className="content">
                                                    <h5 className="heading">Cloud Migration Services</h5>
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

                                    <div className="col-lg-3 col-md-6 col-sm-6 col-12 wow move-up">
                                        {/*  ht-box-icon Start  */}
                                        <div className="ht-box-images style-10">
                                            <div className="image-box-wrap">
                                                <div className="box-image">
                                                    <img className="img-fulid" src="/assets/images/icons/soft-s3-07.webp" alt="" />
                                                </div>
                                                <div className="content">
                                                    <h5 className="heading">Mobile App Development</h5>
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

                                    <div className="col-lg-3 col-md-6 col-sm-6 col-12 wow move-up">
                                        {/*  ht-box-icon Start  */}
                                        <div className="ht-box-images style-10">
                                            <div className="image-box-wrap">
                                                <div className="box-image">
                                                    <img className="img-fulid" src="/assets/images/icons/soft-s3-08.webp" alt="" />
                                                </div>
                                                <div className="content">
                                                    <h5 className="heading">UI/UX Design Teaching</h5>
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


            {/* ===========  Projects wrapper Start ============= */}
            <div className="projects-wrapper projectinfotechno-bg section-space--ptb_100">
                <div className="container">

                    <div className="row">
                        <div className="col-lg-12">
                            {/*  section-title-wrap Start  */}
                            <div className="section-title-wrap text-center section-space--mb_40">
                                <h6 className="section-sub-title mb-20">Case studies</h6>
                                <h3 className="heading">Proud projects <span className="text-color-primary"> make us excel</span></h3>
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



            <div className="technology-service-area technology-service-bg">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6">
                            <div className="section-title section-space--pt_60">
                                <p className="text-white font-weight--bold">OUR TECHNOLOGY</p>
                                <h3 className="text-white"><span className="text-color-secondary">Mitech</span> – Top Software
                                    Development Technology</h3>
                                <p className="text-infos text-white mt-30">Our strong passion to modern tech trends and best practices drive in the development of top-notch solutions that are perfectly tailored to provide high quality and affordable software outsourcing solutions to growing startup and enterprise companies in the world.</p>

                                <div className="single-button-group">
                                    <div className="button-group-wrap mt-30">
                                        <a href="#" className="ht-btn ht-btn-md ht-btn--outline">ASP. NET Core</a>
                                        <a href="#" className="ht-btn ht-btn-md ht-btn--outline">REACT JS</a>
                                        <a href="#" className="ht-btn ht-btn-md ht-btn--outline">ANGULAR</a>
                                        <a href="#" className="ht-btn ht-btn-md ht-btn--outline">PHP</a>
                                        <a href="#" className="ht-btn ht-btn-md ht-btn--outline">JAVA</a>
                                        <a href="#" className="ht-btn ht-btn-md ht-btn--outline">PYTHON</a>
                                    </div>
                                </div>

                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="banner-image section-space--pt_60">
                                <img src="/assets/images/banners/soft-s5-img.webp" className="img-fluid" alt="Image" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>


            <div className="blog-section-wrapper section-space--pt_100  section-space--pb_70">
                <div className="container">

                    <div className="row">
                        <div className="col-lg-12 col-md-12">
                            <div className="section-title-wrap text-center section-space--mb_40">
                                <h6 className="section-sub-title mb-20">BLOG & NEWS</h6>
                                <h3 className="heading">Latest news are <span className="text-color-primary"> on top all times</span></h3>
                            </div>
                        </div>
                    </div>

                    <div className="row">

                        <div className="col-lg-4 col-md-6 wow move-up animated">
                            {/* ======= Single Blog Item Start ======== */}
                            <div className="single-blog-item blog-grid">
                                {/*  Post Feature Start  */}
                                <div className="post-feature blog-thumbnail">
                                    <Link href="/blog-post-layout-one">
                                        <img className="img-fluid" src="/assets/images/blog/blog-01-370x230.webp" alt="Blog Images" />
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

                        <div className="col-lg-4 col-md-6 wow move-up animated">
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

                        <div className="col-lg-4 col-md-6 wow move-up animated">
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
