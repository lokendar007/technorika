'use client';

import React from 'react';

interface AiToolItem {
  name: string;
  sub: string;
  pct: number;
  icon: string;
  color: string;
}

interface AiCategoryCard {
  num: string;
  pill: string;
  title: string;
  featured?: boolean;
  tools: AiToolItem[];
}

const GENAI_CARDS: AiCategoryCard[] = [
  {
    num: '01',
    pill: 'PRODUCTIVITY',
    title: 'AI Productivity Tools',
    tools: [
      { name: 'ChatGPT', sub: 'OpenAI · General', pct: 92, icon: 'fas fa-comments', color: '#10a37f' },
      { name: 'Claude', sub: 'Anthropic · Reasoning', pct: 95, icon: 'fas fa-asterisk', color: '#d97757' },
      { name: 'Gemini', sub: 'Google · Multimodal', pct: 88, icon: 'fas fa-star', color: '#4285f4' },
    ],
  },
  {
    num: '02',
    pill: 'AUTOMATION',
    title: 'AI Automation Tools',
    featured: true,
    tools: [
      { name: 'Zapier AI', sub: 'No-code Actions', pct: 91, icon: 'fas fa-bolt', color: '#ff4f00' },
      { name: 'n8n', sub: 'Open-source Flows', pct: 86, icon: 'fas fa-project-diagram', color: '#ea4b71' },
      { name: 'LangChain', sub: 'Agents · CrewAI', pct: 84, icon: 'fas fa-link', color: '#38bdf8' },
    ],
  },
  {
    num: '03',
    pill: 'CODING',
    title: 'AI-Powered Coding Assistants',
    tools: [
      { name: 'Cursor AI', sub: 'IDE · Multi-model', pct: 94, icon: 'fas fa-terminal', color: '#38bdf8' },
      { name: 'Copilot', sub: 'GitHub · VS Code', pct: 90, icon: 'fas fa-code', color: '#60a5fa' },
      { name: 'Claude Code', sub: 'Anthropic · Terminal', pct: 91, icon: 'fas fa-microchip', color: '#d97757' },
    ],
  },
  {
    num: '04',
    pill: 'AGENTS',
    title: 'Agents For MVPs',
    tools: [
      { name: 'Bolt', sub: 'StackBlitz · Fullstack', pct: 89, icon: 'fas fa-bolt', color: '#086AD8' },
      { name: 'Vercel v0', sub: 'UI · Deploy', pct: 86, icon: 'fas fa-layer-group', color: '#a78bfa' },
      { name: 'Lovable AI', sub: 'GPT Engineer · SaaS', pct: 87, icon: 'fas fa-magic', color: '#f472b6' },
    ],
  },
];

function CircularPctRing({ pct }: { pct: number }) {
  const radius = 17;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (pct / 100) * circumference;

  return (
    <div className="genai-ring-wrap">
      <svg width="42" height="42" viewBox="0 0 42 42" aria-hidden="true">
        <circle
          cx="21"
          cy="21"
          r={radius}
          fill="#ffffff"
          stroke="rgba(3, 45, 96, 0.14)"
          strokeWidth="3.5"
        />
        <circle
          cx="21"
          cy="21"
          r={radius}
          fill="none"
          stroke="#086AD8"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform="rotate(-90 21 21)"
        />
      </svg>
      <span className="genai-ring-text">{pct}%</span>
    </div>
  );
}

export default function GenAiModelsSection({ onCardClick }: { onCardClick?: () => void }) {
  return (
    <section className="genai-models-section">
      <div className="genai-pattern-overlay" aria-hidden="true" />
      <div className="container position-relative" style={{ zIndex: 2 }}>
        {/* Centered Header */}
        <div className="row justify-content-center text-center mb-5">
          <div className="col-lg-8">
            <h2 className="about-venture-heading mb-2">
              GenAI models we use
            </h2>
            <p className="genai-subtitle mx-auto mb-0">
              Leading models and tools we work with as part of our GenAI services.
            </p>
          </div>
        </div>

        {/* 2x2 Grid of Category Cards */}
        <div className="row g-4">
          {GENAI_CARDS.map((card) => (
            <div key={card.num} className="col-lg-6">
              <div
                role="button"
                tabIndex={0}
                onClick={onCardClick}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onCardClick?.();
                  }
                }}
                className={`genai-card ${card.featured ? 'is-featured' : ''}`}
              >
                <div className="row align-items-stretch g-3 h-100">
                  {/* Left Info Column */}
                  <div className="col-sm-5 d-flex flex-column justify-content-between text-start">
                    <div className="genai-card-num">{card.num}</div>
                    <div>
                      <span className="genai-card-pill mb-3">{card.pill}</span>
                      <h3 className="genai-card-title mb-0">{card.title}</h3>
                    </div>
                  </div>

                  {/* Right 3 Tools List */}
                  <div className="col-sm-7 d-flex flex-column justify-content-center">
                    {card.tools.map((tool, idx) => (
                      <div
                        key={tool.name}
                        className={`genai-tool-row ${idx < card.tools.length - 1 ? 'has-divider' : ''}`}
                      >
                        <div className="d-flex align-items-center gap-3">
                          <span
                            className="genai-tool-icon"
                            style={{ backgroundColor: tool.color }}
                          >
                            <i className={tool.icon}></i>
                          </span>
                          <div className="text-start">
                            <div className="genai-tool-name">{tool.name}</div>
                            <div className="genai-tool-sub">{tool.sub}</div>
                          </div>
                        </div>
                        <CircularPctRing pct={tool.pct} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
