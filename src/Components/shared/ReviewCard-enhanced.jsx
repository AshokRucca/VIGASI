/**
 * ReviewCard-enhanced.jsx — VIGASI Review Card (Enhanced)
 * ─────────────────────────────────────────────────────────────────────────────
 * Premium review card with:
 * - Enhanced hover: Card lifts + glows
 * - Perfect mobile responsiveness
 * - Smooth scroll animations
 * ─────────────────────────────────────────────────────────────────────────────
 */

import React from 'react';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';
import useScrollReveal from '../useScrollReveal';
import './ReviewCard-enhanced.css';

/**
 * @param {Object} props
 * @param {string} props.quote - Review text
 * @param {number} props.rating - Star rating (1-5)
 * @param {string} props.authorName - Reviewer's name
 * @param {string} props.authorRole - Reviewer's job title
 * @param {string} props.categoryTag - Industry category
 * @param {number} [props.delay=0] - Animation delay in ms
 */
const ReviewCard = ({ 
  quote, 
  rating, 
  authorName, 
  authorRole, 
  categoryTag,
  delay = 0 
}) => {
  const [ref, visible] = useScrollReveal({ threshold: 0.15 });

  return (
    <article 
      ref={ref}
      className="review-card-enhanced" 
      aria-label={`Review by ${authorName}`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible 
          ? 'translateY(0) scale(1)' 
          : 'translateY(40px) scale(0.96)',
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s cubic-bezier(0.34, 1.2, 0.64, 1) ${delay}ms`
      }}
    >
      {/* Quote Icon */}
      <FaQuoteLeft className="review-card-enhanced__quote" aria-hidden="true" />

      {/* Star Rating */}
      <div className="review-card-enhanced__stars" role="img" aria-label={`${rating} out of 5 stars`}>
        {[...Array(rating)].map((_, i) => (
          <FaStar key={i} />
        ))}
      </div>

      {/* Review Text */}
      <p className="review-card-enhanced__text">"{quote}"</p>

      {/* Reviewer Info */}
      <div className="review-card-enhanced__info">
        <div className="review-card-enhanced__avatar" aria-hidden="true">
          <span className="review-card-enhanced__initial">
            {authorName.charAt(0)}
          </span>
        </div>
        
        <div className="review-card-enhanced__details">
          <h4 className="review-card-enhanced__name">{authorName}</h4>
          <p className="review-card-enhanced__role">{authorRole}</p>
          <span className="review-card-enhanced__tag">{categoryTag}</span>
        </div>
      </div>
    </article>
  );
};

export default ReviewCard;
