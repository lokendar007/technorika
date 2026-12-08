'use client';

import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <div className="footer-area-wrapper bg-gray">
      <div className="footer-area section-space--ptb_80">
        <div className="container">
          <div className="row footer-widget-wrapper">
            <div className="col-lg-4 col-md-6 col-sm-6 footer-widget">
              <div className="footer-widget__logo mb-30">
                <Link href="/">
                  <img src="/assets/img/Logo.png" style={{ maxHeight: '48px', width: 'auto' }} className="img-fluid" alt="Technorika Logo" />
                </Link>
              </div>
              <ul className="footer-widget__list">
                <li>San Francisco, CA</li>
                <li><a href="mailto:contact@mitech.com" className="hover-style-link">contact@mitech.com</a></li>
                <li><a href="tel:01228899900" className="hover-style-link text-black font-weight--bold">0122 8899900</a></li>
                <li><a href="/" className="hover-style-link text-color-primary">www.technorika.com</a></li>
              </ul>
            </div>
            <div className="col-lg-2 col-md-4 col-sm-6 footer-widget">
              <h6 className="footer-widget__title mb-20">IT Services</h6>
              <ul className="footer-widget__list">
                <li><Link href="/it-services" className="hover-style-link">Managed IT</Link></li>
                <li><Link href="/it-services" className="hover-style-link">IT Support</Link></li>
                <li><Link href="/it-services" className="hover-style-link">IT Consultancy</Link></li>
                <li><Link href="/it-services" className="hover-style-link">Cloud Computing</Link></li>
                <li><Link href="/index-cybersecurity" className="hover-style-link">Cyber Security</Link></li>
              </ul>
            </div>
            <div className="col-lg-2 col-md-4 col-sm-6 footer-widget">
              <h6 className="footer-widget__title mb-20">Quick links</h6>
              <ul className="footer-widget__list">
                <li><Link href="/why-choose-us" className="hover-style-link">Pick up locations</Link></li>
                <li><Link href="/pricing-plans" className="hover-style-link">Terms of Payment</Link></li>
                <li><Link href="/why-choose-us" className="hover-style-link">Privacy Policy</Link></li>
                <li><Link href="/contact-us" className="hover-style-link">Where to Find Us</Link></li>
              </ul>
            </div>
            <div className="col-lg-2 col-md-4 col-sm-6 footer-widget">
              <h6 className="footer-widget__title mb-20">Support</h6>
              <ul className="footer-widget__list">
                <li><Link href="/faqs" className="hover-style-link">Forum Support</Link></li>
                <li><Link href="/faqs" className="hover-style-link">Help &amp; FAQ</Link></li>
                <li><Link href="/contact-us" className="hover-style-link">Contact Us</Link></li>
                <li><Link href="/pricing-plans" className="hover-style-link">Pricing and plans</Link></li>
                <li><Link href="/faqs" className="hover-style-link">Cookies Policy</Link></li>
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
              <span className="copyright-text">&copy; 2026 Technorika. <a href="#">All Rights Reserved.</a></span>
            </div>
            <div className="col-md-6 text-center text-md-end">
              <ul className="list ht-social-networks solid-rounded-icon">
                <li className="item">
                  <a href="https://twitter.com/" target="_blank" aria-label="Twitter" className="social-link hint--bounce hint--top hint--primary"><i className="fab fa-twitter link-icon"></i></a>
                </li>
                <li className="item">
                  <a href="https://facebook.com/" target="_blank" aria-label="Facebook" className="social-link hint--bounce hint--top hint--primary"><i className="fab fa-facebook-f link-icon"></i></a>
                </li>
                <li className="item">
                  <a href="https://instagram.com/" target="_blank" aria-label="Instagram" className="social-link hint--bounce hint--top hint--primary"><i className="fab fa-instagram link-icon"></i></a>
                </li>
                <li className="item">
                  <a href="https://linkedin.com/" target="_blank" aria-label="Linkedin" className="social-link hint--bounce hint--top hint--primary"><i className="fab fa-linkedin link-icon"></i></a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
