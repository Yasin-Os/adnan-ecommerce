import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Zap, ArrowRight } from 'lucide-react';
import { toBengaliDigits } from '../../utils/format';
import ProductCard from '../common/ProductCard';

function getSecondsUntilMidnight() {
  const now = new Date();
  const midnight = new Date(now);
  midnight.setHours(23, 59, 59, 999);
  return Math.max(3600, Math.floor((midnight.getTime() - now.getTime()) / 1000));
}

export default function FlashSaleSection({ products }) {
  const [secondsLeft, setSecondsLeft] = useState(getSecondsUntilMidnight);

  useEffect(() => {
    const id = setInterval(() => {
      setSecondsLeft((prev) => (prev > 1 ? prev - 1 : getSecondsUntilMidnight()));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const hours = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  if (!products.length) return null;

  return (
    <section className="section" style={{ paddingTop: 18 }}>
      <div className="container">
        <div className="flash-sale-box">
          <div className="section-header">
            <div>
              <div
                className="section-eyebrow"
                style={{
                  color: 'var(--color-sale)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                }}
              >
                <Zap size={14} fill="currentColor" /> সীমিত সময়ের অফার
              </div>
              <h2 className="section-title">আজকের ফ্ল্যাশ সেল</h2>
              <p className="section-subtitle">
                সীমিত স্টকে সর্বোচ্চ ৪০% পর্যন্ত বিশেষ মূল্যছাড়
              </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
              <div className="countdown-group" aria-label="ফ্ল্যাশ সেল কাউন্টডাউন">
                <div className="countdown-pill">
                  <span className="countdown-num">{toBengaliDigits(hours)}</span>
                  <span className="countdown-label">ঘণ্টা</span>
                </div>
                <span style={{ fontWeight: 700, color: 'var(--color-sale)' }}>:</span>
                <div className="countdown-pill">
                  <span className="countdown-num">{toBengaliDigits(mins)}</span>
                  <span className="countdown-label">মিনিট</span>
                </div>
                <span style={{ fontWeight: 700, color: 'var(--color-sale)' }}>:</span>
                <div className="countdown-pill">
                  <span className="countdown-num">{toBengaliDigits(secs)}</span>
                  <span className="countdown-label">সেকেন্ড</span>
                </div>
              </div>

              <Link to="/shop?sale=true" className="section-link">
                সব অফার <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          <div className="product-grid">
            {products.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} showFlashBar />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
