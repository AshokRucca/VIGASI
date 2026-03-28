import React from 'react';
import './Hero.css';

const STATS = [
  { value: '500+',    label: 'Enterprise Clients' },
  { value: '4.9/5',  label: 'Average Rating' },
  { value: '98%',     label: 'Client Retention' },
  { value: '40+',    label: 'Countries Served' },
];

const Hero = () => {
  return (
    <section className="hero container" aria-label="Hero">
      <h1 className="hero-title">
        Trusted by Global <span className="hero-gradient">Enterprises</span>
      </h1>

      <p className="hero-subtitle">
        Hear from the world-class organizations that trust VIGASI to power
        their most critical operations.
      </p>

      <div className="stats-grid" aria-label="Key statistics">
        {STATS.map(({ value, label }) => (
          <div key={label} className="stat-item">
            <div className="stat-number">{value}</div>
            <div className="stat-label">{label}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Hero;
