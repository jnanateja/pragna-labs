import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { industries, serviceCards, technologies } from '../data/content';

export default function ServicesPage() {
  return (
    <div className="page-stack page-stack-airy">
      <section className="hero-subcard hero-subcard-clean hero-subcard-spacious">
        <SectionHeading
          eyebrow="Services"
          title="Four core capabilities, built for real business use"
          description="Pragna Labs focuses on AI integration, custom software, web and mobile product development, and workflow automation. The structure stays intentionally focused so the work remains clear, useful, and easier to scale."
        />
      </section>

      <section className="services-grid services-grid-two services-section-spacious services-section-airy">
        {serviceCards.map((service) => {
          const Icon = service.icon;
          return (
            <div key={service.title} className="service-card service-card-large service-card-spacious service-card-airy">
              <div className="icon-wrap">
                <Icon size={20} />
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <div className="bullet-list bullet-list-loose bullet-list-airy">
                {service.bullets.map((bullet) => (
                  <div key={bullet} className="bullet-item">
                    <CheckCircle2 size={16} />
                    <span>{bullet}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </section>

      <section className="industry-grid industry-grid-three industry-grid-airy">
        {industries.map((item) => (
          <div key={item.title} className="industry-card industry-card-soft industry-card-airy">
            <div className="info-label">Why this works</div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        ))}
      </section>

      <section className="soft-card wide tech-section-clean tech-section-airy">
        <SectionHeading
          eyebrow="Technology"
          title="Modern tools, selected for fit"
          description="We choose technologies based on maintainability, performance, and business needs rather than hype."
        />
        <div className="tech-row tech-row-spacious">
          {technologies.map((tech) => (
            <span key={tech} className="tech-pill">
              {tech}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
