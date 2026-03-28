import React from 'react';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';
import './ReviewCard.css';

const ReviewCard = ({ quote, rating, authorName, authorRole, categoryTag }) => {
  return (
    <article className="review-card" aria-label={`Review by ${authorName}`}>
      <FaQuoteLeft className="review-card__quote" aria-hidden="true" />

      <div className="stars" role="img" aria-label={`${rating} out of 5 stars`}>
        {[...Array(rating)].map((_, i) => (
          <FaStar key={i} />
        ))}
      </div>

      <p className="review-text">"{quote}"</p>

      <div className="reviewer-info">
        <div className="reviewer-avatar" aria-hidden="true">
          <span className="avatar-initial">{authorName.charAt(0)}</span>
        </div>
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
