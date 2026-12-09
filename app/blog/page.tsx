'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  author: string;
  views: string;
  image: string;
  href: string;
}

const CATEGORIES = [
  { id: 'All', label: 'All', icon: 'fas fa-th-large' },
  { id: 'Web & Cloud', label: 'Web & Cloud', icon: 'fas fa-cloud' },
  { id: 'AI & Automation', label: 'AI & Automation', icon: 'fas fa-robot' },
  { id: 'Mobile Apps', label: 'Mobile Apps', icon: 'fas fa-mobile-alt' },
  { id: 'UI/UX Design', label: 'UI/UX Design', icon: 'fas fa-palette' },
  { id: 'E-Commerce', label: 'E-Commerce', icon: 'fas fa-shopping-bag' },
  { id: 'Cybersecurity', label: 'Cybersecurity', icon: 'fas fa-shield-alt' },
];

const BLOG_POSTS: BlogPost[] = [
  {
    id: 'ai-enterprise-2026',
    title: '5 Ways GenAI & Automation Are Transforming Modern Enterprises',
    excerpt: 'Discover how autonomous workflows, LLM agents, and unified APIs are cutting operational overhead by 40%...',
    category: 'AI & Automation',
    date: '08 Dec 2026',
    author: 'Aarav Mehta',
    views: '1.2K+',
    image: '/assets/images/blog/blog-01-540x330.webp',
    href: '/blog-post-layout-one',
  },
  {
    id: 'nextjs-scale',
    title: 'Scaling Next.js Applications for High-Traffic E-Commerce',
    excerpt: 'Learn architectural patterns for edge caching, sub-second page loads, and resilient checkout flows...',
    category: 'Web & Cloud',
    date: '26 Nov 2026',
    author: 'Priya Sharma',
    views: '980+',
    image: '/assets/images/blog/blog-02-500x338.webp',
    href: '/blog-post-layout-one',
  },
  {
    id: 'mobile-ux-trends',
    title: 'Mobile App UX Trends That Drive Higher Retention in 2026',
    excerpt: 'Explore micro-interactions, biometric onboarding, and offline-first sync strategies users love...',
    category: 'Mobile Apps',
    date: '25 Nov 2026',
    author: 'Rohan Verma',
    views: '740+',
    image: '/assets/images/blog/blog-02-370x230.webp',
    href: '/blog-post-layout-one',
  },
  {
    id: 'design-systems-guide',
    title: 'Building Scalable Design Systems from Figma to Production',
    excerpt: 'How unified design tokens and accessible components speed up product delivery across teams...',
    category: 'UI/UX Design',
    date: '23 Nov 2026',
    author: 'Neha Kapoor',
    views: '620+',
    image: '/assets/images/blog/blog-01-370x230.webp',
    href: '/blog-post-layout-one',
  },
  {
    id: 'zero-trust-cloud',
    title: 'Zero-Trust Cloud Security Checklist for Growing SaaS Teams',
    excerpt: 'Essential IAM, API gateway, and compliance practices to protect customer data at scale...',
    category: 'Cybersecurity',
    date: '21 Nov 2026',
    author: 'Vikram Singh',
    views: '510+',
    image: '/assets/images/blog/blog-02-1018x678.webp',
    href: '/blog-post-layout-one',
  },
  {
    id: 'headless-commerce-roi',
    title: 'Headless Commerce vs Monolith: Measuring Real Business ROI',
    excerpt: 'A practical breakdown of conversion lift, omnichannel flexibility, and total cost of ownership...',
    category: 'E-Commerce',
    date: '18 Nov 2026',
    author: 'Aarav Mehta',
    views: '890+',
    image: '/assets/images/blog/blog-03-1017x678.webp',
    href: '/blog-post-layout-one',
  },
  {
    id: 'kubernetes-cost-optimization',
    title: 'Kubernetes Cost Optimization: Practical FinOps for Engineering Teams',
    excerpt: 'Right-sizing workloads, spot instances, and autoscaling policies that cut cloud bills by 35%...',
    category: 'Web & Cloud',
    date: '15 Nov 2026',
    author: 'Priya Sharma',
    views: '670+',
    image: '/assets/images/blog/blog-01-540x330.webp',
    href: '/blog-post-layout-one',
  },
  {
    id: 'rag-pipelines-production',
    title: 'Building Reliable RAG Pipelines for Enterprise Knowledge Bases',
    excerpt: 'Chunking strategies, hybrid search, and evaluation metrics for accurate AI responses...',
    category: 'AI & Automation',
    date: '12 Nov 2026',
    author: 'Rohan Verma',
    views: '810+',
    image: '/assets/images/blog/blog-02-500x338.webp',
    href: '/blog-post-layout-one',
  },
  {
    id: 'pwa-offline-architecture',
    title: 'Offline-First Progressive Web Apps: Caching & Sync Patterns',
    excerpt: 'Build resilient web apps with Service Workers, IndexedDB, and background sync...',
    category: 'Mobile Apps',
    date: '09 Nov 2026',
    author: 'Neha Kapoor',
    views: '590+',
    image: '/assets/images/blog/blog-02-370x230.webp',
    href: '/blog-post-layout-one',
  },
];

const TRENDING_POSTS = BLOG_POSTS.slice(0, 3);

const SERVICE_MINI_SLIDES = [
  { title: 'Web Development Services', sub: 'Build a fast, secure & scalable website for your business.', href: '/web-development' },
  { title: 'Mobile App Engineering', sub: 'Native iOS & Android apps built for high retention.', href: '/app-development' },
  { title: 'Custom AI & SEO', sub: 'Data-driven automation & search growth strategies.', href: '/seo' },
];

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [serviceSlide, setServiceSlide] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 8;

  const featured = BLOG_POSTS[0];

  const filteredPosts = BLOG_POSTS.slice(1).filter((post) => {
    const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
    const matchesSearch =
      !searchQuery.trim() ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / pageSize));
  const shownPosts = filteredPosts.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <div style={{ fontFamily: '"Urbanist", sans-serif', background: '#f8fafc', minHeight: '100vh' }}>
      <Header />

      <main className="pb-5">
        {/* Soft Hero Backdrop */}
        <div
          className="pt-4 pb-5 mb-5"
          style={{
            background: 'linear-gradient(180deg, #eef2fa 0%, #f8fafc 100%)',
            borderBottom: '1px solid #e2ecfb',
          }}
        >
          <div className="container">
            {/* Breadcrumb */}
            <div className="mb-4">
              <div
                className="d-inline-flex align-items-center gap-2 px-3 py-2"
                style={{
                  background: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '10px',
                  fontSize: '13px',
                  fontWeight: 600,
                }}
              >
                <Link href="/" style={{ color: '#475569', textDecoration: 'none' }}>
                  <i className="fas fa-home me-1"></i> Home
                </Link>
                <span style={{ color: '#94a3b8' }}>&gt;</span>
                <span style={{ color: '#4C62AC' }}>Blog</span>
              </div>
            </div>

            {/* Hero Heading + Search */}
            <div className="row justify-content-center text-center">
              <div className="col-lg-8">
                <span
                  className="d-inline-block mb-3 px-3 py-1"
                  style={{
                    background: 'rgba(8, 106, 216, 0.1)',
                    color: '#4C62AC',
                    borderRadius: '999px',
                    fontSize: '12px',
                    fontWeight: 700,
                    letterSpacing: '1.2px',
                  }}
                >
                  TECHNORIKA INSIGHTS
                </span>
                <h1 className="mb-3" style={{ fontSize: 'clamp(30px, 3.6vw, 46px)', fontWeight: 800, color: '#0f172a', letterSpacing: '-0.6px' }}>
                  Explore Our Blogs
                </h1>
                <p className="mb-4 mx-auto" style={{ fontSize: '15px', color: '#475569', maxWidth: '580px', lineHeight: 1.65 }}>
                  Stay ahead with expert articles on web engineering, AI automation, mobile apps, cloud architecture, and digital growth strategies from Technorika.
                </p>

                <div
                  className="d-flex justify-content-center gap-2 mx-auto p-2"
                  style={{
                    maxWidth: '540px',
                    background: '#ffffff',
                    borderRadius: '14px',
                    border: '1px solid #e2e8f0',
                    boxShadow: '0 12px 30px rgba(8, 106, 216, 0.08)',
                  }}
                >
                  <div className="position-relative flex-grow-1">
                    <i
                      className="fas fa-search"
                      style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', fontSize: '14px' }}
                    />
                    <input
                      type="text"
                      placeholder="Search Blog"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '10px 14px 10px 38px',
                        borderRadius: '10px',
                        border: 'none',
                        background: 'transparent',
                        fontSize: '14px',
                        outline: 'none',
                      }}
                    />
                  </div>
                  <button
                    type="button"
                    style={{
                      background: 'linear-gradient(135deg, #4C62AC 0%, #0550a8 100%)',
                      color: '#ffffff',
                      border: 'none',
                      borderRadius: '10px',
                      padding: '10px 24px',
                      fontSize: '14px',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    Search
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="container">

          {/* Featured Blog */}
          <div className="mb-5">
            <h2 className="mb-3" style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a' }}>
              Featured Blog
            </h2>
            <div
              className="p-3 p-md-4 tr-blog-card"
              style={{
                background: '#ffffff',
                border: '1px solid #e5e9f2',
                borderRadius: '18px',
                boxShadow: '0 12px 32px rgba(15, 23, 42, 0.05)',
              }}
            >
              <div className="row align-items-center g-4">
                <div className="col-lg-5">
                  <Link href={featured.href} className="d-block overflow-hidden position-relative" style={{ borderRadius: '14px' }}>
                    <img
                      src={featured.image}
                      alt={featured.title}
                      className="tr-blog-card-img"
                      style={{ width: '100%', height: '270px', objectFit: 'cover', display: 'block' }}
                    />
                    <span
                      style={{
                        position: 'absolute',
                        top: '12px',
                        left: '12px',
                        background: '#4C62AC',
                        color: '#ffffff',
                        fontSize: '11px',
                        fontWeight: 700,
                        padding: '4px 12px',
                        borderRadius: '999px',
                      }}
                    >
                      Featured
                    </span>
                  </Link>
                </div>
                <div className="col-lg-7 text-start">
                  <div className="mb-2" style={{ fontSize: '13px', fontWeight: 600, color: '#64748b' }}>
                    {featured.category} <span className="mx-2">•</span> {featured.date}
                  </div>
                  <h3 className="mb-3" style={{ fontSize: 'clamp(22px, 2.2vw, 28px)', fontWeight: 800, color: '#0f172a', lineHeight: 1.25 }}>
                    <Link href={featured.href} style={{ color: 'inherit', textDecoration: 'none' }}>
                      {featured.title}
                    </Link>
                  </h3>
                  <p className="mb-4" style={{ fontSize: '15px', color: '#475569', lineHeight: 1.65 }}>
                    {featured.excerpt}{' '}
                    <Link href={featured.href} style={{ color: '#4C62AC', fontWeight: 700, textDecoration: 'none' }}>
                      Read More
                    </Link>
                  </p>

                  <div className="row g-3 pt-2" style={{ borderTop: '1px solid #f1f5f9' }}>
                    <div className="col-4">
                      <div style={{ fontSize: '11px', color: '#64748b', fontWeight: 600 }}>Written By</div>
                      <div style={{ fontSize: '14px', fontWeight: 700, color: '#0f172a' }}>{featured.author}</div>
                    </div>
                    <div className="col-4">
                      <div style={{ fontSize: '11px', color: '#64748b', fontWeight: 600 }}>Date</div>
                      <div style={{ fontSize: '14px', fontWeight: 700, color: '#0f172a' }}>{featured.date}</div>
                    </div>
                    <div className="col-4">
                      <div style={{ fontSize: '11px', color: '#64748b', fontWeight: 600 }}>Views</div>
                      <div style={{ fontSize: '14px', fontWeight: 700, color: '#0f172a' }}>{featured.views}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 2-Column Blog Cards (Left) + Category & Our Services Sidebar (Right) */}
          <div className="mb-5">
            <div className="d-flex flex-wrap align-items-end justify-content-between gap-2 mb-4">
              <div className="text-start">
                <div style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '1.5px', color: '#4C62AC', textTransform: 'uppercase' }}>
                  | LATEST ARTICLES
                </div>
                <h2 className="mb-0" style={{ fontSize: '26px', fontWeight: 800, color: '#0f172a' }}>
                  Trending Technical Insights
                </h2>
              </div>
              <span style={{ fontSize: '13px', color: '#64748b', fontWeight: 600 }}>
                Showing {shownPosts.length} of {filteredPosts.length} articles
              </span>
            </div>

            <div className="row g-4 align-items-start">
              {/* Left 2-Column Blog Cards */}
              <div className="col-lg-8">
                {shownPosts.length === 0 ? (
                  <div className="p-5 text-center bg-white rounded-4 border">
                    <p className="mb-0 text-muted">No articles match your filter.</p>
                  </div>
                ) : (
                  <div className="row g-4">
                    {shownPosts.map((post) => (
                      <div key={post.id} className="col-md-6">
                        <Link
                          href={post.href}
                          className="d-flex flex-column h-100 text-decoration-none tr-blog-card"
                          style={{
                            borderRadius: '16px',
                            transition: 'transform 0.25s ease',
                          }}
                        >
                          <div
                            className="overflow-hidden mb-3"
                            style={{
                              borderRadius: '14px',
                              height: '205px',
                              background: '#eef2f9',
                            }}
                          >
                            <img
                              src={post.image}
                              alt={post.title}
                              className="w-100 h-100 tr-blog-card-img"
                              style={{ objectFit: 'cover' }}
                            />
                          </div>

                          <h3
                            className="mb-3 text-start tr-blog-card-title"
                            style={{
                              fontSize: '18.5px',
                              fontWeight: 700,
                              color: '#0f172a',
                              lineHeight: 1.4,
                            }}
                          >
                            {post.title}
                          </h3>

                          <div
                            className="mt-auto pt-2 text-start"
                            style={{
                              borderTop: '1px solid #e5e9f2',
                              fontSize: '12.5px',
                              color: '#64748b',
                              fontWeight: 500,
                            }}
                          >
                            {post.date} &middot; {post.category}
                          </div>
                        </Link>
                      </div>
                    ))}
                  </div>
                )}

                {/* Pagination */}
                {filteredPosts.length > 8 && (
                  <div className="d-flex justify-content-center align-items-center gap-2 mt-4 pt-2">
                    <button
                      type="button"
                      disabled={currentPage === 1}
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                      style={{
                        padding: '6px 14px',
                        borderRadius: '999px',
                        border: '1px solid #e2e8f0',
                        background: '#ffffff',
                        color: currentPage === 1 ? '#94a3b8' : '#0f172a',
                        fontSize: '13px',
                        fontWeight: 600,
                        cursor: currentPage === 1 ? 'default' : 'pointer',
                      }}
                    >
                      &lt; Prev
                    </button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <button
                        key={page}
                        type="button"
                        onClick={() => setCurrentPage(page)}
                        style={{
                          width: '34px',
                          height: '34px',
                          borderRadius: '50%',
                          border: 'none',
                          background: currentPage === page ? '#4C62AC' : '#ffffff',
                          color: currentPage === page ? '#ffffff' : '#0f172a',
                          fontSize: '13px',
                          fontWeight: 700,
                          cursor: 'pointer',
                        }}
                      >
                        {page}
                      </button>
                    ))}
                    <button
                      type="button"
                      disabled={currentPage === totalPages}
                      onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                      style={{
                        padding: '6px 14px',
                        borderRadius: '999px',
                        border: '1px solid #e2e8f0',
                        background: '#ffffff',
                        color: currentPage === totalPages ? '#94a3b8' : '#0f172a',
                        fontSize: '13px',
                        fontWeight: 600,
                        cursor: currentPage === totalPages ? 'default' : 'pointer',
                      }}
                    >
                      Next &gt;
                    </button>
                  </div>
                )}
              </div>

              {/* Right Sidebar: Category List + Our Services Mini Card */}
              <div className="col-lg-4" style={{ alignSelf: 'stretch' }}>
                <div className="d-flex flex-column gap-4" style={{ position: 'sticky', top: '24px', zIndex: 10 }}>
                {/* Category Card */}
                <div
                  className="p-4 text-start"
                  style={{
                    background: '#ffffff',
                    border: '1px solid #e5e9f2',
                    borderRadius: '16px',
                    boxShadow: '0 8px 24px rgba(15, 23, 42, 0.04)',
                  }}
                >
                  <div className="d-flex align-items-center gap-2 mb-3">
                    <span
                      style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '8px',
                        background: '#4C62AC',
                        color: '#ffffff',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '12px',
                      }}
                    >
                      <i className="fas fa-th-large"></i>
                    </span>
                    <h4 className="mb-0" style={{ fontSize: '15.5px', fontWeight: 800, color: '#0f172a' }}>
                      Category
                    </h4>
                  </div>

                  <div className="d-flex flex-column gap-2">
                    {CATEGORIES.map((cat) => {
                      const isActive = activeCategory === cat.id;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => {
                            setActiveCategory(cat.id);
                            setCurrentPage(1);
                          }}
                          className="d-flex align-items-center justify-content-between px-3 w-100"
                          style={{
                            paddingTop: '7px',
                            paddingBottom: '7px',
                            borderRadius: '10px',
                            border: isActive ? '1px solid #4C62AC' : '1px solid #e2e8f0',
                            background: isActive ? '#eef2fa' : '#ffffff',
                            color: isActive ? '#4C62AC' : '#0f172a',
                            fontSize: '13px',
                            fontWeight: 600,
                            cursor: 'pointer',
                          }}
                        >
                          <span>{cat.label}</span>
                          <i className="fas fa-arrow-right" style={{ fontSize: '11px', color: isActive ? '#4C62AC' : '#94a3b8' }}></i>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Our Services Mini Slider Card */}
                <div className="text-start">
                  <div className="mb-2" style={{ fontSize: '14px', fontWeight: 800, color: '#0f172a' }}>
                    <span style={{ color: '#4C62AC' }}>|</span> Our Services
                  </div>
                  <Link
                    href={SERVICE_MINI_SLIDES[serviceSlide].href}
                    className="d-block p-4 text-decoration-none"
                    style={{
                      background: 'linear-gradient(135deg, #3A4E94 0%, #4C62AC 100%)',
                      borderRadius: '16px',
                      color: '#ffffff',
                      boxShadow: '0 16px 36px rgba(8, 106, 216, 0.25)',
                    }}
                  >
                    <div style={{ fontSize: '18px', fontWeight: 800, lineHeight: 1.25, marginBottom: '6px' }}>
                      {SERVICE_MINI_SLIDES[serviceSlide].title}
                    </div>
                    <p className="mb-0" style={{ fontSize: '12.5px', color: 'rgba(255,255,255,0.88)', lineHeight: 1.5 }}>
                      {SERVICE_MINI_SLIDES[serviceSlide].sub}
                    </p>
                  </Link>
                  <div className="d-flex justify-content-center gap-2 mt-3">
                    {SERVICE_MINI_SLIDES.map((s, idx) => (
                      <button
                        key={s.title}
                        type="button"
                        aria-label={s.title}
                        onClick={() => setServiceSlide(idx)}
                        style={{
                          width: serviceSlide === idx ? '20px' : '7px',
                          height: '7px',
                          borderRadius: '999px',
                          border: 'none',
                          padding: 0,
                          background: serviceSlide === idx ? '#4C62AC' : '#cbd5e1',
                          cursor: 'pointer',
                          transition: 'all 0.2s ease',
                        }}
                      />
                    ))}
                  </div>
                </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>

      {/* ========== Call to Action Area Start ============ */}
      <div className="cta-image-area_one section-space--ptb_80 cta-bg-image_one">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-xl-8 col-lg-7">
              <div className="cta-content md-text-center">
                <h3 className="heading text-white">
                  Assess your business potentials and find opportunities{' '}
                  <span className="text-color-secondary">for bigger success</span>
                </h3>
              </div>
            </div>
            <div className="col-xl-4 col-lg-5">
              <div className="cta-button-group--one text-center">
                <Link href="/contact-us" className="btn btn--white btn-one">
                  <span className="btn-icon me-2"><i className="far fa-comment-alt"></i></span> Let&apos;s talk
                </Link>
                <Link href="/about-us" className="btn btn--secondary btn-two">
                  <span className="btn-icon me-2"><i className="fas fa-info-circle"></i></span> Get info
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* ========== Call to Action Area End ============ */}

      <Footer />
    </div>
  );
}
