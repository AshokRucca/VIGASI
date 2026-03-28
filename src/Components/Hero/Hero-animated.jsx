/**
 * Hero.jsx — VIGASI Hero Section with Animations
 * ─────────────────────────────────────────────────────────────────────────────
 * Premium hero section with:
 * - Scroll-triggered fade-in animations
 * - Animated counters for statistics
 * - Gradient text effects
 * 
 * Animations:
 * - Title: Fades in and slides up
 * - Subtitle: Fades in with delay
 * - Stats: Pop-in animation with staggered timing
 * - Numbers: Count-up animation when in viewport
 * ─────────────────────────────────────────────────────────────────────────────
 */

import React from 'react';
import AnimatedCounter from '../shared/AnimatedCounter';
import useScrollReveal from '../useScrollReveal';
import './Hero.css';

// ─────────────────────────────────────────────────────────────────────────────
// STATS DATA
// Edit these values to change the statistics displayed
// ─────────────────────────────────────────────────────────────────────────────
const STATS = [
  { 
    value: 500,    // End value for counter
    suffix: '+',   // Suffix after number
    label: 'Enterprise Clients',
    decimals: 0    // Number of decimal places
  },
  { 
    value: 4.9,
    suffix: '/5',
    label: 'Average Rating',
    decimals: 1 
  },
  { 
    value: 98,
    suffix: '%',
    label: 'Client Retention',
    decimals: 0 
  },
  { 
    value: 40,
    suffix: '+',
    label: 'Countries Served',
    decimals: 0 
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// HERO COMPONENT
// ─────────────────────────────────────────────────────────────────────────────
const Hero = () => {
  // Scroll reveal hooks for different sections
  const [titleRef, titleVisible] = useScrollReveal({ threshold: 0.2 });
  const [subtitleRef, subtitleVisible] = useScrollReveal({ threshold: 0.2 });
  const [statsRef, statsVisible] = useScrollReveal({ threshold: 0.1 });

  return (
    <section className="hero container" aria-label="Hero">
      
      {/* ── Title with mixed-weight typography ─── */}
      <h1
        ref={titleRef}
        className="hero-title"
        style={{
          opacity:    titleVisible ? 1 : 0,
          transform:  titleVisible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'opacity 0.8s ease, transform 0.8s ease',
        }}
      >
        <span className="hero-title__sm">Trusted</span>{' '}
        <span className="hero-title__sm">by</span>{' '}
        <span className="hero-title__lg">Global</span>{' '}
        <span className="hero-gradient">Enterprises</span>
      </h1>

      {/* ── Subtitle with delayed fade-in ─── */}
      <p
        ref={subtitleRef}
        className="hero-subtitle"
        style={{
          opacity:    subtitleVisible ? 1 : 0,
          transform:  subtitleVisible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s',
        }}
      >
        Discover how world-class organizations leverage VIGASI intelligence
        to power their most critical operations.
      </p>

      {/* ── Stats Grid with pop-in animation ────────────────────────────── */}
      <div 
        ref={statsRef}
        className="stats-grid" 
        aria-label="Key statistics"
      >
        {STATS.map(({ value, suffix, label, decimals }, index) => (
          <div 
            key={label} 
            className="stat-item"
            style={{
              opacity: statsVisible ? 1 : 0,
              transform: statsVisible ? 'scale(1)' : 'scale(0.9)',
              transition: `opacity 0.6s ease ${0.3 + index * 0.1}s, transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) ${0.3 + index * 0.1}s`
            }}
          >
            {/* Animated Number Counter */}
            <div className="stat-number">
              <AnimatedCounter 
                endValue={value}
                suffix={suffix}
                decimals={decimals}
                duration={1800}
              />
            </div>
            
            {/* Stat Label */}
            <div className="stat-label">{label}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Hero;
