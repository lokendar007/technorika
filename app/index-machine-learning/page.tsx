'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function IndexMachineLearning() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div>
{/* ====================  header area ==================== */}
    <div className="header-area header-area--absolute">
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
                                                <i className="fas fa-search"></i>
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

            {/* ============ Machine learning Hero Start ============ */}
            <div className="machine-learning-hero machine-learning-hero-bg">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-8 col-md-7">
                            <div className="machine-learning-hero-text wow move-up">
                                <h1 className="font-weight--reguler text-white mb-15"><span className="text-color-secondary">Machine Learning</span> <br /> Consulting for Trading </h1>
                                <p>Subliminal AI is a Machine Learning Consulting firm experienced in applying AI and Machine Learning to business problems.</p>
                                <div className="hero-button mt-30">
                                    <a href="#" className="btn btn--secondary">Free Sample</a>
                                    <div className="hero-popup-video video-popup">
                                        <a href="https://www.youtube.com/watch?v=vqZuSUtczbU" className="video-link">
                                            <div className="video-content">
                                                <div className="video-play">
                                                    <span className="video-play-icon">
                                                <i className="fa fa-play"></i>
                                            </span>
                                                </div>
                                                <div className="video-text"> How we work</div>
                                            </div>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                    <div className="row">
                        <div className="col-lg-12">
                            {/*  hero brand logo  */}
                            <div className="hero-brand-wrap">
                                <div className="brand-logo">
                                    <a href="#">
                                        <div className="brand-logo__image">
                                            <img src="/assets/images/brand/mitech-client-logo-07.webp" className="img-fluid" alt="" />
                                        </div>
                                        <div className="brand-logo__image-hover">
                                            <img src="/assets/images/brand/mitech-client-logo-07-hover.webp" className="img-fluid" alt="" />
                                        </div>
                                    </a>
                                </div>
                                <div className="brand-logo">
                                    <a href="#">
                                        <div className="brand-logo__image">
                                            <img src="/assets/images/brand/mitech-client-logo-06.webp" className="img-fluid" alt="" />
                                        </div>
                                        <div className="brand-logo__image-hover">
                                            <img src="/assets/images/brand/mitech-client-logo-06-hover.webp" className="img-fluid" alt="" />
                                        </div>
                                    </a>
                                </div>
                            </div>
                            {/*  hero brand logo  */}
                        </div>
                    </div>
                </div>
            </div>
            {/* ============ Infotechno Hero End ============ */}

            {/* =========== fun fact Wrapper Start ========== */}
            <div className="fun-fact-wrapper bg-theme-three section-space--pt_40">
                <div className="container">
                    <div className="row">
                        <div className="col-md-3 col-sm-6 wow move-up">
                            <div className="fun-fact--five text-center">
                                <div className="fun-fact__count counter">1970</div>
                                <h6 className="fun-fact__text">Happy clients</h6>
                            </div>
                        </div>
                        <div className="col-md-3 col-sm-6 wow move-up">
                            <div className="fun-fact--five text-center">
                                <div className="fun-fact__count counter">491</div>
                                <h6 className="fun-fact__text">Finished projects</h6>
                            </div>
                        </div>
                        <div className="col-md-3 col-sm-6 wow move-up">
                            <div className="fun-fact--five text-center">
                                <div className="fun-fact__count counter">245</div>
                                <h6 className="fun-fact__text">Skilled Experts</h6>
                            </div>
                        </div>
                        <div className="col-md-3 col-sm-6 wow move-up">
                            <div className="fun-fact--five text-center">
                                <div className="fun-fact__count counter">1090</div>
                                <h6 className="fun-fact__text">Media Posts</h6>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* =========== fun fact Wrapper End ========== */}

            {/* =========== About Company Area Start ========== */}
            <div className="machine-learning-about-company-area machine-learning-about-bg section-space--ptb_120">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            {/*  section-title-wrap Start  */}
                            <div className="section-title-wrap text-left section-space--mb_30">
                                <h6 className="section-sub-title mb-20">ABOUT COMPANY</h6>
                                <h2 className="heading">Everyone in your <span className="text-color-primary">organization</span> <br />
                                can make an impact with <span className="text-color-primary">AI
                                </span></h2>
                            </div>
                            {/*  section-title-wrap Start  */}
                        </div>
                    </div>
                    <div className="row">

                        <div className="col-lg-6">
                            <div className="image-inner-video-section">
                                <div className="main-video-box video-popup">
                                    <a href="https://www.youtube.com/watch?v=9No-FiEInLA" className="video-link  mt-30">
                                        <div className="single-popup-wrap">
                                            <img className="img-fluid border-radus-5" src="/assets/images/banners/n-popup.webp" alt="" />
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
                                <div className="machine-learning-mark-text mt-30">
                                    Retailer Marks &amp; Spencer created better customer experience with Contact Center AI from Mitech Cloud.
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-5 ms-auto mt-30">
                            <div className="machine-learning-about-content">
                                <div className="section-title mb-20">
                                    <h4>Innovate within your existing workflow</h4>
                                    <p className="dec-text mt-20">Mitech Cloud AI helps solve your most important business problems
                                        end-to-end with prepackaged solutions. Realize the value of your AI
                                        investment sooner, put AI in the hands of those closest to your business,
                                        and reduce friction to adoption across your organization.</p>
                                    <div className="button-box mt-30">
                                        <a href="#" className="ht-btn ht-btn-md">Talk to a consultant</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* =========== About Company Area End ========== */}

            {/* =========== Machine Learning Service Area Start ========== */}
            <div className="machine-learning-service-area machine-learning-service-bg section-space--ptb_100">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            {/*  section-title-wrap Start  */}
                            <div className="section-title-wrap text-center section-space--mb_30">
                                <h6 className="section-sub-title mb-20">WHY CHOOSE MITECH</h6>
                                <h3 className="heading">Managed IT services customized<br /> for <span className="text-color-primary">your industry</span></h3>
                            </div>
                            {/*  section-title-wrap Start  */}
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="feature-images__five">
                                <div className="row">

                                    <div className="col-lg-4 col-md-6 wow move-up">
                                        {/*  ht-box-icon Start  */}
                                        <div className="ht-box-images style-05">
                                            <div className="image-box-wrap">
                                                <div className="box-image">
                                                    <div className="default-image">
                                                        <img className="img-fulid" src="/assets/images/icons/n-icon-1.webp" alt="" />
                                                    </div>
                                                    <div className="hover-images">
                                                        <img className="img-fulid" src="/assets/images/icons/n-icon-1-white.webp" alt="" />
                                                    </div>
                                                </div>
                                                <div className="content">
                                                    <h5 className="heading">Advanced AI</h5>
                                                    <div className="text">Turn our AI research into your organization’s value with tools like Cloud AutoML, Cloud Natural Language…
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
                                                        <img className="img-fulid" src="/assets/images/icons/n-icon-2.webp" alt="" />
                                                    </div>
                                                    <div className="hover-images">
                                                        <img className="img-fulid" src="/assets/images/icons/n-icon-2-white.webp" alt="" />
                                                    </div>
                                                </div>
                                                <div className="content">
                                                    <h5 className="heading">Experts in deployed AI</h5>
                                                    <div className="text">Our industry-specific AI solutions meet scalable vertical needs; cross-industry solutions like Contact Center AI…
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
                                                        <img className="img-fulid" src="/assets/images/icons/n-icon-3.webp" alt="" />
                                                    </div>
                                                    <div className="hover-images">
                                                        <img className="img-fulid" src="/assets/images/icons/n-icon-3-white.webp" alt="" />
                                                    </div>
                                                </div>
                                                <div className="content">
                                                    <h5 className="heading">Responsible AI</h5>
                                                    <div className="text">From Explainable AI to our Inclusive ML Guide, our AI principles and responsible AI practices provide a foundation for…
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

                        </div>
                    </div>
                </div>
            </div>
            {/* =========== Machine Learning Service Area End ========== */}

            {/* ====================  Conact us Section Start ==================== */}
            <div className="contact-us-section-wrappaer machine-learning-contact-us-bg section-space--ptb_120">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-5 col-md-6">
                            <div className="conact-us-wrap-three">
                                <h6 className="mb-3 section-sub-title">OUR SOLUTION</h6>
                                <h3 className="heading text-white">Add AI to your existing contact center technology.</h3>
                            </div>
                            <div className="contact-info-two mt-40 text-left">
                                <div className="contact-us-button mt-20">
                                    <a href="#" className="btn btn--secondary">Contact us</a>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
            {/* ====================  Conact us Section End  ==================== */}

            {/*  ============ Team Member Wrapper Start ===============  */}
            <div className="team-member-wrapper section-space--pt_100 section-space--pb_40">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-4">
                            <div className="section-title section-space--mb_60">
                                <h3 className="heading">Our <span className="text-color-primary">experience </span> experts</h3>
                                <p className="text mt-30">Mitech specializes in technological and IT-related services such as product engineering, warranty management, building cloud, infrastructure, network, etc. </p>

                                <div className="sider-title-button-box mt-30">
                                    <a href="#" className="ht-btn ht-btn-md">Join us now</a>
                                    <a href="#" className="btn-text font-weight--bold small-mt__20">View all team <i className="ml-1 button-icon fas fa-arrow-right"></i></a>
                                </div>

                            </div>
                        </div>
                        <div className="col-lg-8 ht-team-member-style-one">
                            <div className="row">
                                <div className="col-lg-6 col-md-6 wow move-up">
                                    <div className="grid-item">
                                        <div className="ht-team-member">
                                            <div className="team-image">
                                                <img className="img-fluid" src="/assets/images/team/team-member-01-370x250.webp" alt="" />
                                                <div className="social-networks">
                                                    <div className="inner">
                                                        <a target="_blank" href="#" className=" hint--bounce  hint--top hint--theme-two" aria-label="Facebook"><i className="fab fa-facebook"></i>
                                                        </a>
                                                        <a target="_blank" href="#" className=" hint--bounce hint--top hint--theme-two" aria-label="Twitter"><i className="fab fa-twitter"></i>
                                                        </a>
                                                        <a target="_blank" href="#" className=" hint--bounce hint--top hint--theme-two" aria-label="Instagram"><i className="fab fa-instagram"></i>
                                                        </a>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="team-info ">
                                                <h5 className="name">Dollie Horton </h5>
                                                <div className="position">Marketing</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-6 col-md-6 wow move-up">
                                    <div className="grid-item">
                                        <div className="ht-team-member">
                                            <div className="team-image">
                                                <img className="img-fluid" src="/assets/images/team/team-member-07-370x250.webp" alt="" />
                                                <div className="social-networks">
                                                    <div className="inner">
                                                        <a target="_blank" href="#" className=" hint--bounce  hint--top hint--theme-two" aria-label="Facebook"><i className="fab fa-facebook"></i>
                                                        </a>
                                                        <a target="_blank" href="#" className=" hint--bounce hint--top hint--theme-two" aria-label="Twitter"><i className="fab fa-twitter"></i>
                                                        </a>
                                                        <a target="_blank" href="#" className=" hint--bounce hint--top hint--theme-two" aria-label="Instagram"><i className="fab fa-instagram"></i>
                                                        </a>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="team-info ">
                                                <h5 className="name">Stephen Mearsley </h5>
                                                <div className="position">President & CEO</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-6 col-md-6 wow move-up">
                                    <div className="grid-item">
                                        <div className="ht-team-member">
                                            <div className="team-image">
                                                <img className="img-fluid" src="/assets/images/team/team-member-04-370x250.webp" alt="" />
                                                <div className="social-networks">
                                                    <div className="inner">
                                                        <a target="_blank" href="#" className=" hint--bounce  hint--top hint--theme-two" aria-label="Facebook"><i className="fab fa-facebook"></i>
                                                        </a>
                                                        <a target="_blank" href="#" className=" hint--bounce hint--top hint--theme-two" aria-label="Twitter"><i className="fab fa-twitter"></i>
                                                        </a>
                                                        <a target="_blank" href="#" className=" hint--bounce hint--top hint--theme-two" aria-label="Instagram"><i className="fab fa-instagram"></i>
                                                        </a>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="team-info ">
                                                <h5 className="name">Maggie Strickland </h5>
                                                <div className="position">Financial Services</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-6 col-md-6 wow move-up">
                                    <div className="grid-item">
                                        <div className="ht-team-member">
                                            <div className="team-image">
                                                <img className="img-fluid" src="/assets/images/team/team-member-02-370x250.webp" alt="" />
                                                <div className="social-networks">
                                                    <div className="inner">
                                                        <a target="_blank" href="#" className=" hint--bounce  hint--top hint--theme-two" aria-label="Facebook"><i className="fab fa-facebook"></i>
                                                        </a>
                                                        <a target="_blank" href="#" className=" hint--bounce hint--top hint--theme-two" aria-label="Twitter"><i className="fab fa-twitter"></i>
                                                        </a>
                                                        <a target="_blank" href="#" className=" hint--bounce hint--top hint--theme-two" aria-label="Instagram"><i className="fab fa-instagram"></i>
                                                        </a>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="team-info ">
                                                <h5 className="name">Monica Blews</h5>
                                                <div className="position">Project manager</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/*  ============ Team Member Wrapper End ===============  */}

            {/* ===========  Projects wrapper Start ============= */}
            <div className="projects-wrapper machine-learning-project-bg section-space--ptb_100">
                <div className="container">

                    <div className="row">
                        <div className="col-lg-12">
                            {/*  section-title-wrap Start  */}
                            <div className="section-title-wrap text-center section-space--mb_40">
                                <h6 className="section-sub-title mb-20">Case studies</h6>
                                <h3 className="heading">Our projects make us proud</h3>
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
                                                    <h6 className="heading">Aeroland-Smart Vision</h6>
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

                            <div className="section-under-heading text-center section-space--mt_40">Stop wasting time and money on technology <a href="#">Let’s get started</a></div>

                        </div>
                    </div>
                </div>
            </div>
            {/* ===========  Projects wrapper End ============= */}

            {/* =========== Testimonials Area Start ============= */}
            <div className="testimonials-area infotechno-contact-us-bg">
                <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <div className="projects-wrap swiper-container testimonial-slider-machine">
                                <div className="swiper-wrapper">
                                    <div className="swiper-slide">
                                        <div className="row align-items-center">
                                            <div className="col-lg-6">
                                                <div className="testimonials-contails-machine  tablet-mt__60 small-mt__60">
                                                    <h6>TESTIMONIALS</h6>
                                                    <p>Working with @Mitech is like having a family member who can fix everything.</p>
                                                    <div className="testimonial-info">
                                                        <div className="testimonial-name">MAGGIE STRICKLAND</div>
                                                        <div className="testimonial-by-line">Web design</div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-lg-6">
                                                <div className="testimonials-image text-center mt-20">
                                                    <img src="/assets/images/testimonial/home-cybersecurity-contact-bg-image.webp" className="img-fluid" alt="" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="swiper-slide">
                                        <div className="row align-items-center">
                                            <div className="col-lg-6">
                                                <div className="testimonials-contails-machine tablet-mt__60 small-mt__60">
                                                    <h6>TESTIMONIALS</h6>
                                                    <p>Working with @Mitech is like having a family member who can fix everything.</p>
                                                    <div className="testimonial-info">
                                                        <div className="testimonial-name">MAGGIE STRICKLAND</div>
                                                        <div className="testimonial-by-line">Web design</div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-lg-6">
                                                <div className="testimonials-image text-center mt-20">
                                                    <img src="/assets/images/testimonial/home-infotechno-main-slider-slide-01-image-02-587x572.webp" className="img-fluid" alt="" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="swiper-pagination swiper-pagination-machine mt_20"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* =========== Testimonials Area End ============= */}

            {/* ============ Contact Us Area Start ================= */}
            <div className="contact-us-area service-contact-bg section-space--ptb_100">
                <div className="container">
                    <div className="row align-items-center">

                        <div className="col-lg-4">
                            <div className="contact-info sytle-one service-contact text-left">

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

                        <div className="col-lg-7 ms-auto">
                            <div className="contact-form-service-wrap">
                                <div className="contact-title text-center section-space--mb_40">
                                    <h3 className="mb-10">Need a hand?</h3>
                                    <p className="text">Reach out to the world’s most reliable IT services.</p>
                                </div>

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
                                            <button className="ht-btn ht-btn-md" type="submit">Send message</button>
                                            <p className="form-messege-2"></p>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
            {/* ============ Contact Us Area End ================= */}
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
        <div className="footer-area-wrapper reveal-footer bg-black">
            <div className="footer-area section-space--ptb_80">
                <div className="container">
                    <div className="row footer-widget-wrapper">
                        <div className="col-lg-4 col-md-6 col-sm-6 footer-widget">
                            <div className="footer-widget__logo mb-30">
                                <img src="/assets/images/logo/primary-white-logo-160x47.webp" width="160" height="48" className="img-fluid" alt="" />
                            </div>
                            <ul className="footer-widget__list">
                                <li className="text-white">58 Howard Street #2 San Francisco, CA 941</li>
                                <li><a href="mailto:contact@aeroland.com" className="hover-style-link text-white">contact@aeroland.com</a></li>
                                <li><a href="tel:123344556" className="hover-style-link text-white font-weight--bold">(+68)1221 09876</a></li>
                                <li><a href="https://hasthemes.com/" className="hover-style-link text-white">www.mitech.xperts.com</a></li>
                            </ul>
                        </div>
                        <div className="col-lg-2 col-md-4 col-sm-6 footer-widget">
                            <h6 className="footer-widget__title text-white mb-20">IT Services</h6>
                            <ul className="footer-widget__list">
                                <li><a href="#" className="hover-style-link text-white">Managed IT</a></li>
                                <li><a href="#" className="hover-style-link text-white">IT Support</a></li>
                                <li><a href="#" className="hover-style-link text-white">IT Consultancy</a></li>
                                <li><a href="#" className="hover-style-link text-white">Cloud Computing</a></li>
                                <li><a href="#" className="hover-style-link text-white">Cyber Security</a></li>
                            </ul>
                        </div>
                        <div className="col-lg-2 col-md-4 col-sm-6 footer-widget">
                            <h6 className="footer-widget__title text-white mb-20">Quick links</h6>
                            <ul className="footer-widget__list">
                                <li><a href="#" className="hover-style-link text-white">Pick up locations</a></li>
                                <li><a href="#" className="hover-style-link text-white">Terms of Payment</a></li>
                                <li><a href="#" className="hover-style-link text-white">Privacy Policy</a></li>
                                <li><a href="#" className="hover-style-link text-white">Where to Find Us</a></li>
                            </ul>
                        </div>
                        <div className="col-lg-2 col-md-4 col-sm-6 footer-widget">
                            <h6 className="footer-widget__title text-white mb-20">Support</h6>
                            <ul className="footer-widget__list">
                                <li><a href="#" className="hover-style-link text-white">Forum Support</a></li>
                                <li><a href="#" className="hover-style-link text-white">Help & FAQ</a></li>
                                <li><a href="#" className="hover-style-link text-white">Contact Us</a></li>
                                <li><a href="#" className="hover-style-link text-white">Pricing and plans</a></li>
                                <li><a href="#" className="hover-style-link text-white">Cookies Policy</a></li>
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
                            <span className="copyright-text text-white">&copy; 2023 Mitech. <a href="https://hasthemes.com/">All Rights Reserved.</a></span>
                        </div>
                        <div className="col-md-6 text-center text-md-end">
                            <ul className="list ht-social-networks solid-rounded-icon">

                                <li className="item">
                                    <a href="https://twitter.com/" target="_blank" aria-label="Twitter" className="social-link hint--bounce hint--top hint--primary">
                                        <i className="fab fa-twitter text-white link-icon"></i>
                                    </a>
                                </li>
                                <li className="item">
                                    <a href="https://facebook.com/" target="_blank" aria-label="Facebook" className="social-link hint--bounce hint--top hint--primary">
                                        <i className="fab fa-facebook-f text-white link-icon"></i>
                                    </a>
                                </li>
                                <li className="item">
                                    <a href="https://instagram.com/" target="_blank" aria-label="Instagram" className="social-link hint--bounce hint--top hint--primary">
                                        <i className="fab fa-instagram text-white link-icon"></i>
                                    </a>
                                </li>
                                <li className="item">
                                    <a href="https://linkedin.com/" target="_blank" aria-label="Linkedin" className="social-link hint--bounce hint--top hint--primary">
                                        <i className="fab fa-linkedin text-white link-icon"></i>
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
