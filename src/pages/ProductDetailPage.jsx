import React, { useState, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  Zap,
  Heart,
  GitCompareArrows,
  Truck,
  ShieldCheck,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Star,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { getCategoryName } from '../data/categories';
import {
  formatTaka,
  calcDiscountPercent,
  toBengaliDigits,
} from '../utils/format';
import RatingStars from '../components/common/RatingStars';
import ProductCard from '../components/common/ProductCard';
import ProductImage from '../components/common/ProductImage';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    products,
    addToCart,
    wishlist,
    toggleWishlist,
    compareIds,
    toggleCompare,
    addProductReview,
    currentUser,
  } = useStore();

  const product = products.find((p) => p.id === id);

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('desc');
  const [reviewName, setReviewName] = useState(currentUser?.name || '');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  React.useEffect(() => {
    setSelectedImage(0);
    setQuantity(1);
    setActiveTab('desc');
  }, [id]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return products
      .filter((p) => p.category === product.category && p.id !== product.id)
      .slice(0, 4);
  }, [product, products]);

  if (!product) {
    return (
      <div className="container" style={{ padding: '48px 16px' }}>
        <div className="empty-state">
          <h2>পণ্যটি পাওয়া যায়নি</h2>
          <p>দুঃখিত, আপনি যে পণ্যটি খুঁজছেন তা সরানো হয়েছে অথবা লিংকটি সঠিক নয়।</p>
          <Link to="/shop" className="btn btn-primary">
            শপে ফিরে যান
          </Link>
        </div>
      </div>
    );
  }

  const discount = calcDiscountPercent(product.price, product.originalPrice);
  const savings = Math.max(0, (product.originalPrice || product.price) - product.price);
  const isWished = wishlist.includes(product.id);
  const isCompared = compareIds.includes(product.id);
  const outOfStock = product.stock <= 0;
  const lowStock = product.stock > 0 && product.stock <= 10;

  const handleBuyNow = () => {
    if (addToCart(product, quantity, false)) {
      navigate('/checkout');
    }
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;
    addProductReview(product.id, {
      user: reviewName || currentUser?.name || 'সম্মানিত গ্রাহক',
      rating: reviewRating,
      comment: reviewComment,
    });
    setReviewComment('');
    setReviewRating(5);
  };

  return (
    <div className="container" style={{ paddingTop: 22, paddingBottom: 56 }}>
      <nav className="breadcrumb" aria-label="ব্রেডক্রাম্ব">
        <Link to="/">হোম</Link>
        <span>/</span>
        <Link to={`/shop?category=${product.category}`}>
          {getCategoryName(product.category)}
        </Link>
        <span>/</span>
        <span className="breadcrumb-current">{product.name}</span>
      </nav>

      {/* Main Product Panel */}
      <div className="detail-grid fade-up">
        {/* Image Gallery */}
        <div>
          <div className="gallery-main">
            <ProductImage
              src={product.images?.[selectedImage] || product.images?.[0]}
              alt={product.name}
            />
            {discount > 0 && (
              <span
                className="badge badge-sale"
                style={{ position: 'absolute', top: 14, left: 14, fontSize: 13 }}
              >
                -{toBengaliDigits(discount)}% ছাড়
              </span>
            )}
          </div>

          {product.images?.length > 1 && (
            <div className="gallery-thumbs">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`gallery-thumb ${idx === selectedImage ? 'active' : ''}`}
                  onClick={() => setSelectedImage(idx)}
                  aria-label={`ছবি ${idx + 1}`}
                >
                  <ProductImage src={img} alt={`${product.name} - ${idx + 1}`} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="detail-info">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span className="badge badge-primary">{product.brand}</span>
            <span className="badge badge-neutral">
              {getCategoryName(product.category)}
            </span>
            <span style={{ fontSize: 12.5, color: 'var(--color-text-muted)' }}>
              SKU: {product.sku}
            </span>
          </div>

          <h1 className="detail-title">{product.name}</h1>

          <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
            <RatingStars rating={product.rating} count={product.reviewCount} size={16} />
            <span style={{ fontSize: 13, color: 'var(--color-text-muted)' }}>
              বিক্রি হয়েছে {toBengaliDigits(product.soldCount || 0)}+ টি
            </span>
          </div>

          {/* Price Box */}
          <div className="detail-price-box">
            <span className="detail-price-current">
              {formatTaka(product.price)}
            </span>
            {product.originalPrice > product.price && (
              <>
                <span className="detail-price-original">
                  {formatTaka(product.originalPrice)}
                </span>
                <span className="badge badge-success">
                  সাশ্রয় {formatTaka(savings)}
                </span>
              </>
            )}
          </div>

          {/* Stock Status */}
          <div>
            {outOfStock ? (
              <span className="badge badge-danger" style={{ fontSize: 13, padding: '5px 12px' }}>
                <AlertTriangle size={14} /> বর্তমানে স্টক শেষ
              </span>
            ) : lowStock ? (
              <span className="badge badge-warning" style={{ fontSize: 13, padding: '5px 12px' }}>
                <AlertTriangle size={14} /> সীমিত স্টক — মাত্র{' '}
                {toBengaliDigits(product.stock)} টি বাকি আছে!
              </span>
            ) : (
              <span className="badge badge-success" style={{ fontSize: 13, padding: '5px 12px' }}>
                <CheckCircle2 size={14} /> স্টকে আছে ({toBengaliDigits(product.stock)} টি উপলব্ধ)
              </span>
            )}
          </div>

          <p style={{ color: 'var(--color-text-secondary)', fontSize: 15 }}>
            {product.shortDesc}
          </p>

          {/* Quantity & Action Buttons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 4 }}>
            <span style={{ fontWeight: 600, fontSize: 14 }}>পরিমাণ:</span>
            <div className="qty-stepper">
              <button
                type="button"
                disabled={quantity <= 1}
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="পরিমাণ কমান"
              >
                −
              </button>
              <span>{toBengaliDigits(quantity)}</span>
              <button
                type="button"
                disabled={outOfStock || quantity >= product.stock}
                onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                aria-label="পরিমাণ বাড়ান"
              >
                +
              </button>
            </div>
          </div>

          <div className="detail-actions-row">
            <button
              type="button"
              className="btn btn-primary btn-lg"
              style={{ flex: 1, minWidth: 165 }}
              disabled={outOfStock}
              onClick={() => addToCart(product, quantity, true)}
            >
              <ShoppingBag size={18} /> কার্টে যোগ করুন
            </button>
            <button
              type="button"
              className="btn btn-accent btn-lg"
              style={{ flex: 1, minWidth: 155 }}
              disabled={outOfStock}
              onClick={handleBuyNow}
            >
              <Zap size={18} /> এখনই কিনুন
            </button>
          </div>

          <div className="detail-actions-row">
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => toggleWishlist(product.id)}
            >
              <Heart
                size={15}
                fill={isWished ? 'var(--color-sale)' : 'none'}
                stroke={isWished ? 'var(--color-sale)' : 'currentColor'}
              />
              {isWished ? 'উইশলিস্টে আছে' : 'উইশলিস্টে যোগ করুন'}
            </button>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => toggleCompare(product.id)}
            >
              <GitCompareArrows size={15} />
              {isCompared ? 'তুলনায় যুক্ত' : 'তুলনা করুন'}
            </button>
          </div>

          {/* Delivery Info */}
          <div className="delivery-box">
            <div className="delivery-row">
              <Truck size={17} color="var(--color-primary)" />
              <span>
                ঢাকায় ১-২ দিনে (৳৬০) ও ঢাকার বাইরে ৩-৫ দিনে (৳১২০)। ৳২,০০০+ অর্ডারে ফ্রি!
              </span>
            </div>
            <div className="delivery-row">
              <ShieldCheck size={17} color="var(--color-primary)" />
              <span>ক্যাশ অন ডেলিভারি এবং বিকাশ পেমেন্ট সুবিধা।</span>
            </div>
            <div className="delivery-row">
              <RotateCcw size={17} color="var(--color-primary)" />
              <span>পণ্য হাতে পেয়ে যাচাই করে নেওয়ার ও ৭ দিনের সহজ রিটার্ন সুবিধা।</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs: Description / Specs / Reviews */}
      <div className="card" style={{ marginTop: 28, padding: '20px 24px' }}>
        <div className="tabs-nav" role="tablist">
          <button
            type="button"
            className={`tab-btn ${activeTab === 'desc' ? 'active' : ''}`}
            onClick={() => setActiveTab('desc')}
          >
            বিস্তারিত বিবরণ
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === 'specs' ? 'active' : ''}`}
            onClick={() => setActiveTab('specs')}
          >
            স্পেসিফিকেশন
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === 'reviews' ? 'active' : ''}`}
            onClick={() => setActiveTab('reviews')}
          >
            গ্রাহক রিভিউ ({toBengaliDigits(product.reviews?.length || 0)})
          </button>
        </div>

        {activeTab === 'desc' && (
          <div style={{ lineHeight: 1.8, color: 'var(--color-text-secondary)' }}>
            <p style={{ marginBottom: 12 }}>{product.description}</p>
            <p>{product.shortDesc}</p>
          </div>
        )}

        {activeTab === 'specs' && (
          <table className="specs-table">
            <tbody>
              {(product.specs || []).map((sp, i) => (
                <tr key={i}>
                  <th>{sp.label}</th>
                  <td>{sp.value}</td>
                </tr>
              ))}
              <tr>
                <th>ব্র্যান্ড</th>
                <td>{product.brand}</td>
              </tr>
              <tr>
                <th>ক্যাটাগরি</th>
                <td>{getCategoryName(product.category)}</td>
              </tr>
            </tbody>
          </table>
        )}

        {activeTab === 'reviews' && (
          <div style={{ display: 'grid', gap: 24 }}>
            {/* Existing Reviews */}
            {product.reviews && product.reviews.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {product.reviews.map((rev) => (
                  <div
                    key={rev.id}
                    style={{
                      padding: 16,
                      borderRadius: 'var(--radius-md)',
                      background: 'var(--color-bg)',
                      border: '1px solid var(--color-border)',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: 6,
                        flexWrap: 'wrap',
                        gap: 8,
                      }}
                    >
                      <strong>{rev.user}</strong>
                      <span style={{ fontSize: 12.5, color: 'var(--color-text-muted)' }}>
                        {toBengaliDigits(rev.date)}
                      </span>
                    </div>
                    <RatingStars rating={rev.rating} />
                    <p style={{ marginTop: 8, fontSize: 14.5, color: 'var(--color-text-secondary)' }}>
                      {rev.comment}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ color: 'var(--color-text-muted)' }}>
                এখনো কোনো রিভিউ দেওয়া হয়নি। প্রথম রিভিউ দিন আপনি!
              </p>
            )}

            {/* Add Review Form */}
            <form
              onSubmit={handleReviewSubmit}
              style={{
                borderTop: '1px solid var(--color-border)',
                paddingTop: 20,
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
                maxWidth: 560,
              }}
            >
              <h3 style={{ fontSize: 17, fontWeight: 700 }}>আপনার রিভিউ লিখুন</h3>
              <div className="form-group">
                <label className="form-label" htmlFor="review-name">
                  আপনার নাম
                </label>
                <input
                  id="review-name"
                  className="form-input"
                  required
                  placeholder="যেমন: রাকিবুল ইসলাম"
                  value={reviewName}
                  onChange={(e) => setReviewName(e.target.value)}
                />
              </div>

              <div className="form-group">
                <span className="form-label">রেটিং দিন</span>
                <div style={{ display: 'flex', gap: 6 }}>
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setReviewRating(num)}
                      aria-label={`${num} স্টার`}
                    >
                      <Star
                        size={22}
                        fill={num <= reviewRating ? '#f59e0b' : 'none'}
                        stroke={num <= reviewRating ? '#f59e0b' : '#94a3b8'}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="review-comment">
                  মতামত
                </label>
                <textarea
                  id="review-comment"
                  rows={3}
                  className="form-textarea"
                  required
                  placeholder="পণ্যটি আপনার কেমন লেগেছে তা লিখুন..."
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                />
              </div>

              <div>
                <button type="submit" className="btn btn-primary">
                  রিভিউ জমা দিন
                </button>
              </div>
            </form>
          </div>
        )}
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section style={{ marginTop: 48 }}>
          <div className="section-header">
            <div>
              <div className="section-eyebrow">আপনার আরও পছন্দ হতে পারে</div>
              <h2 className="section-title">সম্পর্কিত পণ্যসমূহ</h2>
            </div>
            <Link
              to={`/shop?category=${product.category}`}
              className="section-link"
            >
              আরও দেখুন
            </Link>
          </div>
          <div className="product-grid">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
