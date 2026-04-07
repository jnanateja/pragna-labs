import React from 'react';
import SectionHeading from '../components/SectionHeading';
import { contactDetails } from '../data/content';

export default function ContactPage() {
  return (
    <div className="page-stack">
      <section className="hero-subcard">
        <SectionHeading
          eyebrow="Contact"
          title="Let's talk about your business and what needs to improve"
          description="If you want help with websites, software systems, automation, or AI integration, this page gives you a clean starting point for outreach."
        />
      </section>

      <section className="contact-grid">
        <div className="soft-card contact-card">
          <div className="info-label">Contact details</div>
          <div className="contact-list">
            {contactDetails.map((item) => (
              <div key={item.label} className="contact-item">
                <div className="contact-label">{item.label}</div>
                <div className="contact-value">{item.value}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="soft-card contact-card">
          <div className="info-label">Project inquiry</div>
          <div className="contact-form-placeholder">
            <div className="contact-field">
              <span>Name</span>
            </div>
            <div className="contact-field">
              <span>Email</span>
            </div>
            <div className="contact-field">
              <span>Company</span>
            </div>
            <div className="contact-field contact-field-large">
              <span>Tell us about your project</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
