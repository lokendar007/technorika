'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';

interface PortfolioStory {
  id: string;
  brand: string;
  headline: string;
  description: string;
  metric1Value: string;
  metric1Label: string;
  metric2Value: string;
  metric2Label: string;
  tags: string[];
  image: string;
  href: string;
}

const PORTFOLIO_STORIES: PortfolioStory[] = [
  {
    id: 'al-masood-auto',
    brand: 'NexaAuto',
    headline: 'Enterprise Mobility & Parts Distribution Platform',
    description:
      'Powering nationwide automotive inventory, dealer portals, and automated B2B spare-parts fulfillment across 180+ distribution hubs.',
    metric1Value: '56%',
    metric1Label: 'Revenue Growth',
    metric2Value: '10M+',
    metric2Label: 'Parts Delivered',
    tags: ['AI', 'Backend', 'Design', 'Research', 'Web'],
    image: '/assets/images/projects/home-reputable-success-client-image-01-480x360.webp',
    href: '/case-studies',
  },
  {
    id: 'quick-bite-delivery',
    brand: 'QuickBite',
    headline: 'High-Scale Food & Hyperlocal Delivery App',
    description:
      'Built a real-time order dispatch engine, live rider tracking, and sub-second mobile checkout serving millions of hungry customers daily.',
    metric1Value: '2M+',
    metric1Label: 'Registered Users',
    metric2Value: '100K+',
    metric2Label: 'Orders Daily',
    tags: ['Mobile', 'Cloud', 'UI/UX', 'Maps', 'Payments'],
    image: '/assets/images/projects/home-reputable-success-client-image-02-480x360.webp',
    href: '/case-studies-02',
  },
  {
    id: 'finpulse-pay',
    brand: 'FinPulse',
    headline: 'Next-Gen Digital Lending & Wealth Platform',
    description:
      'Engineered an AI-assisted credit underwriting workflow, instant KYC onboarding, and unified portfolio analytics for modern enterprises.',
    metric1Value: '3.4x',
    metric1Label: 'Faster Onboarding',
    metric2Value: '₹850Cr+',
    metric2Label: 'Volume Processed',
    tags: ['FinTech', 'Security', 'Next.js', 'AI', 'APIs'],
    image: '/assets/images/projects/home-reputable-success-client-image-03-480x360.webp',
    href: '/case-studies',
  },
];

export default function PortfolioScaleSection() {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    let rafId = 0;

    const updateCardsOnScroll = () => {
      const vh = window.innerHeight || 800;
      cardRefs.current.forEach((card) => {
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const raw = (vh * 0.92 - rect.top) / (vh * 0.4);
        const progress = Math.max(0, Math.min(1, raw));
        card.style.setProperty('--port-pop', progress.toFixed(4));
      });
    };

    const handleScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateCardsOnScroll);
    };

    updateCardsOnScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <section className="portfolio-scale-section">
      <div className="container">
        {/* Centered Header */}
        <div className="row justify-content-center text-center mb-5">
          <div className="col-lg-8">
            <span className="portfolio-scale-pill mb-3">Portfolio</span>
            <h2 className="portfolio-scale-heading mb-3">
              Success Stories That Scale
            </h2>
            <p className="portfolio-scale-subtitle mx-auto mb-0">
              Explore brands we helped move from ambitious ideas to market-ready digital products.
            </p>
          </div>
        </div>

        {/* Scroll-Animated Portfolio Cards Listing */}
        <div className="d-flex flex-column gap-4">
          {PORTFOLIO_STORIES.map((story, idx) => (
            <div
              key={story.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className="portfolio-scale-card"
            >
              {/* Background Image + Gradient Overlay */}
              <img
                src={story.image}
                alt={story.headline}
                className="portfolio-scale-bg-img"
              />
              <div className="portfolio-scale-overlay" />

              {/* Foreground Content */}
              <div className="portfolio-scale-content">
                {/* Top Brand + Headline */}
                <div className="text-start">
                  <div className="d-inline-flex align-items-center gap-2 mb-3">
                    <span className="portfolio-brand-mark">
                      <i className="fas fa-layer-group"></i>
                    </span>
                    <span className="portfolio-brand-name">{story.brand}</span>
                  </div>
                  <h3 className="portfolio-card-headline mb-4">{story.headline}</h3>
                </div>

                {/* Frosted Glass Description + Dual Metrics Box */}
                <div className="portfolio-glass-box mb-4 text-start">
                  <p className="portfolio-glass-desc mb-3">{story.description}</p>
                  <div className="d-flex align-items-center gap-4 pt-1">
                    <div>
                      <div className="portfolio-metric-val">{story.metric1Value}</div>
                      <div className="portfolio-metric-lbl">{story.metric1Label}</div>
                    </div>
                    <div className="portfolio-metric-divider" />
                    <div>
                      <div className="portfolio-metric-val">{story.metric2Value}</div>
                      <div className="portfolio-metric-lbl">{story.metric2Label}</div>
                    </div>
                  </div>
                </div>

                {/* Bottom Row: Case Study Button (Left) + Tech Tags Pill (Right) */}
                <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mt-auto">
                  <Link href={story.href} className="portfolio-case-btn">
                    <span>Case Study</span>
                    <i className="fas fa-arrow-right ms-2" style={{ fontSize: '12px' }}></i>
                  </Link>

                  <div className="portfolio-tags-pill">
                    {story.tags.map((tag) => (
                      <span key={tag} className="portfolio-tag-chip">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Centered View More Case Studies Button */}
        <div className="text-center mt-5 pt-2">
          <Link href="/case-studies" className="industries-cta-btn">
            <span>View More Case Studies</span>
            <i className="fas fa-arrow-right ms-2" style={{ fontSize: '13px' }}></i>
          </Link>
        </div>
      </div>
    </section>
  );
}
