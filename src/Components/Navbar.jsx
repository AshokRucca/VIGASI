
import React, { useState, useEffect, useRef } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Home',         href: '#home'         },
  { label: 'About',        href: '#about'        },
  { label: 'Testimonials', href: '#testimonials', active: true },
  { label: 'Contact',      href: '#contact'      },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen]   = useState(false);
  const [scrolled, setScrolled]   = useState(false);
  const drawerRef                  = useRef(null);

  // Scroll shadow
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body when drawer is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  // Close drawer on Escape
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const close = () => setMenuOpen(false);

  return (
    <>
      {/* ── Main bar ── */}
      <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`} role="banner">

        {/* Brand */}
        <a href="#home" className="navbar__brand" onClick={close} aria-label="VIGASI home">
          <span className="navbar__brand-badge" aria-hidden="true">V</span>
          <span className="navbar__brand-name">VIGASI</span>
        </a>

        {/* Desktop links */}
        <nav className="navbar__links" aria-label="Primary navigation">
          {NAV_LINKS.map(({ label, href, active }) => (
            <a
              key={label}
              href={href}
              className={`navbar__link${active ? ' navbar__link--active' : ''}`}
            >
              {label}
              {active && <span className="navbar__link-dot" aria-hidden="true" />}
            </a>
          ))}
        </nav>

        {/* Right actions */}
        <div className="navbar__actions">
          <a href="#contact" className="navbar__btn-outline">Contact</a>
          <a href="#products" className="navbar__btn-primary">Get Started</a>

          {/* Hamburger — only visible on mobile */}
          <button
            className="navbar__hamburger"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            aria-controls="mobile-drawer"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </header>

      {/* ── Mobile drawer ── */}
      <div
        id="mobile-drawer"
        ref={drawerRef}
        className={`navbar__drawer${menuOpen ? ' navbar__drawer--open' : ''}`}
        aria-hidden={!menuOpen}
        role="dialog"
        aria-label="Mobile navigation"
      >
        {/* Drawer header */}
        <div className="navbar__drawer-header">
          <span className="navbar__brand-badge" aria-hidden="true">V</span>
          <span className="navbar__brand-name">VIGASI</span>
          <button className="navbar__drawer-close" onClick={close} aria-label="Close navigation">
            <FaTimes />
          </button>
        </div>

        {/* Links */}
        <nav className="navbar__drawer-links">
          {NAV_LINKS.map(({ label, href, active }) => (
            <a
              key={label}
              href={href}
              className={`navbar__drawer-link${active ? ' navbar__drawer-link--active' : ''}`}
              onClick={close}
            >
              <span className="navbar__drawer-link-text">{label}</span>
              {active && <span className="navbar__drawer-badge">Current</span>}
            </a>
          ))}
        </nav>

        {/* Drawer footer CTA */}
        <div className="navbar__drawer-footer">
          <a href="#products" className="navbar__btn-primary navbar__btn-primary--full" onClick={close}>
            Get Started →
          </a>
          <a href="#contact" className="navbar__btn-outline navbar__btn-outline--full" onClick={close}>
            Contact Sales
          </a>
        </div>
      </div>

      {/* Backdrop */}
      {menuOpen && (
        <div
          className="navbar__backdrop"
          onClick={close}
          aria-hidden="true"
        />
      )}
    </>
  );
};

export default Navbar;