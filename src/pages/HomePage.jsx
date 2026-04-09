import React from 'react';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { metrics, serviceCards, technologies } from '../data/content';

export default function HomePage({ onGoServices }) {
  return (
    <div className="page-stack page-stack-airy">
      <section className="hero-card hero-minimal hero-spacious">
        <div className="glow glow-right" />
        <div className="glow glow-left" />

        <div className="hero-grid hero-grid-single">
          <div>
            <div className="hero-pill">AI and software solutions for businesses</div>
            <h1>We build AI-powered software systems that fit into real business workflows.</h1>
            <p className="hero-copy hero-copy-large">
              From automation to full-scale platforms, Pragna Labs designs software that improves
              how businesses operate, not just how they look.
            </p>

            <div className="hero-actions hero-actions-spacious">
              <button className="primary-button" onClick={onGoServices}>
                View Our Services <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="double-card-grid spacious-grid wide-gap-grid">
        <div className="soft-card soft-card-spacious">
          <SectionHeading
            eyebrow="Approach"
            title="Built for clarity, not clutter"
            description="We design systems that are clean, practical, and built to last. Our goal isn’t to add complexity — it’s to help businesses run better through thoughtful software and well-integrated AI."
          />
        </div>
        <div className="soft-card tinted soft-card-spacious">
          <SectionHeading
            eyebrow="What matters"
            title="Software that supports real operations"
            description="Whether it is an internal dashboard, a customer platform, or an automated workflow, every build is shaped around real business use instead of generic templates."
          />
        </div>
      </section>

      <section className="page-section page-section-airy">
        <SectionHeading
          eyebrow="What we do"
          title="A focused set of capabilities"
          description="The homepage keeps things simple. Here is a quick view of what Pragna Labs helps businesses build."
        />

        <div className="services-grid services-preview-grid">
          {serviceCards.map((service) => {
            const Icon = service.icon;
            return (
              <div key={service.title} className="service-card service-preview-card">
                <div className="icon-wrap">
                  <Icon size={20} />
                </div>
                <h3>{service.title}</h3>
                <p>{service.shortDescription || service.description}</p>
              </div>
            );
          })}
        </div>

        <div className="section-action-row">
          <button className="secondary-button" onClick={onGoServices}>
            See Full Services <ArrowRight size={16} />
          </button>
        </div>
      </section>

      <section className="trust-strip trust-strip-spacious">
        <SectionHeading
          eyebrow="Built with"
          title="Practical modern tools"
          description="We work with dependable technologies chosen for maintainability, flexibility, and product fit."
        />
        <div className="metric-grid metric-grid-home metric-grid-spacious">
          {metrics.map(([value, label]) => (
            <div key={label} className="metric-card metric-card-clean metric-card-spacious">
              <div className="metric-value metric-value-small">{value}</div>
              <div className="metric-label">{label}</div>
            </div>
          ))}
        </div>
        <div className="tech-row tech-row-home tech-row-spacious">
          {technologies.map((tech) => (
            <span key={tech} className="tech-pill">
              {tech}
            </span>
          ))}
        </div>
      </section>

      <section className="cta-banner cta-banner-clean cta-banner-spacious">
        <div>
          <div className="eyebrow">Let&apos;s build</div>
          <h3>AI-powered systems designed around how your business already works.</h3>
          <p>
            From business software to automation and modern platforms, we build digital systems
            that feel clean, reliable, and ready to grow.
          </p>
        </div>
        <button className="primary-button" onClick={onGoServices}>
          Explore Services <ArrowRight size={16} />
        </button>
      </section>
    </div>
  );
}
