'use client';

import React from 'react';
import Link from 'next/link';

const FOOTER_COLUMNS = [
  {
    title: 'ABOUT',
    links: [
      { label: 'Company', href: '/about-us-01' },
      { label: 'Portfolio', href: '/case-studies' },
      { label: 'Our Approach', href: '/why-choose-us' },
      { label: 'Careers', href: '/careers' },
      { label: 'Contact', href: '/contact-us' },
      { label: 'Leadership', href: '/leadership' },
      { label: 'Blog', href: '/blog-grid-classic' },
    ],
  },
  {
    title: 'SERVICES',
    links: [
      { label: 'Mobile App Dev', href: '/app-development' },
      { label: 'Web Development', href: '/web-development' },
      { label: 'Ecommerce Solution', href: '/ecommerce' },
      { label: 'Software Dev', href: '/it-services' },
      { label: 'UI/UX Design', href: '/ui-ux-design' },
      { label: 'Digital Marketing', href: '/seo' },
      { label: 'Business Solutions', href: '/business-solution' },
    ],
  },
  {
    title: 'ON DEMAND',
    links: [
      { label: 'Grocery App', href: '/ecommerce' },
      { label: 'E-learning App', href: '/industries' },
      { label: 'Event Mgmt App', href: '/app-development' },
      { label: 'Healthcare App', href: '/industries' },
      { label: 'Logistics App', href: '/industries' },
      { label: 'Fitness App', href: '/app-development' },
      { label: 'Real Estate App', href: '/industries' },
    ],
  },
  {
    title: 'GUIDES',
    links: [
      { label: 'eCommerce App', href: '/ecommerce' },
      { label: 'App Dev Process', href: '/app-development' },
      { label: 'IT for Startups', href: '/business-solution' },
      { label: 'Build Chatbot', href: '/it-services' },
      { label: 'Android Dev', href: '/app-development' },
      { label: 'Build an AI App', href: '/it-services' },
      { label: 'Pricing Plans', href: '/pricing-plans' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="tr-footer-area">
      <div className="container">
        <div className="row g-4 g-lg-5 pb-5">
          {/* Left Brand & Contact Column */}
          <div className="col-lg-4 text-start">
            <Link href="/" className="d-inline-block mb-3">
              <img
                src="/assets/img/Logo-1.png"
                alt="Technorika Logo"
                style={{ maxHeight: '44px', width: 'auto' }}
              />
            </Link>
            <p className="tr-footer-bio mb-4">
              Award-winning IT services company delivering mobile apps, web solutions &amp; AI software.
            </p>

            {/* Contact Rows */}
            <div className="d-flex flex-column gap-3 mb-4">
              <a href="mailto:info@technorika.com" className="tr-footer-contact-row">
                <span className="tr-footer-contact-icon">
                  <i className="fas fa-envelope"></i>
                </span>
                <span>info@technorika.com</span>
              </a>
              <a href="tel:01228899900" className="tr-footer-contact-row">
                <span className="tr-footer-contact-icon">
                  <i className="fas fa-phone-alt"></i>
                </span>
                <span>+91 0122 8899900</span>
              </a>
              <div className="tr-footer-contact-row">
                <span className="tr-footer-contact-icon">
                  <i className="fas fa-map-marker-alt"></i>
                </span>
                <span>Jaipur, Rajasthan, India</span>
              </div>
            </div>

            {/* Social Icons */}
            <div className="d-flex flex-wrap gap-2 mb-4">
              {[
                { icon: 'fab fa-facebook-f', label: 'Facebook' },
                { icon: 'fab fa-instagram', label: 'Instagram' },
                { icon: 'fab fa-twitter', label: 'Twitter' },
                { icon: 'fab fa-linkedin-in', label: 'LinkedIn' },
                { icon: 'fab fa-youtube', label: 'YouTube' },
                { icon: 'fab fa-pinterest-p', label: 'Pinterest' },
              ].map((soc) => (
                <a key={soc.label} href="#" aria-label={soc.label} className="tr-footer-social-btn">
                  <i className={soc.icon}></i>
                </a>
              ))}
            </div>

            {/* Ratings + DMCA */}
            <div className="d-flex flex-wrap align-items-center gap-3 mb-3">
              {/* Clutch */}
              <div className="d-flex align-items-center gap-2">
                <svg width="24" height="24" viewBox="0 0 36 36" fill="none" aria-label="Clutch">
                  <path d="M25.8 11.4A10.5 10.5 0 1 0 25.8 24.6" stroke="#172b3a" strokeWidth="5" strokeLinecap="round" />
                  <circle cx="19.5" cy="18" r="3.6" fill="#ef4423" />
                </svg>
                <div style={{ lineHeight: 1.1 }}>
                  <div style={{ color: '#f96350', fontSize: '10px', letterSpacing: '1px' }}>★★★★★</div>
                  <div style={{ fontSize: '9px', fontWeight: 700, color: '#64748b' }}>5.0 RATINGS</div>
                </div>
              </div>

              {/* Google */}
              <div className="d-flex align-items-center gap-2">
                <svg width="22" height="22" viewBox="0 0 36 36" fill="none" aria-label="Google">
                  <path d="M32.6 18.3c0-1.1-.1-2.1-.3-3.1H18v5.9h8.2c-.4 1.9-1.4 3.5-3.1 4.6v3.8h5c2.9-2.7 4.5-6.6 4.5-11.2z" fill="#4285F4" />
                  <path d="M18 33c4.1 0 7.6-1.4 10.1-3.7l-5-3.8c-1.4.9-3.1 1.5-5.1 1.5-3.9 0-7.2-2.6-8.4-6.2H4.5v3.9C7 29.7 12.1 33 18 33z" fill="#34A853" />
                  <path d="M9.6 20.8c-.3-.9-.5-1.9-.5-2.8s.2-1.9.5-2.8v-3.9H4.5C3.5 13.3 3 15.6 3 18s.5 4.7 1.5 6.7l5.1-3.9z" fill="#FBBC05" />
                  <path d="M18 9c2.2 0 4.2.8 5.8 2.3l4.3-4.3C25.6 4.6 22.1 3 18 3 12.1 3 7 6.3 4.5 11.3l5.1 3.9C10.8 11.6 14.1 9 18 9z" fill="#EA4335" />
                </svg>
                <div style={{ lineHeight: 1.1 }}>
                  <div style={{ color: '#f96350', fontSize: '10px', letterSpacing: '1px' }}>★★★★★</div>
                  <div style={{ fontSize: '9px', fontWeight: 700, color: '#64748b' }}>4.8 RATINGS</div>
                </div>
              </div>

              {/* GoodFirms */}
              <div className="d-flex align-items-center gap-2">
                <svg width="22" height="22" viewBox="0 0 36 36" fill="none" aria-label="GoodFirms">
                  <rect x="4" y="4" width="28" height="28" rx="6" fill="#3b82f6" />
                  <path d="M12 11H24V15H16V17H22V21H16V26H12V11Z" fill="#ffffff" />
                </svg>
                <div style={{ lineHeight: 1.1 }}>
                  <div style={{ color: '#f96350', fontSize: '10px', letterSpacing: '1px' }}>★★★★★</div>
                  <div style={{ fontSize: '9px', fontWeight: 700, color: '#64748b' }}>5.0 RATINGS</div>
                </div>
              </div>
            </div>

            <div className="tr-footer-dmca">
              <span className="tr-footer-dmca-left">DMCA</span>
              <span className="tr-footer-dmca-right">PROTECTED</span>
            </div>
          </div>

          {/* 4 Link Columns */}
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="col-6 col-md-3 col-lg-2 text-start">
              <h6 className="tr-footer-col-title mb-2">{col.title}</h6>
              <div className="tr-footer-col-line mb-3" />
              <ul className="list-unstyled m-0 p-0 d-flex flex-column gap-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="tr-footer-link">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Royal-Blue Gradient Bottom Band: Outlined Wordmark + Certifications + Copyright */}
      <div className="tr-footer-dark-band">
        <div className="container">
          <div className="tr-footer-brand-showcase text-center py-4">
            <div className="tr-footer-outline-wordmark mb-4" aria-hidden="true">
              Technorika
            </div>

            <div className="tr-footer-cert-heading mb-4">Our Certifications :-</div>

          <div className="row align-items-center justify-content-center g-4 pb-4">
            {/* Group 1: 2x3 Recognitions & Standards */}
            <div className="col-lg-4">
              <div className="tr-footer-cert-grid-3">
                {[
                  { src: '/assets/img/deloitte_award.webp', alt: 'Deloitte Technology Fast 50' },
                  { src: '/assets/img/GPTW.webp', alt: 'Great Place To Work' },
                  { src: '/assets/img/clutch4.webp', alt: 'Clutch Awards 2026' },
                  { src: '/assets/img/nist_footer_image.webp', alt: 'NIST' },
                  { src: '/assets/img/nist_footer_image.webp', alt: 'NIST' },
                  { src: '/assets/img/ieee_footer_image.webp', alt: 'IEEE' },
                ].map((item, idx) => (
                  <img
                    key={`${item.alt}-${idx}`}
                    src={item.src}
                    alt={item.alt}
                    style={{ maxHeight: '40px', maxWidth: '100px', width: 'auto', objectFit: 'contain' }}
                  />
                ))}
              </div>
            </div>

            {/* Group 2: 2x2 Industry Memberships */}
            <div className="col-lg-4 tr-footer-cert-bordered">
              <div className="tr-footer-cert-grid-2">
                {[
                  { src: '/assets/img/nasscom_footer_image.webp', alt: 'NASSCOM' },
                  { src: '/assets/img/ibm_footer_image.webp', alt: 'IBM' },
                  { src: '/assets/img/msme_footer_image.webp', alt: 'MSME' },
                  { src: '/assets/img/yourstory_footer_image.webp', alt: 'YourStory' },
                ].map((item) => (
                  <img
                    key={item.alt}
                    src={item.src}
                    alt={item.alt}
                    style={{ maxHeight: '34px', maxWidth: '120px', width: 'auto', objectFit: 'contain' }}
                  />
                ))}
              </div>
            </div>

            {/* Group 3: 2x3 Circular Compliance Seals */}
            <div className="col-lg-4">
              <div className="tr-footer-cert-grid-3">
                {[
                  { src: '/assets/img/iso_footer-section1_footer_image.webp', alt: 'ISO 9001:2015' },
                  { src: '/assets/img/iso_footer-section_footer_image.webp', alt: 'ISO 27001:2013' },
                  { src: '/assets/img/footer-section_footer_image.webp', alt: 'ISO 20000' },
                  { src: '/assets/img/ccpa_footer_image.webp', alt: 'CCPA Compliant' },
                  { src: '/assets/img/gdpr_footer_image.webp', alt: 'GDPR' },
                  { src: '/assets/img/dpdp_footer_image.webp', alt: 'DPDP Act 2023' },
                ].map((seal) => (
                  <img
                    key={seal.alt}
                    src={seal.src}
                    alt={seal.alt}
                    style={{ width: '56px', height: '56px', objectFit: 'contain' }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

          {/* Bottom Copyright */}
          <div className="tr-footer-bottom d-flex flex-wrap justify-content-center align-items-center gap-2">
            <Link href="/about-us-01" className="tr-footer-bottom-link">
              Privacy Policy
            </Link>
            <span>|</span>
            <span>© 2026 Technorika. All Rights Reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
