import React from 'react';
import SectionHeading from '../components/SectionHeading';
import { portfolioHighlights } from '../data/content';

export default function PortfolioPage() {
  return (
    <div className="page-stack">
      <section className="hero-subcard">
        <SectionHeading
          eyebrow="Portfolio"
          title="A dedicated place for selected work"
          description="This page is ready for future case studies, project screenshots, and before-and-after transformations. You can add portfolio content here whenever you're ready."
        />
      </section>

      <section className="portfolio-grid">
        {portfolioHighlights.map((item) => (
          <div key={item.title} className="soft-card portfolio-card">
            <div className="info-label">Placeholder</div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        ))}
      </section>

      <section className="page-section">
        <SectionHeading
          eyebrow="Workspace"
          title="Portfolio content area"
          description="Leave this space as-is for now, or replace it later with live projects, testimonials, results, or detailed case studies."
        />
        <div className="portfolio-placeholder" aria-label="Portfolio content placeholder" />
      </section>
    </div>
  );
}
