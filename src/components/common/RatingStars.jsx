import React from 'react';
import { Star } from 'lucide-react';
import { toBengaliDigits } from '../../utils/format';

export default function RatingStars({ rating = 0, count, size = 14 }) {
  const rounded = Math.round(rating);
  return (
    <span className="product-rating-row" aria-label={`রেটিং ${rating} / ৫`}>
      <span className="stars-inline">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={size}
            fill={star <= rounded ? '#f59e0b' : 'none'}
            stroke={star <= rounded ? '#f59e0b' : '#cbd5e1'}
          />
        ))}
      </span>
      <span style={{ fontWeight: 600, color: 'var(--color-text)' }}>
        {toBengaliDigits(Number(rating).toFixed(1))}
      </span>
      {typeof count === 'number' && (
        <span>({toBengaliDigits(count)})</span>
      )}
    </span>
  );
}
