import React from 'react';
import { Link } from 'react-router-dom';
import { X, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatTaka, toBengaliDigits } from '../../utils/format';
import ProductImage from '../common/ProductImage';

export default function CartDrawer() {
  const {
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    cartItems,
    cartCount,
    cartSummary,
    updateCartQuantity,
    removeFromCart,
  } = useStore();

  if (!isCartDrawerOpen) return null;

  return (
    <div
      className="drawer-backdrop"
      onClick={() => setIsCartDrawerOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="শপিং কার্ট"
    >
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <h3>
            <ShoppingBag size={19} color="var(--color-primary)" />
            আপনার কার্ট ({toBengaliDigits(cartCount)})
          </h3>
          <button
            type="button"
            className="icon-btn"
            onClick={() => setIsCartDrawerOpen(false)}
            aria-label="কার্ট বন্ধ করুন"
          >
            <X size={20} />
          </button>
        </div>

        <div className="drawer-body">
          {cartItems.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '48px 16px' }}>
              <div className="empty-state-icon" style={{ margin: '0 auto 14px' }}>
                <ShoppingBag size={28} />
              </div>
              <h4 style={{ fontSize: 17, marginBottom: 6 }}>আপনার কার্টটি খালি</h4>
              <p style={{ fontSize: 13.5, color: 'var(--color-text-muted)', marginBottom: 18 }}>
                পছন্দের পণ্যগুলো কার্টে যোগ করে সহজেই অর্ডার করুন।
              </p>
              <Link
                to="/shop"
                className="btn btn-primary"
                onClick={() => setIsCartDrawerOpen(false)}
              >
                শপিং শুরু করুন
              </Link>
            </div>
          ) : (
            <>
              <div className="free-ship-bar">
                {cartSummary.freeDeliveryRemaining > 0 ? (
                  <>
                    আরও{' '}
                    <strong>{formatTaka(cartSummary.freeDeliveryRemaining)}</strong>{' '}
                    যোগ করলেই পাচ্ছেন ফ্রি হোম ডেলিভারি!
                  </>
                ) : (
                  <>অভিনন্দন! আপনার অর্ডারে ফ্রি ডেলিভারি প্রযোজ্য হয়েছে।</>
                )}
              </div>

              {cartItems.map(({ product, quantity, lineTotal }) => (
                <div key={product.id} className="drawer-item">
                  <Link
                    to={`/product/${product.id}`}
                    onClick={() => setIsCartDrawerOpen(false)}
                  >
                    <ProductImage
                      src={product.images[0]}
                      alt={product.name}
                      className="drawer-item-img"
                    />
                  </Link>
                  <div className="drawer-item-info">
                    <Link
                      to={`/product/${product.id}`}
                      className="drawer-item-name"
                      onClick={() => setIsCartDrawerOpen(false)}
                    >
                      {product.name}
                    </Link>
                    <div
                      style={{
                        fontSize: 14,
                        fontWeight: 700,
                        color: 'var(--color-primary)',
                        marginBottom: 8,
                      }}
                    >
                      {formatTaka(lineTotal)}
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <div className="qty-stepper">
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQuantity(product.id, quantity - 1)
                          }
                          aria-label="পরিমাণ কমান"
                        >
                          −
                        </button>
                        <span>{toBengaliDigits(quantity)}</span>
                        <button
                          type="button"
                          disabled={quantity >= product.stock}
                          onClick={() =>
                            updateCartQuantity(product.id, quantity + 1)
                          }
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
                        aria-label="সরান"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="drawer-footer">
            <div className="summary-row">
              <span>সাবটোটাল</span>
              <strong style={{ fontSize: 16, color: 'var(--color-text)' }}>
                {formatTaka(cartSummary.subtotal)}
              </strong>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <Link
                to="/cart"
                className="btn btn-outline"
                onClick={() => setIsCartDrawerOpen(false)}
              >
                কার্ট দেখুন
              </Link>
              <Link
                to="/checkout"
                className="btn btn-primary"
                onClick={() => setIsCartDrawerOpen(false)}
              >
                চেকআউট <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
