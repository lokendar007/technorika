'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function NeedAHandSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setDepartment('');
    setMessage('');
  };

  return (
    <section className="need-hand-section">
      <div className="container">
        <div className="row align-items-center g-5">
          {/* Left Form Column */}
          <div className="col-lg-6 text-start">
            <h2 className="need-hand-heading mb-2">Need a hand?</h2>
            <p className="need-hand-subtitle mb-4">
              Reach out to the world&apos;s most reliable IT services.
            </p>

            <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
              <div className="row g-3">
                <div className="col-sm-6">
                  <input
                    type="text"
                    required
                    placeholder="Name *"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="need-hand-input"
                  />
                </div>
                <div className="col-sm-6">
                  <input
                    type="email"
                    required
                    placeholder="Email *"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="need-hand-input"
                  />
                </div>
              </div>

              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="need-hand-input"
                aria-label="Select Department to email"
              >
                <option value="">Select Department to email</option>
                <option value="web">Web Development</option>
                <option value="mobile">Mobile App Development</option>
                <option value="design">UI/UX &amp; Branding</option>
                <option value="ai">AI &amp; Automation</option>
                <option value="general">General Inquiry</option>
              </select>

              <textarea
                rows={4}
                placeholder="Please describe what you need."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="need-hand-input"
              />

              <div>
                <button type="submit" className="need-hand-submit-btn">
                  Get a free consultation
                </button>
              </div>

              {submitted && (
                <div className="text-success fw-semibold" style={{ fontSize: '14px' }}>
                  Thank you! Our team will reach out to you shortly.
                </div>
              )}
            </form>
          </div>

          {/* Right Contact Info Column */}
          <div className="col-lg-6 text-start position-relative">
            <div className="need-hand-right-card">
              <div className="need-hand-eyebrow mb-2">REACH OUT NOW!</div>
              <a href="tel:01228899900" className="need-hand-phone d-inline-block mb-3">
                (+91) 0122 8899900
              </a>
              <p className="need-hand-right-desc mb-4">
                Start the collaboration with us while figuring out the best solution based on your needs.
              </p>

              <Link href="/contact-us" className="need-hand-map-link">
                <span className="need-hand-map-icon">
                  <i className="fas fa-map-marker-alt"></i>
                </span>
                <span>View on Google map</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
