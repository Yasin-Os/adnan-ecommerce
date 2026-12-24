import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShoppingBag,
  Trash2,
  Tag,
  ArrowRight,
  Truck,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { DELIVERY_AREAS, PROMO_CODES } from '../data/areas';
import { formatTaka, toBengaliDigits } from '../utils/format';
import ProductImage from '../components/common/ProductImage';

export default function CartPage() {
  const {
    cartItems,
    cartCount,
    cartSummary,
    appliedPromo,
    applyPromoCode,
    removePromoCode,
    selectedAreaId,
    setSelectedAreaId,
    updateCartQuantity,
    removeFromCart,
    clearCart,
  } = useStore();

  const [promoInput, setPromoInput] = useState(appliedPromo || '');

  const handleApplyPromo = (e) => {
    e.preventDefault();
    applyPromoCode(promoInput);
  };

  if (cartItems.length === 0) {
    return (
      <div className="container" style={{ padding: '36px 16px 56px' }}>
        <div className="empty-state">
          <div className="empty-state-icon">
            <ShoppingBag size={30} />
          </div>
          <h1>আপনার শপিং কার্টটি খালি</h1>
          <p>
            এখনো কোনো পণ্য কার্টে যোগ করা হয়নি। আমাদের জনপ্রিয় কালেকশন থেকে
            পছন্দের পণ্য বেছে নিন।
          </p>
          <Link to="/shop" className="btn btn-primary btn-lg">
            শপিং শুরু করুন <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingBottom: 56 }}>
      <div className="page-header">
        <nav className="breadcrumb" aria-label="ব্রেডক্রাম্ব">
          <Link to="/">হোম</Link>
          <span>/</span>
          <span className="breadcrumb-current">শপিং কার্ট</span>
        </nav>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          <div>
            <h1 className="section-title">
              আপনার শপিং কার্ট ({toBengaliDigits(cartCount)}টি পণ্য)
            </h1>
            <p className="section-subtitle">
              প্রোমো কোড <strong>ADNAN10</strong> ব্যবহার করে পাচ্ছেন ১০% বিশেষ ছাড়
            </p>
          </div>
          <button
            type="button"
            className="btn btn-danger btn-sm"
            onClick={clearCart}
          >
            <Trash2 size={14} /> কার্ট খালি করুন
          </button>
        </div>
      </div>

      <div className="two-col-layout">
        {/* Cart Items List */}
        <div className="card" style={{ overflow: 'hidden' }}>
          <div
            style={{
              padding: '12px 18px',
              background: 'var(--color-primary-soft)',
              color: 'var(--color-primary-dark)',
              fontSize: 13.5,
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <Truck size={16} />
            {cartSummary.freeDeliveryRemaining > 0 ? (
              <span>
                আরও <strong>{formatTaka(cartSummary.freeDeliveryRemaining)}</strong>{' '}
                যোগ করলেই ফ্রি হোম ডেলিভারি!
              </span>
            ) : (
              <span>অভিনন্দন! আপনার অর্ডারে ফ্রি ডেলিভারি চালু হয়েছে।</span>
            )}
          </div>

          {cartItems.map(({ product, quantity, lineTotal }) => (
            <div key={product.id} className="cart-item-card">
              <Link to={`/product/${product.id}`}>
                <ProductImage
                  src={product.images[0]}
                  alt={product.name}
                  style={{
                    width: '100%',
                    aspectRatio: '1',
                    objectFit: 'cover',
                    borderRadius: 'var(--radius-sm)',
                  }}
                />
              </Link>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                <Link
                  to={`/product/${product.id}`}
                  style={{ fontWeight: 700, fontSize: 15.5, lineHeight: 1.35 }}
                >
                  {product.name}
                </Link>
                <div style={{ fontSize: 13, color: 'var(--color-text-muted)' }}>
                  ব্র্যান্ড: {product.brand} • একক মূল্য: {formatTaka(product.price)}
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    marginTop: 6,
                    flexWrap: 'wrap',
                  }}
                >
                  <div className="qty-stepper">
                    <button
                      type="button"
                      onClick={() => updateCartQuantity(product.id, quantity - 1)}
                      aria-label="পরিমাণ কমান"
                    >
                      −
                    </button>
                    <span>{toBengaliDigits(quantity)}</span>
                    <button
                      type="button"
                      disabled={quantity >= product.stock}
                      onClick={() => updateCartQuantity(product.id, quantity + 1)}
                      aria-label="পরিমাণ বাড়ান"
                    >
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    style={{ color: 'var(--color-danger)' }}
                    onClick={() => removeFromCart(product.id)}
                  >
                    <Trash2 size={14} /> সরান
                  </button>
                </div>
              </div>

              <div style={{ textAlign: 'right' }}>
                <div
                  style={{
                    fontSize: 18,
                    fontWeight: 700,
                    color: 'var(--color-primary)',
                  }}
                >
                  {formatTaka(lineTotal)}
                </div>
                {product.originalPrice > product.price && (
                  <div
                    style={{
                      fontSize: 12.5,
                      color: 'var(--color-text-muted)',
                      textDecoration: 'line-through',
                    }}
                  >
                    {formatTaka(product.originalPrice * quantity)}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary Sidebar */}
        <aside className="summary-card">
          <h2 style={{ fontSize: 19, fontWeight: 700 }}>অর্ডার সারাংশ</h2>

          {/* Delivery Zone Picker */}
          <div className="form-group">
            <label htmlFor="cart-area-select" className="form-label">
              ডেলিভারি এলাকা নির্বাচন করুন
            </label>
            <select
              id="cart-area-select"
              className="form-select"
              value={selectedAreaId}
              onChange={(e) => setSelectedAreaId(e.target.value)}
            >
              {DELIVERY_AREAS.map((area) => (
                <option key={area.id} value={area.id}>
                  {area.label} ({formatTaka(area.fee)})
                </option>
              ))}
            </select>
          </div>

          {/* Promo Code */}
          <div className="form-group">
            <label htmlFor="promo-code-input" className="form-label">
              প্রোমো কোড (যদি থাকে)
            </label>
            {appliedPromo ? (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 12px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--color-success-soft)',
                  color: 'var(--color-success)',
                  fontWeight: 700,
                  fontSize: 13.5,
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Tag size={15} /> {appliedPromo} প্রয়োগ করা হয়েছে
                </span>
                <button
                  type="button"
                  onClick={() => {
                    removePromoCode();
                    setPromoInput('');
                  }}
                  aria-label="প্রোমো কোড সরান"
                >
                  <X size={16} />
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyPromo} style={{ display: 'flex', gap: 8 }}>
                <input
                  id="promo-code-input"
                  className="form-input"
                  placeholder="যেমন: ADNAN10"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                />
                <button type="submit" className="btn btn-outline">
                  প্রয়োগ
                </button>
              </form>
            )}

            <div className="price-chips" style={{ marginTop: 4 }}>
              {Object.values(PROMO_CODES).map((p) => (
                <button
                  key={p.code}
                  type="button"
                  className="chip-btn"
                  onClick={() => {
                    setPromoInput(p.code);
                    applyPromoCode(p.code);
                  }}
                  title={p.description}
                >
                  {p.code}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, paddingTop: 6 }}>
            <div className="summary-row">
              <span>সাবটোটাল</span>
              <strong>{formatTaka(cartSummary.subtotal)}</strong>
            </div>

            {cartSummary.discount > 0 && (
              <div className="summary-row" style={{ color: 'var(--color-success)' }}>
                <span>প্রোমো ছাড় ({appliedPromo})</span>
                <strong>−{formatTaka(cartSummary.discount)}</strong>
              </div>
            )}

            <div className="summary-row">
              <span>ডেলিভারি চার্জ</span>
              <strong>
                {cartSummary.deliveryFee === 0 ? (
                  <span style={{ color: 'var(--color-success)' }}>ফ্রি</span>
                ) : (
                  formatTaka(cartSummary.deliveryFee)
                )}
              </strong>
            </div>

            <div className="summary-row summary-total">
              <span>সর্বমোট</span>
              <span style={{ color: 'var(--color-primary)' }}>
                {formatTaka(cartSummary.total)}
              </span>
            </div>
          </div>

          <Link to="/checkout" className="btn btn-primary btn-lg btn-full">
            চেকআউট করুন <ArrowRight size={17} />
          </Link>

          <Link to="/shop" className="btn btn-ghost btn-sm btn-full">
            আরও কেনাকাটা করুন
          </Link>
        </aside>
      </div>
    </div>
  );
}
