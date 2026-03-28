/**
 * Testimonials.jsx — VIGASI Testimonials Section with Animations
 * ─────────────────────────────────────────────────────────────────────────────
 * Complete testimonials section with:
 * - Animated section labels
 * - Staggered card animations in grids
 * - Featured reviews (3 cards)
 * - More reviews (9 cards)
 * 
 * Animations:
 * - Section labels slide in from left
 * - Cards fade in with staggered delays (100ms apart)
 * - All animations trigger on scroll
 * ─────────────────────────────────────────────────────────────────────────────
 */

import React from 'react';
import ReviewCard from '../shared/ReviewCard-enhanced';
import useScrollReveal from '../../useScrollReveal';
import './Testimonials.css';

// ─────────────────────────────────────────────────────────────────────────────
// REVIEWS DATA
// Edit these arrays to change the testimonial content
// ─────────────────────────────────────────────────────────────────────────────

const FEATURED_REVIEWS = [
  {
    id: 1,
    quote: "VIGASI transformed how we manage our financial operations. The AI-driven insights reduced our processing time by 60% and identified risks we never knew existed.",
    rating: 5,
    authorName: "Sarah Chen",
    authorRole: "CFO, Meridian Capital",
    categoryTag: "Finance"
  },
  {
    id: 2,
    quote: "The semiconductor analytics platform is unmatched. We cut our validation cycles from weeks to days, and the predictive maintenance alerts have saved us millions.",
    rating: 5,
    authorName: "Dr. James Wilson",
    authorRole: "VP Engineering, Nexus Systems",
    categoryTag: "Technology"
  },
  {
    id: 3,
    quote: "Finally, a medical consultation platform that understands our workflow. Patient data integration was seamless, and the diagnostic assistance is remarkably accurate.",
    rating: 5,
    authorName: "Dr. Emily Rodriguez",
    authorRole: "Chief Medical Officer, Apex Medical",
    categoryTag: "Healthcare"
  }
];

const MORE_REVIEWS = [
  {
    id: 4,
    quote: "Our IT infrastructure has never been more secure or efficient. VIGASI's team handled the migration with zero downtime.",
    rating: 5,
    authorName: "Michael Park",
    authorRole: "CTO, Vertex Tech",
    categoryTag: "IT Services"
  },
  {
    id: 5,
    quote: "The quantum labs partnership delivered breakthrough results in our research pipeline. Truly visionary technology.",
    rating: 5,
    authorName: "Dr. Lisa Chang",
    authorRole: "Director, Quantum Labs",
    categoryTag: "Technology"
  },
  {
    id: 6,
    quote: "Implementation was smooth, and the ROI was evident within the first quarter. Our board is extremely satisfied.",
    rating: 5,
    authorName: "Robert Taylor",
    authorRole: "CEO, Atlas Industries",
    categoryTag: "Finance"
  },
  {
    id: 7,
    quote: "The healthcare compliance features gave us complete peace of mind. HIPAA and FDA requirements are automatically handled.",
    rating: 5,
    authorName: "Amanda Foster",
    authorRole: "Compliance Director, MedCore",
    categoryTag: "Healthcare"
  },
  {
    id: 8,
    quote: "Data-driven decision making at its finest. VIGASI's analytics transformed how our leadership team strategizes.",
    rating: 5,
    authorName: "David Kim",
    authorRole: "COO, GlobalTrade Inc",
    categoryTag: "Finance"
  },
  {
    id: 9,
    quote: "The semiconductor yield optimization exceeded all expectations. A true partner in innovation.",
    rating: 5,
    authorName: "Dr. Hans Mueller",
    authorRole: "Head of R&D, ChipTech",
    categoryTag: "Technology"
  }
];

// ─────────────────────────────────────────────────────────────────────────────
// SECTION LABEL COMPONENT
// Animated label that slides in from the left
// ─────────────────────────────────────────────────────────────────────────────
const SectionLabel = ({ children }) => {
  const [ref, visible] = useScrollReveal({ threshold: 0.3 });

  return (
    <p 
      ref={ref}
      className="section-label"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateX(0)' : 'translateX(-30px)',
        transition: 'opacity 0.6s ease, transform 0.6s ease'
      }}
    >
      {children}
    </p>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// TESTIMONIALS COMPONENT
// ─────────────────────────────────────────────────────────────────────────────
const Testimonials = () => {
  return (
    <section className="testimonials-section container" aria-label="Customer testimonials">
      
      {/* ═════════════════════════════════════════════════════════════════
          FEATURED REVIEWS SECTION
          3 cards with 100ms stagger delay
          ═════════════════════════════════════════════════════════════════ */}
      <div className="testimonials-header">
        <SectionLabel>FEATURED REVIEWS</SectionLabel>
        <div className="reviews-grid">
          {FEATURED_REVIEWS.map((review, index) => (
            <ReviewCard 
              key={review.id} 
              {...review}
              delay={index * 100} // Stagger: 0ms, 100ms, 200ms
            />
          ))}
        </div>
      </div>

      {/* ═════════════════════════════════════════════════════════════════
          MORE REVIEWS SECTION
          9 cards with 80ms stagger delay
          ═════════════════════════════════════════════════════════════════ */}
      <div className="testimonials-header">
        <SectionLabel>MORE REVIEWS</SectionLabel>
        <div className="reviews-grid">
          {MORE_REVIEWS.map((review, index) => (
            <ReviewCard 
              key={review.id} 
              {...review}
              delay={index * 80} // Stagger: 0ms, 80ms, 160ms, ...
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
