/**
 * CTA-enhanced.jsx — VIGASI Call-to-Action (Enhanced)
 * ─────────────────────────────────────────────────────────────────────────────
 * Premium CTA matching exact design specs:
 * - Title: 48px (desktop) → 28px (mobile)
 * - Subtitle: 17px (desktop) → 15px (mobile)
 * - Enhanced glassmorphism with hover glow
 * - Perfect mobile responsiveness
 * ─────────────────────────────────────────────────────────────────────────────
 */

import React from 'react';
import { BsArrowRight } from 'react-icons/bs';
import useScrollReveal from '../useScrollReveal';
import './CTA-enhanced.css';

const CTA = () => {
  const [ref, visible] = useScrollReveal({ threshold: 0.2 });

  return (
    <section className="cta-enhanced" aria-label="Call to action">
      <div className="cta-enhanced__container">
        <div 
          ref={ref}
          className="cta-enhanced__card"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0) scale(1)' : 'translateY(40px) scale(0.98)',
            transition: 'opacity 0.8s ease, transform 0.8s cubic-bezier(0.34, 1.2, 0.64, 1)'
          }}
        >
          <div className="cta-enhanced__content">
            {/* Text Content */}
            <div className="cta-enhanced__text">
              <p className="cta-enhanced__eyebrow">Ready to Transform?</p>
              <h2 className="cta-enhanced__headline">
                Ready to Transform<br className="cta-enhanced__br" /> Your Business?
              </h2>
              <p className="cta-enhanced__subtext">
                Join hundreds of enterprises powered by VIGASI intelligence.
              </p>
            </div>

            {/* Buttons */}
            <div className="cta-enhanced__buttons">
              <a href="#contact" className="cta-enhanced__btn-primary">
                Contact Us
                <BsArrowRight className="cta-enhanced__btn-icon" aria-hidden="true" />
              </a>
              <a href="#products" className="cta-enhanced__btn-outline">
                Explore Products
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
