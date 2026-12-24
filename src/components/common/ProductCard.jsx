import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, GitCompareArrows, ShoppingBag } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import {
  formatTaka,
  calcDiscountPercent,
  toBengaliDigits,
} from '../../utils/format';
import { getCategoryName } from '../../data/categories';
import RatingStars from './RatingStars';
import ProductImage from './ProductImage';

export default function ProductCard({ product, showFlashBar = false }) {
  const {
    addToCart,
    wishlist,
    toggleWishlist,
    compareIds,
    toggleCompare,
  } = useStore();

  const isWished = wishlist.includes(product.id);
  const isCompared = compareIds.includes(product.id);
  const discount = calcDiscountPercent(product.price, product.originalPrice);
  const outOfStock = product.stock <= 0;

  return (
    <article className="product-card fade-up">
      <div className="product-card-media">
        <Link to={`/product/${product.id}`} aria-label={product.name}>
          <ProductImage
            src={product.images?.[0]}
            alt={product.name}
            className="product-card-img"
          />
        </Link>

        <div className="product-card-badges">
          {discount > 0 && (
            <span className="badge badge-sale">
              -{toBengaliDigits(discount)}%
            </span>
          )}
          {outOfStock && (
            <span className="badge badge-neutral">স্টক শেষ</span>
          )}
          {!outOfStock && product.isBestSeller && !showFlashBar && (
            <span className="badge badge-warning">বেস্ট সেলার</span>
          )}
        </div>

        <div className="product-card-quick">
          <button
            type="button"
            className={`quick-action-btn ${isWished ? 'active-wish' : ''}`}
            onClick={() => toggleWishlist(product.id)}
            title={isWished ? 'উইশলিস্ট থেকে সরান' : 'উইশলিস্টে যোগ করুন'}
            aria-label="উইশলিস্ট টগল"
          >
            <Heart size={16} fill={isWished ? 'currentColor' : 'none'} />
          </button>
          <button
            type="button"
            className={`quick-action-btn ${isCompared ? 'active-compare' : ''}`}
            onClick={() => toggleCompare(product.id)}
            title={isCompared ? 'তুলনা থেকে সরান' : 'তুলনায় যোগ করুন'}
            aria-label="তুলনা টগল"
          >
            <GitCompareArrows size={16} />
          </button>
        </div>
      </div>

      <div className="product-card-body">
        <div className="product-card-meta">
          <span>{getCategoryName(product.category)}</span>
          <span>{product.brand}</span>
        </div>

        <Link to={`/product/${product.id}`} className="product-card-title">
          {product.name}
        </Link>

        <RatingStars rating={product.rating} count={product.reviewCount} />

        <div className="product-price-row">
          <span className="price-current">{formatTaka(product.price)}</span>
          {product.originalPrice > product.price && (
            <span className="price-original">
              {formatTaka(product.originalPrice)}
            </span>
          )}
        </div>

        {showFlashBar && (
          <div className="flash-progress-wrap">
            <div className="flash-progress-track">
              <div
                className="flash-progress-fill"
                style={{ width: `${product.flashSoldPercent || 70}%` }}
              />
            </div>
            <div className="flash-progress-label">
              বিক্রি হয়েছে {toBengaliDigits(product.flashSoldPercent || 70)}%
            </div>
          </div>
        )}

        <div className="product-card-footer">
          <button
            type="button"
            className="btn btn-primary btn-sm btn-full"
            disabled={outOfStock}
            onClick={() => addToCart(product, 1, false)}
          >
            <ShoppingBag size={15} />
            {outOfStock ? 'স্টক নেই' : 'কার্টে যোগ করুন'}
          </button>
        </div>
      </div>
    </article>
  );
}
