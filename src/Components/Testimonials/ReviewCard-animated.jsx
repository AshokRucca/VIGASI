import React from 'react';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';
import useScrollReveal from '../useScrollReveal';
import './ReviewCard.css';

/**
 * ReviewCard Component
 * 
 * @param {Object} props
 * @param {string} props.quote - The review text
 * @param {number} props.rating - Star rating (1-5)
 * @param {string} props.authorName - Reviewer's name
 * @param {string} props.authorRole - Reviewer's job title
 * @param {string} props.categoryTag - Industry category
 * @param {number} [props.delay=0] - Animation delay in milliseconds (for staggering)
 */
const ReviewCard = ({ 
  quote, 
  rating, 
  authorName, 
  authorRole, 
  categoryTag,
  delay = 0 
}) => {
  // Scroll reveal hook - triggers animation when card enters viewport
  const [ref, visible] = useScrollReveal({ threshold: 0.15 });

  return (
    <article 
      ref={ref}
      className="review-card" 
      aria-label={`Review by ${authorName}`}
      style={{
        // Animation styles - applied when visible
        opacity: visible ? 1 : 0,
        transform: visible 
          ? 'translateY(0) scale(1)' 
          : 'translateY(40px) scale(0.95)',
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s cubic-bezier(0.34, 1.2, 0.64, 1) ${delay}ms`
      }}
    >
      {/* Quote Icon */}
      <FaQuoteLeft className="review-card__quote" aria-hidden="true" />

      {/* Star Rating */}
      <div className="stars" role="img" aria-label={`${rating} out of 5 stars`}>
        {[...Array(rating)].map((_, i) => (
          <FaStar key={i} />
        ))}
      </div>

      {/* Review Text */}
      <p className="review-text">"{quote}"</p>

      {/* Reviewer Information */}
      <div className="reviewer-info">
        {/* Avatar with Initial */}
        <div className="reviewer-avatar" aria-hidden="true">
          <span className="avatar-initial">{authorName.charAt(0)}</span>
        </div>
        
        {/* Reviewer Details */}
        <div className="reviewer-details">
          <h4 className="reviewer-name">{authorName}</h4>
          <p className="reviewer-role">{authorRole}</p>
          <span className="industry-tag">{categoryTag}</span>
        </div>
      </div>
    </article>
  );
};

export default ReviewCard;
