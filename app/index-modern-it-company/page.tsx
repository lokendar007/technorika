'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function IndexModernItCompany() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div>
{/* ====================  header area ==================== */}
    <div className="header-area header-area--default">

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
            <div className="modern-it-company-top-area">

                {/* ============ Modern It Company Hero Start ============ */}
                <div className="modern-it-company-hero">

                    <div className="container">
                        <div className="row align-items-center">
                            <div className="modern-it-company-hero-image">
                                <img src="/assets/images/hero/home-reputable-success.webp" className="img-fluid" alt="" />
                            </div>
                            <div className="col-lg-10 col-md-10">
                                <div className="modern-it-company-hero-text  wow move-up section-space--pt_150">
                                    <h1 className="heading">Make your life easier with help from <mark className="text-color-primary"> Mitech</mark></h1>
                                    <h6 className="sort-dec">Team up with the best collaboration from the right expertises. </h6>


                                    <div className="book-box">
                                        <div className="image">
                                            <img src="/assets/images/icons/green-curve-arrow.webp" className="img-fluid" alt="" />
                                        </div>
                                        <h5 className="book-text font-weight--bold mb-15">Booking is open today with profitable incentives for beginners.</h5>
                                    </div>

                                    <div className="modern-it-company-form-wrap">
                                        <form id="contact-form" action="https://htmldemo.net/mitech/assets/php/hero-mail.php" method="post">
                                            {/*  <form id="contact-form" action="https://whizthemes.com/mail-php/jowel/mitech/php/hero-mail.php" method="post">  */}
                                            <div className="modern-it-company-contact-form-hero">
                                                <div className="row">
                                                    <div className="col-lg-6">
                                                        <div className="contact-inner">
                                                            <input name="con_email" type="email" placeholder="Email *" />
                                                        </div>
                                                    </div>
                                                    <div className="col-lg-6">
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
                                                    </div>
                                                    <div className="col-lg-12">
                                                        <div className="button-wrap">
                                                            <a href="#" className="ht-btn ht-btn-md ht-btn-full" type="submit">Get a free consultation</a>
                                                            <p className="form-messege"></p>
                                                        </div>
                                                    </div>
                                                </div>

                                            </div>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* ============ Modern It Company Hero End ============ */}

                {/* ====================  brand logo slider area ==================== */}
                <div className="brand-logo-slider-area section-space--ptb_80">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-12">
                                <div className="section-title section-space--mb_60">
                                    <h5 className="heading-text text-center">Step forward to become one of <span className="text-color-primary">49,494</span>
                                        successful clients of Mitech and get in the front line for the most wonderful presentation.</h5>
                                </div>
                            </div>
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

                {/*  ================  Clients Review Area Start =======================  */}
                <div className="modern-it-company-clients-review-area modern-it-company-testimonial-bg section-space--pb_120">
                    <div className="container-fluid">
                        <div className="row align-items-center">
                            <div className="col-lg-6 col-md-6">
                                <div className="image text-center">
                                    <img src="/assets/images/testimonial/home-reputable-success-about-image.webp" className="img-fluid" alt="" />
                                </div>
                            </div>
                            <div className="col-lg-6 col-md-6">
                                <div className="modern-it-company-testimonial text-left">
                                    <p className="text">You know you did right when all your effort started to pay off in an unexpected and impressive way. @Mitech brings clients and businesses together in a fair play field.</p>
                                    <div className="author">
                                        <h6>Luna Lovewoods</h6>
                                        <p>/ Web design</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/*  ================  Clients Review Area End =======================  */}

            </div>

            {/* =========== fun fact Wrapper Start ========== */}
            <div className="fun-fact-wrapper bg-gray section-space--pb_30 section-space--pt_60">
                <div className="container">
                    <div className="row">
                        <div className="col-md-4 col-sm-6">
                            <div className="fun-fact--four text-center">
                                <div className="icon">
                                    <i className="far fa-smile-beam"></i>
                                </div>
                                <div className="fun-fact-text">
                                    <div className="fun-fact__count counter">1790</div>
                                    <h6 className="fun-fact__text">Happy clients</h6>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4 col-sm-6">
                            <div className="fun-fact--four text-center">
                                <div className="icon">
                                    <i className="far fa-folder"></i>
                                </div>
                                <div className="fun-fact-text">
                                    <div className="fun-fact__count counter">920</div>
                                    <h6 className="fun-fact__text">Finished projects</h6>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4 col-sm-6">
                            <div className="fun-fact--four text-center">
                                <div className="icon">
                                    <i className="far fa-user"></i>
                                </div>
                                <div className="fun-fact-text">
                                    <div className="fun-fact__count counter">245</div>
                                    <h6 className="fun-fact__text">Experienced experts</h6>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
            {/* =========== fun fact Wrapper End ========== */}

            {/* ===========  Feature Images Wrapper Start ============= */}
            <div className="feature-images-wrapper bg-gradient section-space--ptb_100">
                <div className="container">

                    <div className="row">
                        <div className="col-lg-12">
                            {/*  section-title-wrap Start  */}
                            <div className="section-title-wrap text-center section-space--mb_60">
                                <h2 className="heading">No shortage in resources & initiatives in <br /> <span className="text-color-primary"> Technology Aid </span></h2>
                            </div>
                            {/*  section-title-wrap Start  */}
                        </div>
                    </div>

                    <div className="image-l-r-box">
                        <div className="row">
                            <div className="col image-box-area">
                                <div className="row image-box-boder-box">
                                    <div className="col-lg-4 col-md-6 image-box-boder">
                                        {/*  ht-box-icon Start  */}
                                        <div className="ht-box-images style-09">
                                            <div className="image-box-wrap">
                                                <div className="box-image">
                                                    <img src="/assets/images/icons/mitech-processing-service-image-01-100x104.webp" className="img-fluid" alt="" />
                                                </div>
                                                <div className="content">
                                                    <h6 className="heading">IT Design </h6>
                                                    <div className="text">We provide the most responsive and functional IT design for companies and businesses worldwide.
                                                    </div>
                                                    <div className="more-arrow-link">
                                                        <a href="#">
                                                            Learn more <i className="fas fa-arrow-right"></i>
                                                        </a>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        {/*  ht-box-icon End  */}
                                    </div>
                                    <div className="col-lg-4 col-md-6 image-box-boder">
                                        {/*  ht-box-icon Start  */}
                                        <div className="ht-box-images style-09">
                                            <div className="image-box-wrap">
                                                <div className="box-image">
                                                    <img src="/assets/images/icons/mitech-processing-service-image-02-100x104.webp" className="img-fluid" alt="" />
                                                </div>
                                                <div className="content">
                                                    <h6 className="heading">IT Management</h6>
                                                    <div className="text">We provide the most responsive and functional IT design for companies and businesses worldwide.
                                                    </div>
                                                    <div className="more-arrow-link">
                                                        <a href="#">
                                                            Learn more <i className="fas fa-arrow-right"></i>
                                                        </a>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        {/*  ht-box-icon End  */}
                                    </div>
                                    <div className="col-lg-4 col-md-6 image-box-boder">
                                        {/*  ht-box-icon Start  */}
                                        <div className="ht-box-images style-09">
                                            <div className="image-box-wrap">
                                                <div className="box-image">
                                                    <img src="/assets/images/icons/mitech-processing-service-image-03-100x104.webp" className="img-fluid" alt="" />
                                                </div>
                                                <div className="content">
                                                    <h6 className="heading">Data Security</h6>
                                                    <div className="text">We provide the most responsive and functional IT design for companies and businesses worldwide.
                                                    </div>
                                                    <div className="more-arrow-link">
                                                        <a href="#">
                                                            Learn more <i className="fas fa-arrow-right"></i>
                                                        </a>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        {/*  ht-box-icon End  */}
                                    </div>
                                    <div className="col-lg-4 col-md-6 image-box-boder">
                                        {/*  ht-box-icon Start  */}
                                        <div className="ht-box-images style-09">
                                            <div className="image-box-wrap">
                                                <div className="box-image">
                                                    <img src="/assets/images/icons/mitech-processing-service-image-04-100x104.webp" className="img-fluid" alt="" />
                                                </div>
                                                <div className="content">
                                                    <h6 className="heading">Infrastructure Plan</h6>
                                                    <div className="text">We provide the most responsive and functional IT design for companies and businesses worldwide.
                                                    </div>
                                                    <div className="more-arrow-link">
                                                        <a href="#">
                                                            Learn more <i className="fas fa-arrow-right"></i>
                                                        </a>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        {/*  ht-box-icon End  */}
                                    </div>
                                    <div className="col-lg-4 col-md-6 image-box-boder">
                                        {/*  ht-box-icon Start  */}
                                        <div className="ht-box-images style-09">
                                            <div className="image-box-wrap">
                                                <div className="box-image">
                                                    <img src="/assets/images/icons/mitech-processing-service-image-05-100x104.webp" className="img-fluid" alt="" />
                                                </div>
                                                <div className="content">
                                                    <h6 className="heading">Firewall Advancement</h6>
                                                    <div className="text">We provide the most responsive and functional IT design for companies and businesses worldwide.
                                                    </div>
                                                    <div className="more-arrow-link">
                                                        <a href="#">
                                                            Learn more <i className="fas fa-arrow-right"></i>
                                                        </a>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        {/*  ht-box-icon End  */}
                                    </div>
                                    <div className="col-lg-4 col-md-6 image-box-boder">
                                        {/*  ht-box-icon Start  */}
                                        <div className="ht-box-images style-09">
                                            <div className="image-box-wrap">
                                                <div className="box-image">
                                                    <img src="/assets/images/icons/mitech-processing-service-image-06-100x104.webp" className="img-fluid" alt="" />
                                                </div>
                                                <div className="content">
                                                    <h6 className="heading">Desktop Computing</h6>
                                                    <div className="text">We provide the most responsive and functional IT design for companies and businesses worldwide.
                                                    </div>
                                                    <div className="more-arrow-link">
                                                        <a href="#">
                                                            Learn more <i className="fas fa-arrow-right"></i>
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

                    <div className="talk-message-box-wrapper section-space--mt_80 small-mt__60">
                        <div className="row">
                            <div className="col-lg-12">
                                <div className="talk-message-box ">
                                    <div className="message-icon">
                                        <i className="far fa-comment-alt"></i>
                                    </div>
                                    <div className="talk-message-box-content ">
                                        <h6 className="heading">Cheers to the work that comes from trusted service providers in time.</h6>
                                        <a href="#" className="ht-btn ht-btn-sm">Let's talk</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
            {/* ===========  Feature Images Wrapper End ============= */}


            {/* ===========  Projects wrapper Start ============= */}
            <div className="projects-wrapper section-space--pb_100">
                <div className="container">

                    <div className="row">
                        <div className="col-lg-12">
                            {/*  section-title-wrap Start  */}
                            <div className="section-title-wrap text-center section-space--mb_60">
                                <h2 className="heading">We stand out for some reasons.</h2>
                            </div>
                            {/*  section-title-wrap Start  */}
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-12">
                            <div className="projects-wrap swiper-container projects-slider__three">
                                <div className="swiper-wrapper">
                                    <div className="swiper-slide">
                                        {/*  Projects Wrap Start  */}
                                        <a href="#" className="projects-wrap style-3 wow move-up">
                                            <div className="projects-image-box">
                                                <div className="projects-image">
                                                    <img className="img-fluid" src="/assets/images/projects/home-reputable-success-client-image-05-480x360.webp" alt="" />
                                                    <div className="project-logo">
                                                        <img src="/assets/images/icons/home-reputable-success-client-logo-04.webp" alt="" />
                                                    </div>
                                                </div>
                                                <div className="content">
                                                    <h5 className="heading">
                                                        Attentive and positive attitude builds great career environment
                                                    </h5>

                                                </div>
                                            </div>
                                        </a>
                                        {/*  Projects Wrap End  */}
                                    </div>
                                    <div className="swiper-slide">
                                        {/*  Projects Wrap Start  */}
                                        <a href="#" className="projects-wrap style-3 wow move-up">
                                            <div className="projects-image-box">
                                                <div className="projects-image">
                                                    <img className="img-fluid" src="/assets/images/projects/home-reputable-success-client-image-06-480x360.webp" alt="" />
                                                    <div className="project-logo">
                                                        <img src="/assets/images/icons/home-reputable-success-client-logo-06.webp" alt="" />
                                                    </div>
                                                </div>
                                                <div className="content">
                                                    <h5 className="heading">
                                                        Precise projection of risks and potentials via advanced tools
                                                    </h5>

                                                </div>
                                            </div>
                                        </a>
                                        {/*  Projects Wrap End  */}
                                    </div>
                                    <div className="swiper-slide">
                                        {/*  Projects Wrap Start  */}
                                        <a href="#" className="projects-wrap style-3 wow move-up">
                                            <div className="projects-image-box">
                                                <div className="projects-image">
                                                    <img className="img-fluid" src="/assets/images/projects/home-reputable-success-client-image-01-480x360.webp" alt="" />
                                                    <div className="project-logo">
                                                        <img src="/assets/images/icons/home-reputable-success-client-logo-01.webp" alt="" />
                                                    </div>
                                                </div>
                                                <div className="content">
                                                    <h5 className="heading">
                                                        Professional consulting with reasonable budgeting strategies.
                                                    </h5>

                                                </div>
                                            </div>
                                        </a>
                                        {/*  Projects Wrap End  */}
                                    </div>
                                    <div className="swiper-slide">
                                        {/*  Projects Wrap Start  */}
                                        <a href="#" className="projects-wrap style-3 wow move-up">
                                            <div className="projects-image-box">
                                                <div className="projects-image">
                                                    <img className="img-fluid" src="/assets/images/projects/home-reputable-success-client-image-02-480x360.webp" alt="" />
                                                    <div className="project-logo">
                                                        <img src="/assets/images/icons/home-reputable-success-client-logo-02.webp" alt="" />
                                                    </div>
                                                </div>
                                                <div className="content">
                                                    <h5 className="heading">
                                                        24/7 support center with fast response and prompt action
                                                    </h5>

                                                </div>
                                            </div>
                                        </a>
                                        {/*  Projects Wrap End  */}
                                    </div>
                                    <div className="swiper-slide">
                                        {/*  Projects Wrap Start  */}
                                        <a href="#" className="projects-wrap style-3 wow move-up">
                                            <div className="projects-image-box">
                                                <div className="projects-image">
                                                    <img className="img-fluid" src="/assets/images/projects/home-reputable-success-client-image-03-480x360.webp" alt="" />
                                                    <div className="project-logo">
                                                        <img src="/assets/images/icons/home-reputable-success-client-logo-03.webp" alt="" />
                                                    </div>
                                                </div>
                                                <div className="content">
                                                    <h5 className="heading">
                                                        Professional consulting with reasonable budgeting strategies.
                                                    </h5>

                                                </div>
                                            </div>
                                        </a>
                                        {/*  Projects Wrap End  */}
                                    </div>


                                </div>
                                <div className="swiper-pagination swiper-pagination-black swiper-pagination-project mt_20"></div>
                            </div>

                            <div className="section-under-heading text-center section-space--mt_40">Never underestimate your potentials. <a href="#">It all started here.</a></div>

                        </div>
                    </div>
                </div>
            </div>
            {/* ===========  Projects wrapper End ============= */}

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

            {/* ==================== Claim To Excel Area Start ==================== */}
            <div className="claim-to-excel-area section-space--ptb_120">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            {/*  section-title-wrap Start  */}
                            <div className="section-title-wrap text-center section-space--mb_60">
                                <h2 className="heading">How we claim to excel?</h2>
                            </div>
                            {/*  section-title-wrap Start  */}
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-lg-12">
                            <div className="claim-grid-group">
                                <div className="ht-box-icon style-04">
                                    <div className="icon-box-wrap color-one">
                                        <div className="icon">
                                            <span className="icon-basic-anticlockwise"></span>
                                        </div>
                                        <div className="content">
                                            <h6 className="sub-heading">01</h6>
                                            <h5 className="heading">Prompt help</h5>
                                            <p className="text">We give prompt help desk answer right when receiving the request from customers.</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="ht-box-icon style-04">
                                    <div className="icon-box-wrap color-two">
                                        <div className="icon">
                                            <span className="icon-basic-life-buoy"></span>
                                        </div>
                                        <div className="content">
                                            <h6 className="sub-heading">02</h6>
                                            <h5 className="heading">Sound advice</h5>
                                            <p className="text">Knowledge come with age and time. Our experts make sure it works.</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="ht-box-icon style-04">
                                    <div className="icon-box-wrap color-three">
                                        <div className="icon">
                                            <span className="icon-basic-world"></span>
                                        </div>
                                        <div className="content">
                                            <h6 className="sub-heading">03</h6>
                                            <h5 className="heading">Zero risk</h5>
                                            <p className="text">No risking factors are present and we have all kinds of measures to protect against losses.</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="ht-box-icon style-04">
                                    <div className="icon-box-wrap color-four">
                                        <div className="icon">
                                            <span className="icon-basic-case"></span>
                                        </div>
                                        <div className="content">
                                            <h6 className="sub-heading">04</h6>
                                            <h5 className="heading">Tech savvy</h5>
                                            <p className="text">Technological wise plans are made for addressing all kinds of requests and demands.</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="ht-box-icon style-04">
                                    <div className="icon-box-wrap color-five">
                                        <div className="icon">
                                            <span className="icon-basic-lock"></span>
                                        </div>
                                        <div className="content">
                                            <h6 className="sub-heading">05</h6>
                                            <h5 className="heading">Satisfied</h5>
                                            <p className="text">100% of our current and recurring customers feel satisfied with the final results.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="row row--10">
                        <div className="col-lg-8">
                            <div className="success-stories-wrap mt-40">
                                <div className="modern-number-01 me-5">
                                    <h2 className="heading"><span className="mark-text">49</span></h2>
                                    <p>YEARS IN THE FIELD</p>
                                </div>
                                <div className="content">
                                    <h4 className="heading mb-20">Read further to <br /> our Success <br /> Stories</h4>
                                    <a href="#" className="ht-btn ht-btn-md"><i className="far fa-comment-alt me-2"></i> Let's talk</a>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4">
                            <div className="modern-it-newsletters-wrap text-center mt-40">
                                <div className="section-title">
                                    <h6 className="heading mb-30">Don’t miss our monthly newsletters with the best analyses.</h6>
                                </div>
                                <form action="#">
                                    <div className="contact-inner">
                                        <input name="con_email" type="email" placeholder="Your e-mail" />
                                    </div>
                                    <div className="button-wrap mb-15">
                                        <a href="#" className="ht-btn ht-btn-md ht-btn-full">Subscribe</a>
                                    </div>
                                    <p>Join 89.898 subscribers.</p>
                                </form>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
            {/* ==================== Claim To Excel Area End ==================== */}


        </div>



        {/* ====================  footer area ==================== */}
        <div className="footer-area-wrapper black-bg">
            <div className="footer-area section-space--ptb_80">
                <div className="container">
                    <div className="row footer-widget-wrapper border-bottom">
                        <div className="col-lg-4 col-md-6 col-sm-6 footer-widget">
                            <h6 className="footer-widget__title mb-20 text-white">Company</h6>
                            <ul className="footer-widget__list">
                                <li className="text-white">58 Howard Street #2 San Francisco, CA 941</li>
                                <li><a href="mailto:contact@aeroland.com" className="hover-style-link text-white">contact@aeroland.com</a></li>
                                <li><a href="tel:123344556" className="hover-style-link text-white font-weight--bold">(+68)1221 09876</a></li>

                            </ul>
                            <ul className="list ht-social-networks large-icon mt-20">
                                <li className="item">
                                    <a href="#" aria-label="Twitter" className="ps-0 social-link hint--bounce hint--top hint--primary text-white" target="_blank"> <i className="fab fa-twitter social-link-icon"></i> </a>
                                </li>
                                <li className="item">
                                    <a href="#" target="_blank" aria-label="Instagram" className="social-link hint--bounce hint--top hint--primary text-white"> <i className="fab fa-instagram social-link-icon"></i> </a>
                                </li>
                                <li className="item">
                                    <a href="#" target="_blank" aria-label="Dribbble" className="social-link hint--bounce hint--top hint--primary text-white"> <i className="fab fa-dribbble social-link-icon"></i> </a>
                                </li>
                                <li className="item">
                                    <a href="#" target="_blank" aria-label="Pinterest" className="social-link hint--bounce hint--top hint--primary text-white"> <i className="fab fa-pinterest social-link-icon"></i> </a>
                                </li>
                            </ul>
                        </div>
                        <div className="col-lg-2 col-md-4 col-sm-6 footer-widget">
                            <h6 className="footer-widget__title mb-20 text-white">IT Services</h6>
                            <ul className="footer-widget__list">
                                <li><a href="#" className="hover-style-link text-white">Managed IT</a></li>
                                <li><a href="#" className="hover-style-link text-white">IT Support</a></li>
                                <li><a href="#" className="hover-style-link text-white">IT Consultancy</a></li>
                                <li><a href="#" className="hover-style-link text-white">Cloud Computing</a></li>
                                <li><a href="#" className="hover-style-link text-white">Cyber Security</a></li>
                            </ul>
                        </div>
                        <div className="col-lg-2 col-md-4 col-sm-6 footer-widget">
                            <h6 className="footer-widget__title mb-20 text-white">Quick links</h6>
                            <ul className="footer-widget__list">
                                <li><a href="#" className="hover-style-link text-white">Pick up locations</a></li>
                                <li><a href="#" className="hover-style-link text-white">Terms of Payment</a></li>
                                <li><a href="#" className="hover-style-link text-white">Privacy Policy</a></li>
                                <li><a href="#" className="hover-style-link text-white">Where to Find Us</a></li>
                            </ul>
                        </div>
                        <div className="col-lg-2 col-md-4 col-sm-6 footer-widget">
                            <h6 className="footer-widget__title mb-20 text-white">Support</h6>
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
            <div className="footer-copyright-area section-space--pb_30 small-mt__30">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-md-12 text-center">
                            <div className="footer-widget__logo mb-30">
                                <img src="/assets/images/logo/primary-white-logo-160x47.webp" className="img-fluid" alt="" />
                            </div>
                            <span className="copyright-text text-white">&copy; 2023 Mitech. <a href="https://hasthemes.com/">All Rights Reserved.</a></span>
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
