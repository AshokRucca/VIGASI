import React from 'react';
import {
  BsLinkedin,
  BsTwitterX,
  BsGlobe,
  BsEnvelopeFill,
  BsTelephoneFill,
  BsGeoAltFill,
} from 'react-icons/bs';
import './Footer.css';

// ── Column data ────────────────────────────────────────────────────────────────
const COMPANY_LINKS  = ['About Us', 'Careers', 'Partners', 'Testimonials'];
const SOLUTION_LINKS = ['Finance Platform', 'IT Services', 'Medical Consultation', 'Semiconductor Tech'];
const SUPPORT_LINKS  = ['Contact Us', 'Documentation', 'Privacy Policy', 'Terms of Service'];

// ── Footer ─────────────────────────────────────────────────────────────────────
// navHeight: height in px of your fixed Navbar (default 72).
// Pass the prop if your Navbar is a different height.
const Footer = ({ navHeight = 72 }) => (
  <footer
    className="footer"
    aria-label="Site footer"
    style={{ '--footer-nav-height': `${navHeight}px` }}
  >
    <div className="footer__glow" aria-hidden="true" />

    <div className="footer__inner">

      {/* ── Grid ── */}
      <div className="footer__grid">

        {/* Brand */}
        <div className="footer__brand-col">
          <div className="footer__logo">
            <span className="footer__logo-badge" aria-hidden="true">V</span>
            <span className="footer__logo-name">VIGASI</span>
          </div>

          <p className="footer__tagline">
            Building the future of intelligent finance and technology.
            VIGASI powers enterprises across Finance, IT, Medical, and
            Semiconductor industries.
          </p>

          <div className="footer__social" aria-label="Social media links">
            <a href="#" className="footer__social-link" aria-label="LinkedIn">
              <BsLinkedin />
            </a>
            <a href="#" className="footer__social-link" aria-label="Twitter / X">
              <BsTwitterX />
            </a>
            <a href="#" className="footer__social-link" aria-label="Website">
              <BsGlobe />
            </a>
          </div>
        </div>

        {/* Company */}
        <div className="footer__link-col">
          <h6 className="footer__col-title">Company</h6>
          <ul className="footer__links" role="list">
            {COMPANY_LINKS.map(l => (
              <li key={l}><a href="#" className="footer__link">{l}</a></li>
            ))}
          </ul>
        </div>

        {/* Solutions */}
        <div className="footer__link-col">
          <h6 className="footer__col-title">Solutions</h6>
          <ul className="footer__links" role="list">
            {SOLUTION_LINKS.map(l => (
              <li key={l}><a href="#" className="footer__link">{l}</a></li>
            ))}
          </ul>
        </div>

        {/* Support */}
        <div className="footer__link-col">
          <h6 className="footer__col-title">Support</h6>
          <ul className="footer__links" role="list">
            {SUPPORT_LINKS.map(l => (
              <li key={l}><a href="#" className="footer__link">{l}</a></li>
            ))}
          </ul>
        </div>

      </div>

      {/* ── Divider ── */}
      <div className="footer__divider" aria-hidden="true" />

      {/* ── Contact ── */}
      <div className="footer__contact" aria-label="Contact information">
        <div className="footer__contact-item">
          <BsEnvelopeFill className="footer__contact-icon" aria-hidden="true" />
          <span>contact@vigasi.com</span>
        </div>
        <div className="footer__contact-item">
          <BsTelephoneFill className="footer__contact-icon" aria-hidden="true" />
          <span>+1 (800) VIGASI-0</span>
        </div>
        <div className="footer__contact-item">
          <BsGeoAltFill className="footer__contact-icon" aria-hidden="true" />
          <span>Global Headquarters</span>
        </div>
      </div>

      {/* ── Divider ── */}
      <div className="footer__divider" aria-hidden="true" />

      {/* ── Bottom bar ── */}
      <div className="footer__bottom">
        <span className="footer__copyright">
          © 2026 VIGASI Corporation. All rights reserved.
        </span>
        <span className="footer__bottom-tagline">
          Super Intelligence · Visionary Growth · Technology Driven Future
        </span>
      </div>

    </div>
  </footer>
);

export default Footer;