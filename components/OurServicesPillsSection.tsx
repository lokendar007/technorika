'use client';

import React from 'react';

const SERVICE_BADGES = [
  'SEO Services',
  'Search Engine Marketing',
  'Social Media Marketing',
  'Pay Per Click Management',
  'SEO Copywriting',
  'Digital Marketing',
  'Brand Consulting',
  'HR and Payroll Management Software',
  'Jewellery Software',
  'CRM Software',
  'Real Estate Software',
  'Inventory Management Software',
  'Hospital Management Software',
  'School Management Software',
  'Website Design',
  'Website Development',
  'CRM Software Development',
  'Software Development',
  'Educational Web Portal Development',
  'Restaurant Web Portal Development',
  'Health Care Portal Development',
  'Travel Portal Development',
  'Real Estate Portal Development',
  'E-commerce Website Development',
  'Mobile App Development',
  'Windows App Development',
  'Xamarin App Development',
  'Hybrid App Development',
  'Native App Development',
  'UI/UX Design',
  'Lead Management System',
];

export default function OurServicesPillsSection({
  onBadgeClick,
}: {
  onBadgeClick?: () => void;
}) {
  return (
    <section className="our-services-pills-section">
      <div className="container">
        {/* Centered Header */}
        <div className="row justify-content-center text-center mb-5">
          <div className="col-lg-8">
            <span className="our-services-eyebrow-pill mb-3">EXPLORE OUR OFFERINGS</span>
            <h2 className="our-services-pills-heading mb-3">OUR SERVICES</h2>
            <div className="our-services-underline mx-auto mb-3" />
            <p className="our-services-pills-subtitle mx-auto mb-0">
              Transforming ideas into powerful digital solutions across every technology domain
            </p>
          </div>
        </div>

        {/* Service Badges Cloud */}
        <div className="our-services-cloud mx-auto">
          {SERVICE_BADGES.map((service) => (
            <button
              key={service}
              type="button"
              onClick={onBadgeClick}
              className="our-services-badge-btn"
            >
              {service}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
