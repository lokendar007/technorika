'use client';

import React, { useState } from 'react';

type TechCategory = 'all' | 'frontend' | 'backend' | 'database' | 'cloud';

interface TechNode {
  name: string;
  logoUrl: string;
  category: Exclude<TechCategory, 'all'>;
}

const TECH_TABS: { id: TechCategory; label: string; icon: string }[] = [
  { id: 'all', label: 'All', icon: 'fas fa-th-large' },
  { id: 'frontend', label: 'Frontend', icon: 'fas fa-laptop-code' },
  { id: 'backend', label: 'Backend', icon: 'fas fa-server' },
  { id: 'database', label: 'Database', icon: 'fas fa-database' },
  { id: 'cloud', label: 'Cloud & DevOps', icon: 'fas fa-cloud' },
];

const ALL_TECHNOLOGIES: TechNode[] = [
  // Cloud & DevOps
  { name: 'Azure', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg', category: 'cloud' },
  { name: 'AWS', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg', category: 'cloud' },
  { name: 'Google Cloud', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/googlecloud/googlecloud-original.svg', category: 'cloud' },
  { name: 'Kubernetes', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/kubernetes/kubernetes-original.svg', category: 'cloud' },
  { name: 'Docker', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg', category: 'cloud' },
  { name: 'VMware', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vsphere/vsphere-original.svg', category: 'cloud' },
  { name: 'Terraform', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/terraform/terraform-original.svg', category: 'cloud' },
  { name: 'Ansible', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/ansible/ansible-original.svg', category: 'cloud' },
  { name: 'Jenkins', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jenkins/jenkins-original.svg', category: 'cloud' },
  { name: 'Kafka', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/apachekafka/apachekafka-original.svg', category: 'cloud' },
  // Frontend
  { name: 'React', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg', category: 'frontend' },
  { name: 'Next.js', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg', category: 'frontend' },
  { name: 'Angular', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/angular/angular-original.svg', category: 'frontend' },
  { name: 'Vue.js', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vuejs/vuejs-original.svg', category: 'frontend' },
  { name: 'Flutter', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg', category: 'frontend' },
  // Backend
  { name: 'Node.js', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg', category: 'backend' },
  { name: 'Python', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg', category: 'backend' },
  { name: 'Java', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg', category: 'backend' },
  { name: 'PHP', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg', category: 'backend' },
  { name: 'GraphQL', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/graphql/graphql-plain.svg', category: 'backend' },
  // Database
  { name: 'PostgreSQL', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg', category: 'database' },
  { name: 'MongoDB', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg', category: 'database' },
  { name: 'MySQL', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg', category: 'database' },
  { name: 'Redis', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg', category: 'database' },
];

export default function TechStackWheelSection() {
  const [activeTab, setActiveTab] = useState<TechCategory>('all');

  const filteredTech =
    activeTab === 'all'
      ? ALL_TECHNOLOGIES
      : ALL_TECHNOLOGIES.filter((t) => t.category === activeTab);

  const topRow = filteredTech.slice(0, 7);
  const remainingRows = filteredTech.slice(7);

  return (
    <section className="tech-tree-section">
      <div className="container">
        {/* Centered Header */}
        <div className="row justify-content-center text-center mb-4">
          <div className="col-lg-8">
            <div className="d-inline-flex align-items-center gap-2 mb-2">
              <i className="fas fa-plug" style={{ fontSize: '12px', color: '#38bdf8' }}></i>
              <span className="tech-tree-eyebrow">OUR TECHNOLOGIES</span>
              <i className="fas fa-plug" style={{ fontSize: '12px', color: '#38bdf8' }}></i>
            </div>
            <h2 className="tech-tree-heading mb-4">Technologies We Use</h2>

            {/* Filter Tabs */}
            <div className="d-flex flex-wrap justify-content-center gap-2">
              {TECH_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`tech-tree-tab-btn ${isActive ? 'is-active' : ''}`}
                  >
                    <i className={tab.icon} style={{ fontSize: '13px' }}></i>
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Center TR Logo Hub (No Cloud) */}
        <div className="d-flex justify-content-center mt-2">
          <div className="tech-tree-logo-only-hub">
            <img
              src="/assets/img/fav-iocs-tr.png"
              alt="Technorika TR Logo"
              className="tech-tree-tr-logo-big"
            />
          </div>
        </div>

        {/* Desktop Branching Connector Lines */}
        <div className="d-none d-lg-block">
          <svg
            viewBox="0 0 1000 72"
            width="100%"
            height="72"
            preserveAspectRatio="none"
            className="tech-tree-connectors"
            aria-hidden="true"
          >
            <path d="M500,0 L500,26" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
            <path d="M72,26 L928,26" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
            {[72, 214, 357, 500, 643, 786, 928].map((x) => (
              <g key={x}>
                <path d={`M${x},26 L${x},72`} stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
                <circle cx={x} cy="26" r="3" fill="#38bdf8" />
              </g>
            ))}
          </svg>
        </div>

        {/* Top Row (up to 7 cards) */}
        <div
          className="tech-tree-top-grid mb-4"
          style={
            topRow.length < 7
              ? {
                  gridTemplateColumns: `repeat(${topRow.length}, minmax(120px, 145px))`,
                  justifyContent: 'center',
                }
              : undefined
          }
        >
          {topRow.map((tech) => (
            <div key={tech.name} className="tech-tree-card">
              <div className="tech-tree-icon-wrap">
                <img src={tech.logoUrl} alt={tech.name} className="tech-tree-brand-img" />
              </div>
              <div className="tech-tree-card-name">{tech.name}</div>
            </div>
          ))}
        </div>

        {/* Remaining Cards (when "All" is active) */}
        {remainingRows.length > 0 && (
          <div className="tech-tree-multi-grid">
            {remainingRows.map((tech) => (
              <div key={tech.name} className="tech-tree-card">
                <div className="tech-tree-icon-wrap">
                  <img src={tech.logoUrl} alt={tech.name} className="tech-tree-brand-img" />
                </div>
                <div className="tech-tree-card-name">{tech.name}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
