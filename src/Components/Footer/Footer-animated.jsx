import React from 'react';import {
  BsLinkedin,
  BsTwitterX,
  BsGlobe,
  BsEnvelopeFill,
  BsTelephoneFill,
  BsGeoAltFill,
} from 'react-icons/bs';
import useScrollReveal from '../useScrollReveal';
import './Footer.css';

// ─────────────────────────────────────────────────────────────────────────────
// FOOTER DATA
// Edit these arrays to change footer content
// ─────────────────────────────────────────────────────────────────────────────
const COMPANY_LINKS  = ['About Us', 'Careers', 'Partners', 'Testimonials'];
const SOLUTION_LINKS = ['Finance Platform', 'IT Services', 'Medical Consultation', 'Semiconductor Tech'];
const SUPPORT_LINKS  = ['Contact Us', 'Documentation', 'Privacy Policy', 'Terms of Service'];

const SOCIAL_LINKS = [
  { icon: BsLinkedin, label: 'LinkedIn', href: '#linkedin' },
  { icon: BsTwitterX, label: 'Twitter / X', href: '#twitter' },
  { icon: BsGlobe, label: 'Website', href: '#website' }
];

// ─────────────────────────────────────────────────────────────────────────────
// FOOTER COMPONENT
// ─────────────────────────────────────────────────────────────────────────────
const Footer = () => {
  // Scroll reveal hooks for different sections
  const [brandRef, brandVisible] = useScrollReveal({ threshold: 0.2 });
  const [gridRef, gridVisible] = useScrollReveal({ threshold: 0.1 });
  const [contactRef, contactVisible] = useScrollReveal({ threshold: 0.2 });
  const [bottomRef, bottomVisible] = useScrollReveal({ threshold: 0.3 });

  return (
    <footer className="footer" aria-label="Site footer">
      <div className="footer__inner">
        
        {/* ═════════════════════════════════════════════════════════════════
            MAIN GRID
            ═════════════════════════════════════════════════════════════════ */}
        <div ref={gridRef} className="footer__grid">

          {/* ── Brand Column with Animation ─────────────────────────────── */}
          <div 
            ref={brandRef}
            className="footer__brand-col"
            style={{
              opacity: brandVisible ? 1 : 0,
              transform: brandVisible ? 'translateY(0)' : 'translateY(30px)',
              transition: 'opacity 0.7s ease, transform 0.7s ease'
            }}
          >
            {/* Logo */}
            <div className="footer__logo">
              <span className="footer__logo-icon" aria-hidden="true" />
              <span className="footer__logo-name">VIGASI</span>
            </div>

            {/* Tagline */}
            <p className="footer__tagline">
              Building the future of intelligent finance and technology.
              VIGASI powers enterprises across Finance, IT, Medical, and
              Semiconductor industries.
            </p>

            {/* Social Links */}
            <div className="footer__social" aria-label="Social media links">
              {SOCIAL_LINKS.map(({ icon: Icon, label, href }, index) => (
                <a 
                  key={label}
                  href={href} 
                  className="footer__social-link" 
                  aria-label={label}
                  style={{
                    opacity: brandVisible ? 1 : 0,
                    transform: brandVisible ? 'scale(1)' : 'scale(0.8)',
                    transition: `opacity 0.5s ease ${0.3 + index * 0.1}s, transform 0.5s ease ${0.3 + index * 0.1}s`
                  }}
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* ── Company Column ──────────────────────────────────────────── */}
          <div 
            className="footer__link-col"
            style={{
              opacity: gridVisible ? 1 : 0,
              transform: gridVisible ? 'translateY(0)' : 'translateY(30px)',
              transition: 'opacity 0.7s ease 0.1s, transform 0.7s ease 0.1s'
            }}
          >
            <h6 className="footer__col-title">Company</h6>
            <ul className="footer__links" role="list">
              {COMPANY_LINKS.map(link => (
                <li key={link}>
                  <a href="#" className="footer__link">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Solutions Column ────────────────────────────────────────── */}
          <div 
            className="footer__link-col"
            style={{
              opacity: gridVisible ? 1 : 0,
              transform: gridVisible ? 'translateY(0)' : 'translateY(30px)',
              transition: 'opacity 0.7s ease 0.2s, transform 0.7s ease 0.2s'
            }}
          >
            <h6 className="footer__col-title">Solutions</h6>
            <ul className="footer__links" role="list">
              {SOLUTION_LINKS.map(link => (
                <li key={link}>
                  <a href="#" className="footer__link">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Support Column ──────────────────────────────────────────── */}
          <div 
            className="footer__link-col"
            style={{
              opacity: gridVisible ? 1 : 0,
              transform: gridVisible ? 'translateY(0)' : 'translateY(30px)',
              transition: 'opacity 0.7s ease 0.3s, transform 0.7s ease 0.3s'
            }}
          >
            <h6 className="footer__col-title">Support</h6>
            <ul className="footer__links" role="list">
              {SUPPORT_LINKS.map(link => (
                <li key={link}>
                  <a href="#" className="footer__link">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ── Divider ─────────────────────────────────────────────────── */}
        <div className="footer__divider" aria-hidden="true" />

        {/* ═════════════════════════════════════════════════════════════════
            CONTACT INFORMATION
            ═════════════════════════════════════════════════════════════════ */}
        <div 
          ref={contactRef}
          className="footer__contact" 
          aria-label="Contact information"
          style={{
            opacity: contactVisible ? 1 : 0,
            transform: contactVisible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 0.7s ease, transform 0.7s ease'
          }}
        >
          {/* Email */}
          <div className="footer__contact-item">
            <BsEnvelopeFill className="footer__contact-icon" aria-hidden="true" />
            <span>contact@vigasi.com</span>
          </div>

          {/* Phone */}
          <div className="footer__contact-item">
            <BsTelephoneFill className="footer__contact-icon" aria-hidden="true" />
            <span>+1 (800) VIGASI-0</span>
          </div>

          {/* Location */}
          <div className="footer__contact-item">
            <BsGeoAltFill className="footer__contact-icon" aria-hidden="true" />
            <span>Global Headquarters</span>
          </div>
        </div>

        {/* ── Divider ─────────────────────────────────────────────────── */}
        <div className="footer__divider" aria-hidden="true" />

        {/* ═════════════════════════════════════════════════════════════════
            BOTTOM BAR
            ═════════════════════════════════════════════════════════════════ */}
        <div 
          ref={bottomRef}
          className="footer__bottom"
          style={{
            opacity: bottomVisible ? 1 : 0,
            transition: 'opacity 0.8s ease 0.2s'
          }}
        >
          {/* Copyright */}
          <span className="footer__copyright">
            © 2026 VIGASI Corporation. All rights reserved.
          </span>

          {/* Tagline */}
          <span className="footer__bottom-tagline">
            Super Intelligence · Visionary Growth · Technology Driven Future
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
