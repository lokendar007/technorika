'use client';

import React, { useState, useEffect } from 'react';

interface ProjectInquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const servicesList = [
  { id: 'Web Development', label: 'Web Development', icon: 'fas fa-laptop-code' },
  { id: 'App Development', label: 'App Development', icon: 'fas fa-mobile-alt' },
  { id: 'E-Commerce Solutions', label: 'E-Commerce', icon: 'fas fa-shopping-bag' },
  { id: 'UI/UX & Branding', label: 'UI/UX Design', icon: 'fas fa-palette' },
  { id: 'SEO & Marketing', label: 'SEO & Marketing', icon: 'fas fa-chart-line' },
];

export default function ProjectInquiryModal({ isOpen, onClose }: ProjectInquiryModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Web Development',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Close on Escape key and lock background scroll
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 800);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: 'Web Development',
      message: '',
    });
    setIsSubmitted(false);
  };

  return (
    <div
      className="project-modal-overlay"
      onClick={onClose}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.65)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        zIndex: 99999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        animation: 'modalFadeIn 0.25s ease-out',
      }}
    >
      {/* Modal Dialog Card */}
      <div
        className="project-modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: '#ffffff',
          borderRadius: '24px',
          maxWidth: '940px',
          width: '100%',
          maxHeight: '92vh',
          overflowY: 'auto',
          boxShadow: '0 25px 60px -15px rgba(15, 23, 42, 0.25), 0 0 0 1px rgba(226, 232, 240, 0.8)',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          animation: 'modalScaleUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          type="button"
          aria-label="Close Modal"
          style={{
            position: 'absolute',
            top: '18px',
            right: '18px',
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            border: '1.5px solid #e2e8f0',
            backgroundColor: '#f8fafc',
            color: '#64748b',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '14px',
            cursor: 'pointer',
            zIndex: 10,
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#ef4444';
            e.currentTarget.style.borderColor = '#ef4444';
            e.currentTarget.style.color = '#ffffff';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#f8fafc';
            e.currentTarget.style.borderColor = '#e2e8f0';
            e.currentTarget.style.color = '#64748b';
          }}
        >
          <i className="fas fa-times"></i>
        </button>

        <div className="row g-0 align-items-stretch">
          {/* Left Column: Cohesive Light Theme with Theme Accent Colors */}
          <div
            className="col-lg-5 p-4 p-xl-5 d-flex flex-column justify-content-between"
            style={{
              background: 'linear-gradient(165deg, #fdfbf9 0%, #f7f3ee 100%)',
              borderRight: '1px solid #eef0f4',
              borderRadius: '24px 0 0 24px',
              position: 'relative',
            }}
          >
            <div>
              {/* Header Badge */}
              <div
                className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-3"
                style={{
                  backgroundColor: 'rgba(211, 168, 138, 0.14)',
                  border: '1px solid rgba(211, 168, 138, 0.32)',
                }}
              >
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#D3A88A' }}></span>
                <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.8px', textTransform: 'uppercase', color: '#a06a48' }}>
                  LET&apos;S CONNECT
                </span>
              </div>

              <h3 style={{ fontSize: '23px', fontWeight: 800, color: '#0f172a', lineHeight: 1.3, letterSpacing: '-0.3px', marginBottom: '8px' }}>
                Let&apos;s Turn Your Idea Into Something Real.
              </h3>
              <p style={{ fontSize: '13px', color: '#64748b', lineHeight: 1.55, marginBottom: '22px' }}>
                Have an inquiry or upcoming digital project? Contact our team directly or send your project details.
              </p>

              {/* Contact Channels Cards */}
              <div className="d-flex flex-column gap-2 mb-4">
                {/* Call Direct */}
                <a
                  href="tel:01228899900"
                  className="d-flex align-items-center gap-3 text-decoration-none p-2 p-xl-3"
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '12px',
                    border: '1.5px solid #eef0f4',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.02)',
                    transition: 'all 0.25s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#D3A88A';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 8px 18px rgba(211, 168, 138, 0.2)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = '#eef0f4';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.02)';
                  }}
                >
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '10px',
                      backgroundColor: 'rgba(8, 106, 216, 0.1)',
                      color: '#086ad8',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '15px',
                      flexShrink: 0,
                    }}
                  >
                    <i className="fas fa-phone-alt"></i>
                  </div>
                  <div>
                    <div style={{ fontSize: '11px', fontWeight: 600, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.4px' }}>Call Direct</div>
                    <div style={{ fontSize: '14.5px', fontWeight: 700, color: '#0f172a' }}>0122 8899900</div>
                  </div>
                </a>

                {/* WhatsApp Chat */}
                <a
                  href="https://wa.me/441228899900"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="d-flex align-items-center gap-3 text-decoration-none p-2 p-xl-3"
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '12px',
                    border: '1.5px solid #eef0f4',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.02)',
                    transition: 'all 0.25s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#25D366';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 8px 18px rgba(37, 211, 102, 0.18)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = '#eef0f4';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.02)';
                  }}
                >
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '10px',
                      backgroundColor: 'rgba(37, 211, 102, 0.12)',
                      color: '#25D366',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '18px',
                      flexShrink: 0,
                    }}
                  >
                    <i className="fab fa-whatsapp"></i>
                  </div>
                  <div>
                    <div style={{ fontSize: '11px', fontWeight: 600, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.4px' }}>WhatsApp Instant Chat</div>
                    <div style={{ fontSize: '14.5px', fontWeight: 700, color: '#0f172a' }}>0122 8899900</div>
                  </div>
                </a>

                {/* Email Inquiry */}
                <a
                  href="mailto:contact@technorika.com"
                  className="d-flex align-items-center gap-3 text-decoration-none p-2 p-xl-3"
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '12px',
                    border: '1.5px solid #eef0f4',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.02)',
                    transition: 'all 0.25s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#D3A88A';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 8px 18px rgba(211, 168, 138, 0.25)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = '#eef0f4';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.02)';
                  }}
                >
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '10px',
                      backgroundColor: 'rgba(211, 168, 138, 0.18)',
                      color: '#b47e5b',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '16px',
                      flexShrink: 0,
                    }}
                  >
                    <i className="far fa-envelope"></i>
                  </div>
                  <div>
                    <div style={{ fontSize: '11px', fontWeight: 600, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.4px' }}>Email Inquiry</div>
                    <div style={{ fontSize: '14.5px', fontWeight: 700, color: '#0f172a' }}>contact@technorika.com</div>
                  </div>
                </a>
              </div>
            </div>

            {/* Social Media & Trust Metric */}
            <div className="pt-2">
              <div style={{ fontSize: '11px', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: '8px', fontWeight: 600 }}>
                Connect On Social Media
              </div>
              <div className="d-flex align-items-center gap-2 mb-3">
                {/* WhatsApp */}
                <a
                  href="https://wa.me/441228899900"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-btn"
                  title="WhatsApp"
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '8px',
                    backgroundColor: '#ffffff',
                    border: '1px solid #e2e8f0',
                    color: '#25D366',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textDecoration: 'none',
                    fontSize: '16px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.02)',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#25D366';
                    e.currentTarget.style.color = '#ffffff';
                    e.currentTarget.style.borderColor = '#25D366';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#ffffff';
                    e.currentTarget.style.color = '#25D366';
                    e.currentTarget.style.borderColor = '#e2e8f0';
                  }}
                >
                  <i className="fab fa-whatsapp"></i>
                </a>

                {/* LinkedIn */}
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-btn"
                  title="LinkedIn"
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '8px',
                    backgroundColor: '#ffffff',
                    border: '1px solid #e2e8f0',
                    color: '#0A66C2',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textDecoration: 'none',
                    fontSize: '14px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.02)',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#0A66C2';
                    e.currentTarget.style.color = '#ffffff';
                    e.currentTarget.style.borderColor = '#0A66C2';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#ffffff';
                    e.currentTarget.style.color = '#0A66C2';
                    e.currentTarget.style.borderColor = '#e2e8f0';
                  }}
                >
                  <i className="fab fa-linkedin-in"></i>
                </a>

                {/* Twitter / X */}
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-btn"
                  title="Twitter / X"
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '8px',
                    backgroundColor: '#ffffff',
                    border: '1px solid #e2e8f0',
                    color: '#1e293b',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textDecoration: 'none',
                    fontSize: '13px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.02)',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#0f172a';
                    e.currentTarget.style.color = '#ffffff';
                    e.currentTarget.style.borderColor = '#0f172a';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#ffffff';
                    e.currentTarget.style.color = '#1e293b';
                    e.currentTarget.style.borderColor = '#e2e8f0';
                  }}
                >
                  <i className="fab fa-twitter"></i>
                </a>

                {/* Instagram */}
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-btn"
                  title="Instagram"
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '8px',
                    backgroundColor: '#ffffff',
                    border: '1px solid #e2e8f0',
                    color: '#E1306C',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textDecoration: 'none',
                    fontSize: '14px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.02)',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#E1306C';
                    e.currentTarget.style.color = '#ffffff';
                    e.currentTarget.style.borderColor = '#E1306C';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#ffffff';
                    e.currentTarget.style.color = '#E1306C';
                    e.currentTarget.style.borderColor = '#e2e8f0';
                  }}
                >
                  <i className="fab fa-instagram"></i>
                </a>

                {/* Facebook */}
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon-btn"
                  title="Facebook"
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '8px',
                    backgroundColor: '#ffffff',
                    border: '1px solid #e2e8f0',
                    color: '#1877F2',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textDecoration: 'none',
                    fontSize: '14px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.02)',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#1877F2';
                    e.currentTarget.style.color = '#ffffff';
                    e.currentTarget.style.borderColor = '#1877F2';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#ffffff';
                    e.currentTarget.style.color = '#1877F2';
                    e.currentTarget.style.borderColor = '#e2e8f0';
                  }}
                >
                  <i className="fab fa-facebook-f"></i>
                </a>
              </div>

              {/* Response Time Guarantee Pill */}
              <div
                className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill"
                style={{
                  backgroundColor: 'rgba(211, 168, 138, 0.12)',
                  border: '1px solid rgba(211, 168, 138, 0.28)',
                  fontSize: '11.5px',
                  color: '#a06a48',
                  fontWeight: 600,
                }}
              >
                <i className="fas fa-bolt" style={{ color: '#D3A88A' }}></i>
                <span>Fast Response: within 2 hours</span>
              </div>
            </div>
          </div>

          {/* Right Column: Creative Form with Theme Color Combination */}
          <div className="col-lg-7 p-4 p-xl-5 d-flex flex-column justify-content-between">
            {isSubmitted ? (
              <div className="text-center py-5 my-auto">
                <div
                  style={{
                    width: '70px',
                    height: '70px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(211, 168, 138, 0.15)',
                    color: '#D3A88A',
                    fontSize: '32px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 20px',
                  }}
                >
                  <i className="fas fa-check"></i>
                </div>
                <h4 style={{ fontWeight: 800, color: '#0f172a', marginBottom: '8px' }}>Project Inquiry Received!</h4>
                <p style={{ color: '#64748b', fontSize: '14.5px', maxWidth: '380px', margin: '0 auto 24px', lineHeight: 1.6 }}>
                  Thank you for reaching out. One of our digital specialists will review your requirements and follow up within 24 hours.
                </p>
                <div className="d-flex gap-2 justify-content-center">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="btn btn-outline-secondary px-4 py-2"
                    style={{ borderRadius: '8px', fontSize: '13.5px', fontWeight: 600 }}
                  >
                    Send Another Request
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="btn px-4 py-2"
                    style={{
                      borderRadius: '8px',
                      fontSize: '13.5px',
                      fontWeight: 600,
                      backgroundColor: '#D3A88A',
                      color: '#ffffff',
                      border: 'none',
                    }}
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <div>
                {/* Form Header */}
                <div className="mb-3">
                  <h4 style={{ fontSize: '22px', fontWeight: 800, color: '#0f172a', letterSpacing: '-0.3px', marginBottom: '4px' }}>
                    Start Your Project
                  </h4>
                  <p style={{ fontSize: '13px', color: '#64748b', marginBottom: 0 }}>
                    Select your service and share your project details with our team.
                  </p>
                </div>

                <form onSubmit={handleSubmit}>
                  {/* Name and Email */}
                  <div className="row g-2 mb-3">
                    <div className="col-sm-6">
                      <label style={{ fontSize: '12px', fontWeight: 700, color: '#334155', marginBottom: '4px', display: 'block' }}>
                        Your Name <span style={{ color: '#ef4444' }}>*</span>
                      </label>
                      <div className="position-relative">
                        <input
                          type="text"
                          required
                          placeholder="e.g. Alex Morgan"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="form-control"
                          style={{
                            height: '44px',
                            fontSize: '13px',
                            borderRadius: '10px',
                            borderColor: '#e2e8f0',
                            backgroundColor: '#f8fafc',
                            paddingLeft: '36px',
                          }}
                        />
                        <i
                          className="far fa-user"
                          style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', fontSize: '13px' }}
                        ></i>
                      </div>
                    </div>

                    <div className="col-sm-6">
                      <label style={{ fontSize: '12px', fontWeight: 700, color: '#334155', marginBottom: '4px', display: 'block' }}>
                        Email Address <span style={{ color: '#ef4444' }}>*</span>
                      </label>
                      <div className="position-relative">
                        <input
                          type="email"
                          required
                          placeholder="alex@example.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="form-control"
                          style={{
                            height: '44px',
                            fontSize: '13px',
                            borderRadius: '10px',
                            borderColor: '#e2e8f0',
                            backgroundColor: '#f8fafc',
                            paddingLeft: '36px',
                          }}
                        />
                        <i
                          className="far fa-envelope"
                          style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', fontSize: '13px' }}
                        ></i>
                      </div>
                    </div>
                  </div>

                  {/* Phone / WhatsApp */}
                  <div className="mb-3">
                    <label style={{ fontSize: '12px', fontWeight: 700, color: '#334155', marginBottom: '4px', display: 'block' }}>
                      Phone / WhatsApp Number
                    </label>
                    <div className="position-relative">
                      <input
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="form-control"
                        style={{
                          height: '44px',
                          fontSize: '13px',
                          borderRadius: '10px',
                          borderColor: '#e2e8f0',
                          backgroundColor: '#f8fafc',
                          paddingLeft: '36px',
                        }}
                      />
                      <i
                        className="fas fa-phone-alt"
                        style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', fontSize: '12px' }}
                      ></i>
                    </div>
                  </div>

                  {/* Service Needed: Matched to Signature Theme Color Combination */}
                  <div className="mb-3">
                    <label style={{ fontSize: '12px', fontWeight: 700, color: '#334155', marginBottom: '6px', display: 'block' }}>
                      Service Needed <span style={{ color: '#ef4444' }}>*</span>
                    </label>
                    <div className="d-flex flex-wrap gap-2">
                      {servicesList.map((srv) => {
                        const isSelected = formData.service === srv.id;
                        return (
                          <button
                            key={srv.id}
                            type="button"
                            onClick={() => setFormData({ ...formData, service: srv.id })}
                            style={{
                              border: isSelected ? '1.5px solid #D3A88A' : '1.5px solid #e2e8f0',
                              backgroundColor: isSelected ? '#D3A88A' : '#ffffff',
                              color: isSelected ? '#ffffff' : '#475569',
                              padding: '7px 14px',
                              borderRadius: '9px',
                              fontSize: '12.5px',
                              fontWeight: isSelected ? 700 : 500,
                              cursor: 'pointer',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '6px',
                              boxShadow: isSelected ? '0 4px 14px rgba(211, 168, 138, 0.4)' : '0 1px 3px rgba(0,0,0,0.02)',
                              transition: 'all 0.25s ease',
                            }}
                            onMouseEnter={(e) => {
                              if (!isSelected) {
                                e.currentTarget.style.borderColor = '#D3A88A';
                                e.currentTarget.style.color = '#a06a48';
                                e.currentTarget.style.backgroundColor = 'rgba(211, 168, 138, 0.08)';
                              }
                            }}
                            onMouseLeave={(e) => {
                              if (!isSelected) {
                                e.currentTarget.style.borderColor = '#e2e8f0';
                                e.currentTarget.style.color = '#475569';
                                e.currentTarget.style.backgroundColor = '#ffffff';
                              }
                            }}
                          >
                            <i className={srv.icon} style={{ fontSize: '11.5px', color: isSelected ? '#ffffff' : '#94a3b8' }}></i>
                            <span>{srv.label}</span>
                            {isSelected && <i className="fas fa-check ms-1" style={{ fontSize: '10px' }}></i>}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Message / Project Details (Balanced height after removing budget) */}
                  <div className="mb-3">
                    <label style={{ fontSize: '12px', fontWeight: 700, color: '#334155', marginBottom: '4px', display: 'block' }}>
                      Project Details <span style={{ color: '#ef4444' }}>*</span>
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Tell us a little about your project, goals, key features, or expected timeline..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="form-control"
                      style={{
                        fontSize: '13px',
                        borderRadius: '10px',
                        borderColor: '#e2e8f0',
                        backgroundColor: '#f8fafc',
                        padding: '12px 14px',
                        resize: 'none',
                        lineHeight: 1.5,
                      }}
                    ></textarea>
                  </div>

                  {/* Submit Button in Signature Theme Color */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn w-100 d-flex align-items-center justify-content-center gap-2 mb-3"
                    style={{
                      backgroundColor: '#D3A88A',
                      color: '#ffffff',
                      height: '46px',
                      borderRadius: '10px',
                      fontWeight: 700,
                      fontSize: '14.5px',
                      border: 'none',
                      boxShadow: '0 4px 16px rgba(211, 168, 138, 0.45)',
                      transition: 'all 0.3s ease',
                      cursor: 'pointer',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#bf9171';
                      e.currentTarget.style.transform = 'translateY(-1px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = '#D3A88A';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                  >
                    {isSubmitting ? (
                      <>
                        <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                        <span>Submitting Your Request...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Project Inquiry</span>
                        <i className="fas fa-arrow-right"></i>
                      </>
                    )}
                  </button>

                  {/* Trust Guarantees Footer */}
                  <div className="d-flex align-items-center justify-content-between pt-1 text-muted" style={{ fontSize: '11.5px' }}>
                    <span className="d-flex align-items-center gap-1">
                      <i className="fas fa-shield-alt" style={{ color: '#D3A88A' }}></i> 100% Confidential
                    </span>
                    <span className="d-flex align-items-center gap-1">
                      <i className="fas fa-clock" style={{ color: '#D3A88A' }}></i> Quick Turnaround
                    </span>
                    <span className="d-flex align-items-center gap-1">
                      <i className="fas fa-check-circle" style={{ color: '#D3A88A' }}></i> No Obligation
                    </span>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Embedded Animations */}
      <style jsx global>{`
        @keyframes modalFadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        @keyframes modalScaleUp {
          from {
            opacity: 0;
            transform: scale(0.96) translateY(12px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
        @media (max-width: 991px) {
          .project-modal-content .col-lg-5 {
            border-radius: 24px 24px 0 0 !important;
            border-right: none !important;
            border-bottom: 1px solid #eef0f4 !important;
          }
        }
      `}</style>
    </div>
  );
}
