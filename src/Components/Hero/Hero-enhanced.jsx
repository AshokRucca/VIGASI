/**
 * Hero-enhanced.jsx — VIGASI Hero Section (Enhanced & Mobile-Optimized)
 * ─────────────────────────────────────────────────────────────────────────────
 * Exact implementation matching design specs:
 * - Title: 72px (desktop) → 36px (mobile)
 * - Subtitle: 18px (desktop) → 15px (mobile)
 * - Stats: Fully responsive grid with smooth scaling
 * - Enhanced hover: Card lifts + glow effect
 * ─────────────────────────────────────────────────────────────────────────────
 */

import React from 'react';
import AnimatedCounter from '../shared/AnimatedCounter';
import useScrollReveal from '../useScrollReveal';
import './Hero-enhanced.css';

const STATS = [
  { 
    value: 500,
    suffix: '+',
    label: 'Enterprise Clients',
    decimals: 0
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
    label: 'Would Recommend',
    decimals: 0 
  },
  { 
    value: 40,
    suffix: '+',
    label: 'Countries Served',
    decimals: 0 
  },
];

const Hero = () => {
  const [titleRef, titleVisible] = useScrollReveal({ threshold: 0.2 });
  const [subtitleRef, subtitleVisible] = useScrollReveal({ threshold: 0.2 });
  const [statsRef, statsVisible] = useScrollReveal({ threshold: 0.1 });

  return (
    <section className="hero-enhanced" aria-label="Hero section">
      <div className="hero-enhanced__container">
        
        {/* ── Badge Label ──────────────────────────────────────────── */}
        <div 
          className="hero-enhanced__badge"
          style={{
            opacity: titleVisible ? 1 : 0,
            transform: titleVisible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 0.6s ease, transform 0.6s ease'
          }}
        >
          Client Testimonials
        </div>

        {/* ── Main Title ───────────────────────────────────────────── */}
        <h1
          ref={titleRef}
          className="hero-enhanced__title"
          style={{
            opacity: titleVisible ? 1 : 0,
            transform: titleVisible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'opacity 0.8s ease 0.1s, transform 0.8s ease 0.1s',
          }}
        >
          <span className="hero-enhanced__title-regular">Trusted by</span>{' '}
          <span className="hero-enhanced__title-regular">Global</span>{' '}
          <span className="hero-enhanced__title-gradient">Enterprises</span>
        </h1>

        {/* ── Subtitle ─────────────────────────────────────────────── */}
        <p
          ref={subtitleRef}
          className="hero-enhanced__subtitle"
          style={{
            opacity: subtitleVisible ? 1 : 0,
            transform: subtitleVisible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'opacity 0.8s ease 0.3s, transform 0.8s ease 0.3s',
          }}
        >
          Hear from the world-class organizations that trust VIGASI to power<br className="hero-enhanced__br" />
          their most critical operations.
        </p>

        {/* ── Stats Grid ───────────────────────────────────────────── */}
        <div 
          ref={statsRef}
          className="hero-enhanced__stats" 
          aria-label="Key statistics"
        >
          {STATS.map(({ value, suffix, label, decimals }, index) => (
            <div 
              key={label} 
              className="hero-enhanced__stat-card"
              style={{
                opacity: statsVisible ? 1 : 0,
                transform: statsVisible ? 'scale(1) translateY(0)' : 'scale(0.9) translateY(20px)',
                transition: `opacity 0.6s ease ${0.4 + index * 0.1}s, transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) ${0.4 + index * 0.1}s`
              }}
            >
              <div className="hero-enhanced__stat-number">
                <AnimatedCounter 
                  endValue={value}
                  suffix={suffix}
                  decimals={decimals}
                  duration={1800}
                />
              </div>
              <div className="hero-enhanced__stat-label">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
