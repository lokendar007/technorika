'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';

const AI_STACK_PILLS = [
  { name: 'Claude', icon: 'fas fa-asterisk' },
  { name: 'ChatGPT', icon: 'fas fa-comment-dots' },
  { name: 'Cursor', icon: 'fas fa-terminal' },
  { name: 'Gemini', icon: 'fas fa-sparkles' },
  { name: 'Next.js', icon: 'fas fa-bolt' },
  { name: 'AWS', icon: 'fas fa-cloud' },
  { name: 'Vercel', icon: 'fas fa-caret-up' },
  { name: 'Notion', icon: 'fas fa-file-alt' },
];

const INTEGRATIONS_PILLS = [
  { name: 'Google Workspace', icon: 'fab fa-google' },
  { name: 'Stripe', icon: 'fas fa-credit-card' },
  { name: 'Shopify', icon: 'fas fa-shopping-bag' },
  { name: 'Jira', icon: 'fas fa-tasks' },
  { name: 'LinkedIn', icon: 'fab fa-linkedin' },
  { name: 'Slack', icon: 'fab fa-slack' },
  { name: 'Dropbox', icon: 'fab fa-dropbox' },
];

const CAPABILITY_COLS = [
  {
    tag: '/BUILD',
    title: 'Build with any modern stack',
    desc: 'Connect Next.js, React Native, and AI coding agents directly to your business APIs with clean microservices, SDKs, and CI/CD pipelines.',
  },
  {
    tag: '<DEPLOY>',
    title: 'Deploy anywhere users work',
    desc: 'Ship experiences across every surface. Build once and deliver to web, iOS, Android, Slack, and internal portals without rebuilding.',
  },
  {
    tag: '{GOVERN}',
    title: 'Govern with built-in trust & security',
    desc: 'Scale with enterprise-grade reliability built in. Every system inherits role-based access, encryption, observability, and uptime SLAs.',
  },
];

const VALUES_COLS = [
  {
    title: 'Trust',
    desc: 'Trust is our #1 value. We build trust through transparent communication, reliable architecture, and uncompromising security.',
    linkText: 'Start building trust',
    href: '/contact-us',
  },
  {
    title: 'Client Success',
    desc: 'We focus on helping our clients achieve measurable growth, earn their trust, and become a valued long-term partner.',
    linkText: 'Read success stories',
    href: '/case-studies',
  },
  {
    title: 'Innovation',
    desc: 'We engineer products that are intuitive, integrated, scalable, and deliver fast time to value.',
    linkText: 'See latest innovations',
    href: '/it-services',
  },
  {
    title: 'Craftsmanship',
    desc: "We're better together. We combine design precision with clean code to create lasting digital experiences.",
    linkText: 'Follow our journey',
    href: '/why-choose-us',
  },
  {
    title: 'Sustainability',
    desc: 'We build future-ready cloud and AI systems designed for efficiency, longevity, and responsible growth.',
    linkText: 'Explore our vision',
    href: '/about-us-01',
  },
];

export default function OpenPlatformSection() {
  const headerRef = useRef<HTMLDivElement | null>(null);
  const panelOneRef = useRef<HTMLDivElement | null>(null);
  const panelTwoRef = useRef<HTMLDivElement | null>(null);
  const panelThreeRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId = 0;

    const updateHeaderPop = (el: HTMLDivElement | null) => {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const raw = (vh * 0.92 - rect.top) / (vh * 0.35);
      const progress = Math.max(0, Math.min(1, raw));
      el.style.setProperty('--header-pop', progress.toFixed(4));
    };

    const updatePanelExpansion = (el: HTMLDivElement | null) => {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      // Pop-up from bottom to top as panel enters from bottom of viewport
      const popRaw = (vh * 0.92 - rect.top) / (vh * 0.35);
      const popProgress = Math.max(0, Math.min(1, popRaw));

      // Expand to full width once it rises into the viewport
      const enterRaw = (vh * 0.6 - rect.top) / (vh * 0.3);
      const enterProgress = Math.max(0, Math.min(1, enterRaw));

      // Contract back to rounded card at the bottom edge
      const exitRaw = (rect.bottom - vh * 0.45) / (vh * 0.35);
      const exitProgress = Math.max(0, Math.min(1, exitRaw));

      const expandProgress = Math.min(enterProgress, exitProgress);
      el.style.setProperty('--pop-progress', popProgress.toFixed(4));
      el.style.setProperty('--expand-progress', expandProgress.toFixed(4));
    };

    const handleScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        updateHeaderPop(headerRef.current);
        updatePanelExpansion(panelOneRef.current);
        updatePanelExpansion(panelTwoRef.current);
        updatePanelExpansion(panelThreeRef.current);
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <section className="sf-open-section">
      {/* Top Centered Header */}
      <div className="container">
        <div ref={headerRef} className="row justify-content-center text-center mb-5 sf-open-header-wrap">
          <div className="col-lg-9">
            <h2 className="sf-open-heading mb-3">
              Technorika is open to every <br />
              team, stack, and platform
            </h2>
            <p className="sf-open-subtitle mx-auto mb-0">
              When you build with Technorika, you&apos;re connected to the apps your business depends on, the cloud infrastructure you&apos;ve invested in, and the engineers who know how to bring it all together.
            </p>
          </div>
        </div>
      </div>

      {/* Expanding Panel 1 */}
      <div ref={panelOneRef} className="sf-expand-panel sf-expand-panel--one mb-5">
        <div className="sf-expand-panel-inner">
          <div className="container py-5">
            {/* Hero Row */}
            <div className="row align-items-center g-4 mb-5 pt-2">
              <div className="col-lg-6 text-start">
                <div className="sf-open-eyebrow mb-2">Technorika Headless &amp; APIs</div>
                <h3 className="sf-open-panel-title mb-3">
                  Bring Technorika to every app, agent, and experience
                </h3>
                <p className="sf-open-panel-desc mb-4">
                  Your digital core becomes available wherever your teams and customers work — grounded in your business logic and governed everywhere.
                </p>
                <Link href="/it-services" className="sf-stack-card-cta">
                  <span>Explore Architecture</span>
                  <i className="fas fa-arrow-right ms-2" style={{ fontSize: '12px' }}></i>
                </Link>
              </div>
              <div className="col-lg-6 d-flex justify-content-lg-end justify-content-center">
                <div className="sf-open-media-box">
                  <div className="sf-open-media-text">
                    <span>Build using</span>
                    <strong>any modern stack</strong>
                  </div>
                  <Link href="/contact-us" className="sf-open-play-btn" aria-label="Start a project">
                    <i className="fas fa-play" style={{ marginLeft: '3px' }}></i>
                  </Link>
                </div>
              </div>
            </div>

            {/* AI & Stack Pills */}
            <div className="text-center mb-5 pt-2">
              <h4 className="sf-open-subhead mb-4">Integrate with your AI &amp; stack of choice</h4>
              <div className="d-flex flex-wrap justify-content-center gap-2 gap-md-3">
                {AI_STACK_PILLS.map((pill) => (
                  <div key={pill.name} className="sf-open-pill">
                    <i className={pill.icon} style={{ fontSize: '14px' }}></i>
                    <span>{pill.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 3 Columns: /BUILD <DEPLOY> {GOVERN} */}
            <div className="row g-4 mb-5 pt-2">
              {CAPABILITY_COLS.map((col) => (
                <div key={col.tag} className="col-md-4 text-start">
                  <div className="sf-open-code-tag mb-2">{col.tag}</div>
                  <h5 className="sf-open-col-title mb-2">{col.title}</h5>
                  <p className="sf-open-col-desc mb-0">{col.desc}</p>
                </div>
              ))}
            </div>

            {/* Quote Card */}
            <div className="sf-open-quote-card">
              <div className="sf-open-quote-mark">“</div>
              <p className="sf-open-quote-text mb-4">
                With Technorika&apos;s headless architecture, our teams get work done directly inside the tools they use every day, while our core platform powers the entire business seamlessly in the background.
              </p>
              <div className="mb-4">
                <div style={{ fontWeight: 700, color: '#ffffff', fontSize: '15px' }}>Aarav Mehta</div>
                <div style={{ color: 'rgba(255,255,255,0.72)', fontSize: '13px' }}>
                  VP of Digital Engineering, FinScale Systems
                </div>
              </div>
              <Link href="/case-studies" className="sf-open-ghost-btn">
                Learn more
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Expanding Panel 2 */}
      <div ref={panelTwoRef} className="sf-expand-panel sf-expand-panel--two mb-5">
        <div className="sf-expand-panel-inner">
          <div className="container py-5">
            {/* Hero Row */}
            <div className="row align-items-center g-4 mb-5 pt-2">
              <div className="col-lg-6 text-start">
                <div className="sf-open-eyebrow mb-2">Technorika Solutions Hub</div>
                <h3 className="sf-open-panel-title mb-3">
                  Everything your digital product needs in one place
                </h3>
                <p className="sf-open-panel-desc mb-4">
                  Unify web apps, mobile experiences, payment gateways, and analytics in one cohesive ecosystem — or connect third-party SaaS tools directly into your custom workflows.
                </p>
                <Link href="/business-solution" className="sf-stack-card-cta">
                  <span>Explore Solutions Hub</span>
                  <i className="fas fa-arrow-right ms-2" style={{ fontSize: '12px' }}></i>
                </Link>
              </div>

              <div className="col-lg-6 d-flex justify-content-lg-end justify-content-center">
                <div className="sf-open-hub-preview">
                  <div className="d-flex align-items-center justify-content-between mb-3 pb-2" style={{ borderBottom: '1px solid #e2e8f0' }}>
                    <span style={{ fontWeight: 800, color: '#032d60', fontSize: '14px' }}>Technorika Ecosystem</span>
                    <span style={{ fontSize: '11px', fontWeight: 700, color: '#086AD8', background: '#eff6ff', padding: '3px 10px', borderRadius: '999px' }}>
                      50+ Integrations
                    </span>
                  </div>
                  <div className="row g-2">
                    {[
                      { title: 'Custom Web Apps', tag: 'Next.js & React' },
                      { title: 'Mobile Commerce', tag: 'iOS & Android' },
                      { title: 'AI Automation', tag: 'LLM Workflows' },
                      { title: 'Cloud & DevOps', tag: '99.99% Uptime' },
                    ].map((card) => (
                      <div key={card.title} className="col-6">
                        <div className="p-2 px-3" style={{ background: '#f8fafc', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                          <div style={{ fontWeight: 700, fontSize: '13px', color: '#0f172a' }}>{card.title}</div>
                          <div style={{ fontSize: '11px', color: '#64748b' }}>{card.tag}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Integrations Pills */}
            <div className="text-center mb-5 pt-2">
              <h4 className="sf-open-subhead mb-4">
                Connect and integrate the apps you already use with Technorika
              </h4>
              <div className="d-flex flex-wrap justify-content-center gap-2 gap-md-3">
                {INTEGRATIONS_PILLS.map((pill) => (
                  <div key={pill.name} className="sf-open-pill">
                    <i className={pill.icon} style={{ fontSize: '14px' }}></i>
                    <span>{pill.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quote Card */}
            <div className="sf-open-quote-card">
              <div className="sf-open-quote-mark">“</div>
              <p className="sf-open-quote-text mb-4">
                Most growing businesses don&apos;t suffer from a lack of software tools; they suffer from a lack of coherence. Technorika brings that coherence by unifying web, mobile, and automation into one seamless platform.
              </p>
              <div className="mb-4">
                <div style={{ fontWeight: 700, color: '#ffffff', fontSize: '15px' }}>Priya Sharma</div>
                <div style={{ color: 'rgba(255,255,255,0.72)', fontSize: '13px' }}>
                  Director of Product &amp; Operations, NexaRetail
                </div>
              </div>
              <Link href="/case-studies" className="sf-open-ghost-btn">
                Explore Case Studies
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Expanding Panel 3 (Values + Bottom Curve) */}
      <div ref={panelThreeRef} className="sf-expand-panel sf-expand-panel--three">
        <div className="sf-expand-panel-inner position-relative">
          <div className="container py-5">
            {/* Top Row */}
            <div className="row align-items-center g-4 mb-5 pt-2">
              <div className="col-lg-6 text-start">
                <h3 className="sf-open-panel-title mb-3">
                  We are a company driven by values
                </h3>
                <p className="sf-open-panel-desc mb-4">
                  Our core values guide everything we do as a company and as engineers. Our mission is to bring out the best in every product, deliver lasting success to our clients, and inspire excellence across the industry.
                </p>
                <Link href="/why-choose-us" className="sf-stack-card-cta">
                  <span>See what drives us</span>
                </Link>
              </div>
              <div className="col-lg-6 d-flex justify-content-lg-end justify-content-center">
                <div className="sf-open-values-visual">
                  <div className="d-flex align-items-center gap-3 mb-3">
                    <span className="sf-open-val-badge">
                      <i className="fas fa-shield-alt"></i>
                    </span>
                    <div>
                      <div style={{ color: '#fff', fontWeight: 700, fontSize: '15px' }}>Engineering Excellence</div>
                      <div style={{ color: 'rgba(255,255,255,0.75)', fontSize: '12px' }}>Built for reliability &amp; scale</div>
                    </div>
                  </div>
                  <div className="d-flex flex-wrap gap-2">
                    {['Transparent Process', 'On-Time Delivery', '24/7 Support', 'Scalable Cloud'].map((tag) => (
                      <span
                        key={tag}
                        style={{
                          fontSize: '12px',
                          fontWeight: 600,
                          color: '#ffffff',
                          background: 'rgba(255,255,255,0.14)',
                          border: '1px solid rgba(255,255,255,0.22)',
                          padding: '5px 12px',
                          borderRadius: '999px',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* 5 Values Columns */}
            <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-5 g-4 mb-5 pt-2">
              {VALUES_COLS.map((val) => (
                <div key={val.title} className="col text-start">
                  <h5 className="sf-open-col-title mb-2">{val.title}</h5>
                  <p className="sf-open-col-desc mb-2">{val.desc}</p>
                  <Link href={val.href} className="sf-open-val-link">
                    {val.linkText}
                  </Link>
                </div>
              ))}
            </div>

            {/* Bottom Centered CTA Block */}
            <div className="row justify-content-center text-center pt-4 pb-3">
              <div className="col-lg-8">
                <h3 className="sf-open-panel-title mx-auto mb-3" style={{ maxWidth: '580px' }}>
                  Technology is the greatest platform for change
                </h3>
                <p className="sf-open-panel-desc mx-auto mb-4" style={{ maxWidth: '620px' }}>
                  Grounded in trust, client success, innovation, craftsmanship, and sustainability, we&apos;re committed to building software that helps ambitious businesses grow faster and operate smarter.
                </p>
                <Link href="/contact-us" className="sf-stack-card-cta">
                  <span>Start your project</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
