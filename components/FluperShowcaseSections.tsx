'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';

export default function FluperShowcaseSections() {
  const videoWrapRef = useRef<HTMLDivElement | null>(null);
  const videoElRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (videoElRef.current) {
      videoElRef.current.muted = true;
      videoElRef.current.volume = 0;
    }
  }, []);

  useEffect(() => {
    let rafId = 0;

    const updateVideoExpand = () => {
      const el = videoWrapRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      // Expand from inset rounded video (0) to full 100% viewport width (1) as you scroll down
      const raw = (vh * 0.65 - rect.top) / (vh * 0.4);
      const progress = Math.max(0, Math.min(1, raw));
      el.style.setProperty('--video-expand', progress.toFixed(4));
    };

    const handleScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateVideoExpand);
    };

    updateVideoExpand();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <section className="fluper-hero-section">
      {/* Centered Header & Theme Buttons */}
      <div className="container">
        <div className="row justify-content-center text-center mb-5">
          <div className="col-lg-9">
            <h2 className="fluper-hero-title mb-3">
              Information and Communication <br />
              Technology (ICT) Company
            </h2>
            <p className="fluper-hero-subtitle mx-auto mb-4">
              We create future-ready digital products, intelligent platforms, and communication technology that help ambitious brands move faster.
            </p>
            <div className="d-flex flex-wrap justify-content-center gap-3">
              <Link href="/contact-us" className="fluper-btn-primary">
                <i className="fas fa-paper-plane me-2" style={{ fontSize: '13px' }}></i>
                <span>Request a Quote</span>
                <i className="fas fa-arrow-right ms-2" style={{ fontSize: '12px' }}></i>
              </Link>
              <Link href="/contact-us" className="fluper-btn-secondary">
                <i className="far fa-comment-dots me-2" style={{ fontSize: '15px' }}></i>
                <span>Live Chat</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Video-Only Showcase (No text overlay; expands to full width on scroll) */}
      <div ref={videoWrapRef} className="fluper-video-expand-wrap">
        <div className="fluper-video-box">
          <video
            ref={videoElRef}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="fluper-video-el"
          >
            <source src="/assets/img/about-company.mp4" type="video/mp4" />
          </video>
        </div>
      </div>
    </section>
  );
}
