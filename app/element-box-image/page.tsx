'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function ElementBoxImage() {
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






















    {/*  breadcrumb-area start  */}
    <div className="breadcrumb-area">
        <div className="container">
            <div className="row">
                <div className="col-12">
                    <div className="breadcrumb_box text-center">
                        <h1 className="breadcrumb-title text-color-primary">Box Image</h1>
                        {/*  breadcrumb-list start  */}
                        <ul className="breadcrumb-list">
                            <li className="breadcrumb-item"><Link href="/">Home</Link></li>
                            <li className="breadcrumb-item"><Link href="/">Elements</Link></li>
                            <li className="breadcrumb-item active">Box Image</li>
                        </ul>
                        {/*  breadcrumb-list end  */}
                    </div>
                </div>
            </div>
        </div>
    </div>
    {/*  breadcrumb-area end  */}




    <div id="main-wrapper">
        <div className="site-wrapper-reveal">
            {/* ===========  feature-images-wrapper  Start ============= */}
            <div className="feature-images-wrapper section-space--ptb_100">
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

                                    <div className="col-lg-4 col-md-6 wow move-up">
                                        {/*  ht-box-icon Start  */}
                                        <div className="ht-box-images style-01">
                                            <div className="image-box-wrap">
                                                <div className="box-image">
                                                    <img className="img-fulid" src="/assets/images/icons/mitech-box-image-style-01-image-04-100x108.webp" alt="" />
                                                </div>
                                                <div className="content">
                                                    <h5 className="heading">Business Reform</h5>
                                                    <div className="text">We propose feasible & practical plans for successfully transform businesses based on their needs.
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
                                                    <img className="img-fulid" src="/assets/images/icons/mitech-box-image-style-01-image-05-100x108.webp" alt="" />
                                                </div>
                                                <div className="content">
                                                    <h5 className="heading">Infrastructure Plan</h5>
                                                    <div className="text">Mitech takes into account all conditions and budgets needed for building infrastructure plan.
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
                                                    <img className="img-fulid" src="/assets/images/icons/mitech-box-image-style-01-image-06-100x108.webp" alt="" />
                                                </div>
                                                <div className="content">
                                                    <h5 className="heading">Firewall Advancement</h5>
                                                    <div className="text">Enhancing the strength and security of firewalls to protect online data from malicious sources.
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

                            <div className="section-under-heading text-center section-space--mt_80">Challenges are just opportunities in disguise. <a href="#">Take the challenge!</a></div>

                        </div>
                    </div>
                </div>
            </div>
            {/* ===========  feature-images-wrapper  End ============= */}


            {/* ===========  feature-images-wrapper  Start ============= */}
            <div className="feature-images-wrapper bg-gray section-space--ptb_100">
                <div className="container">

                    <div className="row">
                        <div className="col-lg-12">
                            {/*  section-title-wrap Start  */}
                            <div className="section-title-wrap text-center section-space--mb_0">
                                <h6 className="section-sub-title mb-20">Our services</h6>
                                <h3 className="heading">For your very specific industry, <br /> we have <span className="text-color-primary"> highly-tailored IT solutions.</span></h3>
                            </div>
                            {/*  section-title-wrap Start  */}
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-12">
                            <div className="feature-images__two small-mt__10">
                                <div className="modern-grid-image-box row row--30">

                                    <div className="single-item wow move-up col-lg-4 col-md-6 section-space--mt_60  small-mt__40">
                                        {/*  ht-box-icon Start  */}
                                        <a href="#" className="ht-box-images style-02">
                                            <div className="image-box-wrap">
                                                <div className="box-image">
                                                    <img className="img-fulid" src="/assets/images/icons/mitech-processing-service-image-01-80x83.webp" alt="" />
                                                </div>
                                                <div className="content">
                                                    <h6 className="heading">Backup and recovery </h6>
                                                </div>
                                            </div>
                                        </a>
                                        {/*  ht-box-icon End  */}
                                    </div>

                                    <div className="single-item wow move-up col-lg-4 col-md-6 section-space--mt_60">
                                        {/*  ht-box-icon Start  */}
                                        <a href="#" className="ht-box-images style-02">
                                            <div className="image-box-wrap">
                                                <div className="box-image">
                                                    <img className="img-fulid" src="/assets/images/icons/mitech-processing-service-image-02-80x83.webp" alt="" />
                                                </div>
                                                <div className="content">
                                                    <h6 className="heading">Cloud Managed Services</h6>
                                                </div>
                                            </div>
                                        </a>
                                        {/*  ht-box-icon End  */}
                                    </div>

                                    <div className="single-item wow move-up col-lg-4 col-md-6 section-space--mt_60">
                                        {/*  ht-box-icon Start  */}
                                        <a href="#" className="ht-box-images style-02">
                                            <div className="image-box-wrap">
                                                <div className="box-image">
                                                    <img className="img-fulid" src="/assets/images/icons/mitech-processing-service-image-03-80x83.webp" alt="" />
                                                </div>
                                                <div className="content">
                                                    <h6 className="heading">IT Security & Compliance</h6>
                                                </div>
                                            </div>
                                        </a>
                                        {/*  ht-box-icon End  */}
                                    </div>

                                    <div className="single-item wow move-up col-lg-4 col-md-6 section-space--mt_60">
                                        {/*  ht-box-icon Start  */}
                                        <a href="#" className="ht-box-images style-02">
                                            <div className="image-box-wrap">
                                                <div className="box-image">
                                                    <img className="img-fulid" src="/assets/images/icons/mitech-processing-service-image-04-80x83.webp" alt="" />
                                                </div>
                                                <div className="content">
                                                    <h6 className="heading">Software Development</h6>
                                                </div>
                                            </div>
                                        </a>
                                        {/*  ht-box-icon End  */}
                                    </div>

                                    <div className="single-item wow move-up col-lg-4 col-md-6 section-space--mt_60">
                                        {/*  ht-box-icon Start  */}
                                        <a href="#" className="ht-box-images style-02">
                                            <div className="image-box-wrap">
                                                <div className="box-image">
                                                    <img className="img-fulid" src="/assets/images/icons/mitech-processing-service-image-05-80x83.webp" alt="" />
                                                </div>
                                                <div className="content">
                                                    <h6 className="heading">Managed IT Services</h6>
                                                </div>
                                            </div>
                                        </a>
                                        {/*  ht-box-icon End  */}
                                    </div>

                                    <div className="single-item wow move-up col-lg-4 col-md-6 section-space--mt_60">
                                        {/*  ht-box-icon Start  */}
                                        <a href="#" className="ht-box-images style-02">
                                            <div className="image-box-wrap">
                                                <div className="box-image">
                                                    <img className="img-fulid" src="/assets/images/icons/mitech-processing-service-image-06-80x83.webp" alt="" />
                                                </div>
                                                <div className="content">
                                                    <h6 className="heading">IT consultancy</h6>
                                                </div>
                                            </div>
                                        </a>
                                        {/*  ht-box-icon End  */}
                                    </div>

                                </div>
                            </div>

                            <div className="section-under-heading text-center section-space--mt_40">Challenges are just opportunities in disguise. <a href="#">Take the challenge!</a></div>

                        </div>
                    </div>
                </div>
            </div>
            {/* ===========  feature-images-wrapper  End ============= */}


            {/* ===========  feature-images-wrapper  Start ============= */}
            <div className="feature-images-wrapper">
                <div className="container-fluid ps-0 pe-0">

                    <div className="row no-gutters">
                        <div className="col-12">
                            <div className="feature-images__three modern-grid-image-4 row no-gutters">

                                <div className="col-lg-3  col-md-6">
                                    {/*  ht-box-icon Start  */}
                                    <a href="#" className="ht-box-images style-03 wow move-up">
                                        <div className="image-box-wrap">
                                            <div className="box-image">
                                                <img className="img-fulid" src="/assets/images/icons/mitech-processing-service-image-01-80x83.webp" alt="" />
                                            </div>
                                            <div className="content">
                                                <h5 className="heading">Business Reform </h5>
                                                <div className="text">We propose feasible &amp; practical plans for successfully transform businesses based on their needs.</div>
                                            </div>
                                        </div>
                                    </a>
                                    {/*  ht-box-icon End  */}
                                </div>


                                <div className="col-lg-3  col-md-6">
                                    {/*  ht-box-icon Start  */}
                                    <a href="#" className="ht-box-images style-03 wow move-up">
                                        <div className="image-box-wrap">
                                            <div className="box-image">
                                                <img className="img-fulid" src="/assets/images/icons/mitech-processing-service-image-02-80x83.webp" alt="" />
                                            </div>
                                            <div className="content">
                                                <h5 className="heading">Infrastructure Plan</h5>
                                                <div className="text">Mitech takes into account all conditions and budgets needed for building infrastructure plan.</div>
                                            </div>
                                        </div>
                                    </a>
                                    {/*  ht-box-icon End  */}
                                </div>


                                <div className="col-lg-3  col-md-6">
                                    {/*  ht-box-icon Start  */}
                                    <a href="#" className="ht-box-images style-03 wow move-up">
                                        <div className="image-box-wrap">
                                            <div className="box-image">
                                                <img className="img-fulid" src="/assets/images/icons/mitech-processing-service-image-03-80x83.webp" alt="" />
                                            </div>
                                            <div className="content">
                                                <h5 className="heading">Firewall Advancement</h5>
                                                <div className="text">Enhancing the strength and security of firewalls to protect online data from malicious sources.</div>
                                            </div>
                                        </div>
                                    </a>
                                    {/*  ht-box-icon End  */}
                                </div>

                                <div className="col-lg-3 col-md-6">
                                    {/*  ht-box-icon Start  */}
                                    <a href="#" className="ht-box-images style-03 wow move-up">
                                        <div className="image-box-wrap">
                                            <div className="box-image">
                                                <img className="img-fulid" src="/assets/images/icons/mitech-processing-service-image-04-80x83.webp" alt="" />
                                            </div>
                                            <div className="content">
                                                <h5 className="heading">Desktop Computing</h5>
                                                <div className="text">Programming is taken care of by our experienced and professional specialist in IT management.</div>
                                            </div>
                                        </div>
                                    </a>
                                    {/*  ht-box-icon End  */}
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
            {/* ===========  feature-images-wrapper  End ============= */}


            {/* ===========  feature-images-wrapper  Start ============= */}
            <div className="feature-images-wrapper bg-gray section-space--ptb_100">
                <div className="container">

                    <div className="row">
                        <div className="col-lg-12">
                            {/*  section-title-wrap Start  */}
                            <div className="section-title-wrap text-center section-space--mb_30">
                                <h3 className="heading">Affordable IT Support for <span className="text-color-primary"> Businesses</span></h3>
                            </div>
                            {/*  section-title-wrap Start  */}
                        </div>
                    </div>

                    <div className="feature-images__four">
                        <div className=" row">
                            <div className="single-item col-lg-4 col-md-6 mt-30 wow move-up">
                                {/*  ht-box-icon Start  */}
                                <a href="#" className="ht-box-images style-04">
                                    <div className="image-box-wrap">
                                        <div className="box-image">
                                            <img className="img-fulid" src="/assets/images/icons/mitech-box-image-style-05-image-01-60x60.webp" alt="" />
                                        </div>
                                        <div className="content">
                                            <h5 className="heading">IT Design</h5>
                                            <div className="text">We provide the most responsive and functional IT design for companies and businesses worldwide.</div>
                                        </div>
                                    </div>
                                </a>
                                {/*  ht-box-icon End  */}
                            </div>
                            <div className="single-item col-lg-4 col-md-6 mt-30 wow move-up">
                                {/*  ht-box-icon Start  */}
                                <a href="#" className="ht-box-images style-04">
                                    <div className="image-box-wrap">
                                        <div className="box-image">
                                            <img className="img-fulid" src="/assets/images/icons/mitech-box-image-style-05-image-02-60x60.webp" alt="" />
                                        </div>
                                        <div className="content">
                                            <h5 className="heading">IT Management </h5>
                                            <div className="text">It’s possible to simultaneously manage and transform information from one server to another.</div>
                                        </div>
                                    </div>
                                </a>
                                {/*  ht-box-icon End  */}
                            </div>
                            <div className="single-item col-lg-4 col-md-6 mt-30 wow move-up">
                                {/*  ht-box-icon Start  */}
                                <a href="#" className="ht-box-images style-04">
                                    <div className="image-box-wrap">
                                        <div className="box-image">
                                            <img className="img-fulid" src="/assets/images/icons/mitech-box-image-style-05-image-03-60x60.webp" alt="" />
                                        </div>
                                        <div className="content">
                                            <h5 className="heading">Data Security</h5>
                                            <div className="text">Back up your database, store in a safe and secure place while still maintaining its accessibility.</div>
                                        </div>
                                    </div>
                                </a>
                                {/*  ht-box-icon End  */}
                            </div>
                            <div className="single-item col-lg-4 col-md-6 mt-30 wow move-up">
                                {/*  ht-box-icon Start  */}
                                <a href="#" className="ht-box-images style-04">
                                    <div className="image-box-wrap">
                                        <div className="box-image">
                                            <img className="img-fulid" src="/assets/images/icons/mitech-box-image-style-05-image-04-60x60.webp" alt="" />
                                        </div>
                                        <div className="content">
                                            <h5 className="heading">Workforce Management</h5>
                                            <div className="text">Suspe ndisse suscipit sagittis leo sit met condime ntum esti laiolainx bulum iscipit sagittis leo sit met con ndisse suscipit sagittis leo sit met cone su</div>
                                        </div>
                                    </div>
                                </a>
                                {/*  ht-box-icon End  */}
                            </div>
                            <div className="single-item col-lg-4 col-md-6 mt-30 wow move-up">
                                {/*  ht-box-icon Start  */}
                                <a href="#" className="ht-box-images style-04">
                                    <div className="image-box-wrap">
                                        <div className="box-image">
                                            <img className="img-fulid" src="/assets/images/icons/mitech-box-image-style-05-image-05-60x60.webp" alt="" />
                                        </div>
                                        <div className="content">
                                            <h5 className="heading">Business Reform</h5>
                                            <div className="text">We provide the most responsive and functional IT design for companies and businesses worldwide.</div>
                                        </div>
                                    </div>
                                </a>
                                {/*  ht-box-icon End  */}
                            </div>
                            <div className="single-item col-lg-4 col-md-6 mt-30 wow move-up">
                                {/*  ht-box-icon Start  */}
                                <a href="#" className="ht-box-images style-04">
                                    <div className="image-box-wrap">
                                        <div className="box-image">
                                            <img className="img-fulid" src="/assets/images/icons/mitech-box-image-style-05-image-06-60x60.webp" alt="" />
                                        </div>
                                        <div className="content">
                                            <h5 className="heading">Infrastructure Plan</h5>
                                            <div className="text">Mitech takes into account all conditions and budgets needed for building infrastructure plan..</div>
                                        </div>
                                    </div>
                                </a>
                                {/*  ht-box-icon End  */}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* ===========  feature-images-wrapper  End ============= */}

            {/* ===========  feature-images-wrapper  Start ============= */}
            <div className="feature-images-wrapper section-space--ptb_100">
                <div className="container">

                    <div className="row">
                        <div className="col-lg-12">
                            {/*  section-title-wrap Start  */}
                            <div className="section-title-wrap text-center section-space--mb_20">
                                <h6 className="section-sub-title mb-20">Our services</h6>
                                <h3 className="heading">For your very specific industry, <br /> we have <span className="text-color-primary"> highly-tailored IT solutions.</span></h3>
                            </div>
                            {/*  section-title-wrap Start  */}
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-12">
                            <div className="feature-images__five">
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

                            <div className="section-under-heading text-center section-space--mt_60">Challenges are just opportunities in disguise. <a href="#">Take the challenge!</a></div>

                        </div>
                    </div>
                </div>
            </div>
            {/* ===========  feature-images-wrapper  End ============= */}


            {/* ===========  feature-images-wrapper  Start ============= */}
            <div className="feature-images-wrapper bg-gray section-space--ptb_100">
                <div className="container">

                    <div className="row">
                        <div className="col-lg-12">
                            {/*  section-title-wrap Start  */}
                            <div className="section-title-wrap text-center section-space--mb_20">
                                <h6 className="section-sub-title mb-20">Our services</h6>
                                <h3 className="heading">For your very specific industry, <br /> we have <span className="text-color-primary"> highly-tailored IT solutions.</span></h3>
                            </div>
                            {/*  section-title-wrap Start  */}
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
                                                    <h5 className="heading">How can we help your business?</h5>
                                                    <div className="text">We provide the most responsive and functional IT design for companies and businesses worldwide.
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
                                                    <h5 className="heading">What are the advantages of Mitech?</h5>
                                                    <div className="text">Mitech takes into consideration every little detail to make sure the system run smoothly and responsively.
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
                                                    <h5 className="heading">How working process is simplified?</h5>
                                                    <div className="text">We reduce redundant complex calculations and lengthy erroneous code texts with simpler ones.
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
            {/* ===========  feature-images-wrapper  End ============= */}


            {/* ===========  feature-images-wrapper  Start ============= */}
            <div className="feature-images-wrapper section-space--ptb_100">
                <div className="container">

                    <div className="row">
                        <div className="col-lg-12">
                            {/*  section-title-wrap Start  */}
                            <div className="section-title-wrap text-center section-space--mb_40">
                                <h6 className="section-sub-title mb-20">More features</h6>
                                <h3 className="heading"><span className="text-color-primary">Richness</span> of Theme Features</h3>
                            </div>
                            {/*  section-title-wrap Start  */}
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-12">
                            <div className="feature-images__serven">
                                <div className="row">
                                    <div className="col-lg-4 col-md-6 wow move-up">
                                        {/*  ht-box-icon Start  */}
                                        <div className="ht-box-images style-07">
                                            <div className="image-box-wrap">
                                                <div className="box-image">
                                                    <div className="default-image">
                                                        <img className="img-fulid" src="/assets/images/icons/mitech-landing-theme-feature-01-68x68.webp" alt="" />
                                                    </div>
                                                </div>
                                                <div className="content">
                                                    <h6 className="heading">Expert Typography </h6>
                                                    <div className="text">Your site’s typography will benefit from beautiful fonts provided by Font Awesome 5 Pro plugin.
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        {/*  ht-box-icon End  */}
                                    </div>
                                    <div className="col-lg-4 col-md-6 wow move-up">
                                        {/*  ht-box-icon Start  */}
                                        <div className="ht-box-images style-07">
                                            <div className="image-box-wrap">
                                                <div className="box-image">
                                                    <div className="default-image">
                                                        <img className="img-fulid" src="/assets/images/icons/mitech-landing-theme-feature-02-68x68.webp" alt="" />
                                                    </div>
                                                </div>
                                                <div className="content">
                                                    <h6 className="heading">Fast Loading Speed </h6>
                                                    <div className="text">Mitech gets a very high pagespeed scores on Pagespeed Insight, Pingdom Tools & GTmetrix.
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        {/*  ht-box-icon End  */}
                                    </div>
                                    <div className="col-lg-4 col-md-6 wow move-up">
                                        {/*  ht-box-icon Start  */}
                                        <div className="ht-box-images style-07">
                                            <div className="image-box-wrap">
                                                <div className="box-image">
                                                    <div className="default-image">
                                                        <img className="img-fulid" src="/assets/images/icons/mitech-landing-theme-feature-03-68x68.webp" alt="" />
                                                    </div>
                                                </div>
                                                <div className="content">
                                                    <h6 className="heading">SEO Optimization </h6>
                                                    <div className="text">All elements are fully optimized to help your site compete with other similar ones in search engine.
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        {/*  ht-box-icon End  */}
                                    </div>
                                    <div className="col-lg-4 col-md-6 wow move-up">
                                        {/*  ht-box-icon Start  */}
                                        <div className="ht-box-images style-07">
                                            <div className="image-box-wrap">
                                                <div className="box-image">
                                                    <div className="default-image">
                                                        <img className="img-fulid" src="/assets/images/icons/mitech-landing-theme-feature-04-68x68.webp" alt="" />
                                                    </div>
                                                </div>
                                                <div className="content">
                                                    <h6 className="heading">Cross-browser Adaptability </h6>
                                                    <div className="text">We run thorough tests on different browsers to ensure optimal performance on all devices.
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        {/*  ht-box-icon End  */}
                                    </div>
                                    <div className="col-lg-4 col-md-6 wow move-up">
                                        {/*  ht-box-icon Start  */}
                                        <div className="ht-box-images style-07">
                                            <div className="image-box-wrap">
                                                <div className="box-image">
                                                    <div className="default-image">
                                                        <img className="img-fulid" src="/assets/images/icons/mitech-landing-theme-feature-05-68x68.webp" alt="" />
                                                    </div>
                                                </div>
                                                <div className="content">
                                                    <h6 className="heading">Prompt Support </h6>
                                                    <div className="text">Any issues with theme configuration and site building will be solved promptly by our professionals.
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        {/*  ht-box-icon End  */}
                                    </div>
                                    <div className="col-lg-4 col-md-6 wow move-up">
                                        {/*  ht-box-icon Start  */}
                                        <div className="ht-box-images style-07">
                                            <div className="image-box-wrap">
                                                <div className="box-image">
                                                    <div className="default-image">
                                                        <img className="img-fulid" src="/assets/images/icons/mitech-landing-theme-feature-06-68x68.webp" alt="" />
                                                    </div>
                                                </div>
                                                <div className="content">
                                                    <h6 className="heading">Abundant Shortcodes </h6>
                                                    <div className="text">A wide ranging of shortcodes are added to Mitech for assisting users on page building process.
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
            {/* ===========  feature-images-wrapper  End ============= */}



            {/* ========== Call to Action Area Start ============ */}
            <div className="cta-image-area_one section-space--ptb_80 cta-bg-image_one">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-xl-8 col-lg-7">
                            <div className="cta-content md-text-center">
                                <h3 className="heading text-white">Assess your business potentials and find opportunities <span className="text-color-secondary">for bigger success</span></h3>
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
