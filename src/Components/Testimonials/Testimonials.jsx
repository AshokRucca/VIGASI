import React from 'react';
import ReviewCard from './ReviewCard';
import './Testimonials.css';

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

const Testimonials = () => {
  return (
    <section className="testimonials-section container" aria-label="Customer testimonials">
      <div className="testimonials-header">
        <p className="section-label">FEATURED REVIEWS</p>
        <div className="reviews-grid">
          {FEATURED_REVIEWS.map(review => (
            <ReviewCard key={review.id} {...review} />
          ))}
        </div>
      </div>

      <div className="testimonials-header">
        <p className="section-label">MORE REVIEWS</p>
        <div className="reviews-grid">
          {MORE_REVIEWS.map(review => (
            <ReviewCard key={review.id} {...review} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
