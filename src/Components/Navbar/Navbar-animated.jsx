/**
 * Navbar-animated.jsx — VIGASI Navigation with Animations
 * Premium navigation bar with:
 * - Slide-down animation on page load
 * - Scroll-triggered background opacity change
 * - Minimal, premium links (Home, About, Testimonials, Contact)
 */

import React, { useState, useEffect } from 'react';
import './Navbar-animated.css';

const NAV_LINKS = [
  { label: 'Home',         href: '#home' },
  { label: 'About',        href: '#about' },
  { label: 'Testimonials', href: '#testimonials', active: true },
  { label: 'Contact',      href: '#contact' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted]   = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}
      role="banner"
      style={{
        opacity:   mounted ? 1 : 0,
        transform: mounted ? 'translateY(0)' : 'translateY(-100%)',
        transition: 'opacity 0.6s ease, transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      {/* Brand Logo */}
      <a href="#home" className="navbar__brand" aria-label="VIGASI home">
        <span className="navbar__logo-icon" aria-hidden="true" />
        <span className="navbar__brand-name">VIGASI</span>
      </a>

      {/* Desktop Navigation Links */}
      <nav className="navbar__links" aria-label="Primary navigation">
        {NAV_LINKS.map(({ label, href, active }) => (
          <a
            key={label}
            href={href}
            className={`navbar__link${active ? ' navbar__link--active' : ''}`}
          >
            {label}
          </a>
        ))}
      </nav>

      {/* CTA */}
      <div className="navbar__actions">
        <a href="#get-started" className="navbar__btn-primary">Get Started</a>
      </div>
    </header>
  );
};

export default Navbar;
