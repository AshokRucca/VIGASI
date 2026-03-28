/**
 * CTA.jsx — VIGASI Call-to-Action Section
 * Premium enterprise CTA with glassmorphism card
 */

import React from 'react';
import { BsArrowRight } from 'react-icons/bs';
import './CTA.css';

const CTA = () => {
  return (
    <section className="cta-section" aria-label="Call to action">
      <div className="cta-inner">
        <div className="cta-text">
          <p className="cta-eyebrow">Ready to Transform?</p>
          <h2 className="cta-headline">
            Start Building the Future<br />with VIGASI Today
          </h2>
          <p className="cta-subtext">
            Join 500+ enterprises leveraging VIGASI intelligence to scale
            faster, operate smarter, and lead with confidence.
          </p>
        </div>

        <div className="cta-buttons">
          <a href="#contact" className="cta-btn-primary">
            Get Started Free
            <BsArrowRight className="cta-btn-icon" aria-hidden="true" />
          </a>
          <a href="#products" className="cta-btn-outline">
            Explore Platform
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTA;
