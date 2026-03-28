import React from 'react';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Home',         href: '#home' },
  { label: 'About',        href: '#about' },
  { label: 'Testimonials', href: '#testimonials', active: true },
  { label: 'Contact',      href: '#contact' },
];

const Navbar = () => {
  return (
    <header className="navbar" role="banner">
      <a href="#home" className="navbar__brand" aria-label="VIGASI home">
        <span className="navbar__logo-icon" aria-hidden="true" />
        <span className="navbar__brand-name">VIGASI</span>
      </a>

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

      <div className="navbar__actions">
        <a href="#get-started" className="navbar__btn-primary">Get Started</a>
      </div>
    </header>
  );
};

export default Navbar;
