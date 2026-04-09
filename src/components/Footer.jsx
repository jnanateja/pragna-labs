import React from 'react';

export default function Footer() {
  return (
    <footer className="site-footer site-footer-detailed">
      <div className="footer-main">
        <div className="footer-brand">
          <div className="footer-title">Pragna Labs</div>
          <p>
            AI and software solutions designed to help businesses build stronger workflows,
            cleaner products, and more connected systems.
          </p>
        </div>

        <div className="footer-links">
          <div>
            <div className="footer-label">Services</div>
            <div className="footer-text">AI Integration</div>
            <div className="footer-text">Business Software</div>
            <div className="footer-text">Automation Systems</div>
          </div>
          <div>
            <div className="footer-label">Focus</div>
            <div className="footer-text">Web and Mobile Apps</div>
            <div className="footer-text">System Design</div>
            <div className="footer-text">Long-term Product Support</div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-copy">{new Date().getFullYear()} Pragna Labs. All rights reserved.</div>
      </div>
    </footer>
  );
}
