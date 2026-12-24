import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Truck,
  ShieldCheck,
  RotateCcw,
  CreditCard,
  ArrowRight,
  Mail,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES } from '../data/categories';
import { BRANDS } from '../data/brands';
import { toBengaliDigits } from '../utils/format';
import HeroSlider from '../components/home/HeroSlider';
import FlashSaleSection from '../components/home/FlashSaleSection';
import ProductCard from '../components/common/ProductCard';

export default function HomePage() {
  const { products, subscribeNewsletter } = useStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const flashProducts = useMemo(
    () => products.filter((p) => p.isFlashSale),
    [products]
  );

  const featuredProducts = useMemo(
    () => products.filter((p) => p.isFeatured).slice(0, 8),
    [products]
  );

  const bestSellers = useMemo(
    () =>
      [...products]
        .filter((p) => p.isBestSeller)
        .sort((a, b) => (b.soldCount || 0) - (a.soldCount || 0))
        .slice(0, 8),
    [products]
  );

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (subscribeNewsletter(email)) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <div>
      {/* 1. Hero Slider */}
      <HeroSlider />

      {/* 2. Trust Strip */}
      <section style={{ padding: '10px 0 18px' }}>
        <div className="container">
          <div className="trust-strip">
            <div className="trust-item">
              <div className="trust-icon">
                <Truck size={20} />
              </div>
              <div>
                <div className="trust-title">ফ্রি হোম ডেলিভারি</div>
                <div className="trust-desc">৳২,০০০+ অর্ডারে সারা দেশে</div>
              </div>
            </div>
            <div className="trust-item">
              <div className="trust-icon">
                <ShieldCheck size={20} />
              </div>
              <div>
                <div className="trust-title">১০০% অরিজিনাল পণ্য</div>
                <div className="trust-desc">মান যাচাইকৃত ও বিশ্বস্ত</div>
              </div>
            </div>
            <div className="trust-item">
              <div className="trust-icon">
                <RotateCcw size={20} />
              </div>
              <div>
                <div className="trust-title">৭ দিনের সহজ রিটার্ন</div>
                <div className="trust-desc">ত্রুটিযুক্ত পণ্যে দ্রুত পরিবর্তন</div>
              </div>
            </div>
            <div className="trust-item">
              <div className="trust-icon">
                <CreditCard size={20} />
              </div>
              <div>
                <div className="trust-title">নিরাপদ পেমেন্ট</div>
                <div className="trust-desc">ক্যাশ অন ডেলিভারি ও বিকাশ</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Category Grid */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="section-eyebrow">পছন্দের বিভাগ</div>
              <h2 className="section-title">ক্যাটাগরি অনুযায়ী শপিং করুন</h2>
            </div>
            <Link to="/shop" className="section-link">
              সব ক্যাটাগরি <ArrowRight size={15} />
            </Link>
          </div>

          <div className="category-grid">
            {CATEGORIES.map((cat) => {
              const count = products.filter((p) => p.category === cat.id).length;
              return (
                <Link
                  key={cat.id}
                  to={`/shop?category=${cat.id}`}
                  className="category-card"
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="category-card-img"
                    loading="lazy"
                  />
                  <div className="category-card-overlay" />
                  <div className="category-card-content">
                    <div className="category-card-title">{cat.name}</div>
                    <div className="category-card-sub">
                      {toBengaliDigits(count)}টি পণ্য • {cat.subtitle}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Flash Sale with Countdown */}
      <FlashSaleSection products={flashProducts} />

      {/* 5. Featured Products */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="section-eyebrow">বাছাইকৃত সম্ভার</div>
              <h2 className="section-title">ফিচার্ড পণ্যসমূহ</h2>
              <p className="section-subtitle">
                গ্রাহকদের সর্বোচ্চ রেটিংপ্রাপ্ত ও জনপ্রিয় বাছাইকৃত পণ্য
              </p>
            </div>
            <Link to="/shop" className="section-link">
              সব পণ্য দেখুন <ArrowRight size={15} />
            </Link>
          </div>

          <div className="product-grid">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Dual Editorial Promo Banners */}
      <section style={{ padding: '8px 0 24px' }}>
        <div className="container">
          <div className="dual-promo-grid">
            <div className="promo-banner" style={{ background: '#0B4635' }}>
              <img
                src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=80"
                alt="উৎসব ফ্যাশন কালেকশন"
              />
              <div className="promo-banner-content">
                <span className="badge badge-warning">উৎসব কালেকশন</span>
                <h3 style={{ fontSize: 24, fontWeight: 700, lineHeight: 1.25 }}>
                  ঢাকাই জামদানি ও প্রিমিয়াম পাঞ্জাবিতে বিশেষ ছাড়
                </h3>
                <p style={{ fontSize: 14, opacity: 0.9 }}>
                  আসল তাঁতের শাড়ি ও আরামদায়ক সুতি পাঞ্জাবি এখন হাতের নাগালে।
                </p>
                <Link to="/shop?category=fashion" className="btn btn-accent btn-sm">
                  ফ্যাশন দেখুন <ArrowRight size={15} />
                </Link>
              </div>
            </div>

            <div className="promo-banner" style={{ background: '#5C2C0C' }}>
              <img
                src="https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=900&q=80"
                alt="খাঁটি দেশীয় গ্রোসারি"
              />
              <div className="promo-banner-content">
                <span className="badge badge-success">১০০% অর্গানিক</span>
                <h3 style={{ fontSize: 24, fontWeight: 700, lineHeight: 1.25 }}>
                  সুন্দরবনের খাঁটি মধু, ঘি ও ঘানি ভাঙা সরিষার তেল
                </h3>
                <p style={{ fontSize: 14, opacity: 0.9 }}>
                  সরাসরি গ্রাম-বাংলার খাঁটি ও ভেজালমুক্ত খাবার আপনার রান্নাঘরে।
                </p>
                <Link to="/shop?category=grocery" className="btn btn-primary btn-sm">
                  গ্রোসারি দেখুন <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Best Sellers */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="section-eyebrow">সর্বাধিক বিক্রীত</div>
              <h2 className="section-title">বেস্ট সেলার পণ্য</h2>
              <p className="section-subtitle">
                হাজারো ক্রেতার আস্থা ও ভালোবাসায় শীর্ষে থাকা পণ্যগুলো
              </p>
            </div>
            <Link to="/shop?sort=popularity" className="section-link">
              আরও দেখুন <ArrowRight size={15} />
            </Link>
          </div>

          <div className="product-grid">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. Brand Strip */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="section-eyebrow">আমাদের পার্টনার</div>
              <h2 className="section-title">জনপ্রিয় ব্র্যান্ডসমূহ</h2>
            </div>
          </div>

          <div className="brand-strip-grid">
            {BRANDS.map((brand) => (
              <Link
                key={brand.id}
                to={`/shop?q=${encodeURIComponent(brand.name)}`}
                className="brand-card"
              >
                <div className="brand-card-en">{brand.english}</div>
                <div className="brand-card-bn">{brand.name}</div>
                <div className="brand-card-tag">{brand.tag}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Newsletter */}
      <section style={{ padding: '12px 0 36px' }}>
        <div className="container">
          <div className="newsletter-box">
            <div>
              <span
                className="badge"
                style={{
                  background: 'rgba(255,255,255,0.16)',
                  color: '#fde68a',
                  marginBottom: 10,
                }}
              >
                <Mail size={13} /> এক্সক্লুসিভ অফার
              </span>
              <h2 style={{ fontSize: 'clamp(22px, 3vw, 30px)', fontWeight: 700, lineHeight: 1.25 }}>
                নিউজলেটারে যুক্ত হোন এবং প্রথম অর্ডারে পান ১০% ছাড়!
              </h2>
              <p style={{ fontSize: 14.5, opacity: 0.86, marginTop: 8 }}>
                নতুন কালেকশন, ফ্ল্যাশ সেল এবং বিশেষ প্রোমো কোডের আপডেট সবার আগে পান
                আপনার ইমেইলে।
              </p>
            </div>

            <div>
              {subscribed ? (
                <div
                  style={{
                    background: 'rgba(255,255,255,0.14)',
                    padding: 18,
                    borderRadius: 'var(--radius-md)',
                  }}
                >
                  <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 4 }}>
                    সাবস্ক্রিপশন সফল হয়েছে!
                  </div>
                  <p style={{ fontSize: 13.5, opacity: 0.9 }}>
                    চেকআউটে প্রোমো কোড{' '}
                    <strong style={{ color: '#fde68a' }}>ADNAN10</strong> ব্যবহার করে
                    ১০% ছাড় উপভোগ করুন।
                  </p>
                </div>
              ) : (
                <form className="newsletter-form" onSubmit={handleNewsletter}>
                  <input
                    id="newsletter-email-input"
                    type="email"
                    required
                    placeholder="আপনার ইমেইল ঠিকানা লিখুন..."
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <button type="submit" className="btn btn-accent btn-lg">
                    সাবস্ক্রাইব করুন
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
