'use client';

import React from 'react';
import Link from 'next/link';

const SIDE_POSTS = [
  {
    title: 'Ideas for High Returns on Investment',
    date: 'January 18, 2023',
    author: 'Harry Ferguson',
    image: '/assets/images/blog/blog-02-370x230.webp',
    href: '/blog-post-layout-one',
  },
  {
    title: 'How Technology Made Businesses More Efficient',
    date: 'February 21, 2019',
    author: 'Harry Ferguson',
    image: '/assets/images/blog/blog-01-370x230.webp',
    href: '/blog-post-no-sidebar',
  },
  {
    title: 'Data Secure on Transitioning to a New Office',
    date: 'January 18, 2023',
    author: 'Harry Ferguson',
    image: '/assets/images/blog/blog-02-500x338.webp',
    href: '/blog-grid-classic',
  },
];

export default function LatestNewsSection() {
  return (
    <section className="latest-news-section">
      <div className="container">
        {/* Centered Header */}
        <div className="row mb-5">
          <div className="col-12 text-center">
            <h6 className="latest-news-eyebrow mb-2">LATEST NEWS</h6>
            <h2 className="latest-news-heading mb-0">
              Latest news are <span style={{ color: '#086AD8' }}>on top all times</span>
            </h2>
          </div>
        </div>

        {/* 2-Column Blog Layout */}
        <div className="row g-4 g-lg-5 align-items-start">
          {/* Left Featured Post */}
          <div className="col-lg-6 text-start">
            <Link href="/blog-post-layout-one" className="latest-news-featured-card d-block text-decoration-none">
              <div className="latest-news-img-wrap mb-3">
                <img
                  src="/assets/images/blog/blog-01-540x330.webp"
                  alt="5 Ways Technology Has Improved Business Today"
                  className="latest-news-featured-img"
                />
                <div className="latest-news-img-overlay" />
                <div className="latest-news-meta-overlay d-flex align-items-center gap-3">
                  <div className="d-flex align-items-center gap-2">
                    <img
                      src="/assets/images/testimonial/mitech-testimonial-avata-01-90x90.webp"
                      alt="Harry Ferguson"
                      className="latest-news-author-avatar"
                    />
                    <span>Harry Ferguson</span>
                  </div>
                  <span>
                    <i className="far fa-calendar-alt me-1"></i> January 18, 2023
                  </span>
                </div>
              </div>

              <h3 className="latest-news-featured-title mb-2">
                5 Ways Technology Has Improved Business Today
              </h3>
              <p className="latest-news-excerpt mb-3">
                They play a role in making operations more seamless, bridging the gap between authorities, consumers and businesses. ...
              </p>
              <span className="latest-news-readmore">
                Read more <i className="fas fa-arrow-right ms-1" style={{ fontSize: '12px' }}></i>
              </span>
            </Link>
          </div>

          {/* Right 3 Stacked Compact Posts */}
          <div className="col-lg-6">
            <div className="d-flex flex-column">
              {SIDE_POSTS.map((post, idx) => (
                <Link
                  key={post.title}
                  href={post.href}
                  className={`latest-news-side-item text-decoration-none ${idx < SIDE_POSTS.length - 1 ? 'has-border' : ''}`}
                >
                  <div className="row align-items-center g-3">
                    <div className="col-sm-5">
                      <div className="latest-news-thumb-wrap">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="latest-news-thumb-img"
                        />
                        <div className="latest-news-img-overlay" />
                        <div className="latest-news-thumb-author d-flex align-items-center gap-2">
                          <img
                            src="/assets/images/testimonial/mitech-testimonial-avata-01-90x90.webp"
                            alt={post.author}
                            className="latest-news-author-avatar is-sm"
                          />
                          <span>{post.author}</span>
                        </div>
                      </div>
                    </div>
                    <div className="col-sm-7 text-start">
                      <div className="latest-news-date mb-1">
                        <i className="far fa-calendar-alt me-1"></i> {post.date}
                      </div>
                      <h4 className="latest-news-side-title mb-0">{post.title}</h4>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
