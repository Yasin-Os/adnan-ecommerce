import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  GitCompareArrows,
  X,
  ShoppingBag,
  Trash2,
  Plus,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { getCategoryName } from '../data/categories';
import {
  formatTaka,
  calcDiscountPercent,
  toBengaliDigits,
} from '../utils/format';
import RatingStars from '../components/common/RatingStars';
import ProductImage from '../components/common/ProductImage';

export default function ComparePage() {
  const {
    products,
    compareIds,
    toggleCompare,
    clearCompare,
    addToCart,
  } = useStore();
  const [pickId, setPickId] = useState('');

  const comparedProducts = compareIds
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);

  const availableToAdd = products.filter((p) => !compareIds.includes(p.id));

  const handleQuickAdd = () => {
    if (!pickId) return;
    toggleCompare(pickId);
    setPickId('');
  };

  return (
    <div className="container" style={{ paddingBottom: 56 }}>
      <div className="page-header">
        <nav className="breadcrumb" aria-label="ব্রেডক্রাম্ব">
          <Link to="/">হোম</Link>
          <span>/</span>
          <span className="breadcrumb-current">পণ্য তুলনা</span>
        </nav>

        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          <div>
            <h1 className="section-title">
              পণ্য তুলনা করুন ({toBengaliDigits(comparedProducts.length)}/৪)
            </h1>
            <p className="section-subtitle">
              পাশাপাশি দাম, রেটিং, স্টক ও স্পেসিফিকেশন তুলনা করে সেরা সিদ্ধান্ত নিন
            </p>
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
            {comparedProducts.length < 4 && (
              <div style={{ display: 'flex', gap: 6 }}>
                <select
                  className="form-select"
                  style={{ width: 'auto', maxWidth: 230, padding: '8px 10px', fontSize: 13.5 }}
                  value={pickId}
                  onChange={(e) => setPickId(e.target.value)}
                >
                  <option value="">+ তুলনায় পণ্য যোগ করুন...</option>
                  {availableToAdd.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({formatTaka(p.price)})
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  disabled={!pickId}
                  onClick={handleQuickAdd}
                >
                  <Plus size={15} /> যোগ
                </button>
              </div>
            )}
            {comparedProducts.length > 0 && (
              <button
                type="button"
                className="btn btn-danger btn-sm"
                onClick={clearCompare}
              >
                <Trash2 size={14} /> সব মুছুন
              </button>
            )}
          </div>
        </div>
      </div>

      {comparedProducts.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">
            <GitCompareArrows size={30} />
          </div>
          <h2>তুলনা তালিকাটি খালি</h2>
          <p>
            যেকোনো পণ্যের কার্ড থেকে তুলনা আইকনে ক্লিক করে অথবা উপরের তালিকা থেকে
            সর্বোচ্চ ৪টি পণ্য নির্বাচন করুন।
          </p>
          <Link to="/shop" className="btn btn-primary btn-lg">
            শপ থেকে পণ্য বাছুন
          </Link>
        </div>
      ) : (
        <div className="compare-scroll fade-up">
          <table className="compare-table">
            <thead>
              <tr>
                <th>পণ্য</th>
                {comparedProducts.map((p) => (
                  <td key={p.id} style={{ minWidth: 210, position: 'relative' }}>
                    <button
                      type="button"
                      className="icon-btn"
                      style={{ position: 'absolute', top: 8, right: 8, width: 30, height: 30 }}
                      onClick={() => toggleCompare(p.id)}
                      aria-label="তুলনা থেকে সরান"
                    >
                      <X size={16} />
                    </button>
                    <Link to={`/product/${p.id}`}>
                      <ProductImage
                        src={p.images[0]}
                        alt={p.name}
                        style={{
                          width: '100%',
                          aspectRatio: '4 / 3',
                          objectFit: 'cover',
                          borderRadius: 'var(--radius-sm)',
                          marginBottom: 10,
                        }}
                      />
                      <div style={{ fontWeight: 700, fontSize: 15, lineHeight: 1.35 }}>
                        {p.name}
                      </div>
                    </Link>
                  </td>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <th>মূল্য</th>
                {comparedProducts.map((p) => {
                  const disc = calcDiscountPercent(p.price, p.originalPrice);
                  return (
                    <td key={p.id}>
                      <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--color-primary)' }}>
                        {formatTaka(p.price)}
                      </div>
                      {p.originalPrice > p.price && (
                        <div style={{ fontSize: 12.5, color: 'var(--color-text-muted)' }}>
                          <span style={{ textDecoration: 'line-through', marginRight: 6 }}>
                            {formatTaka(p.originalPrice)}
                          </span>
                          <span className="badge badge-sale">
                            -{toBengaliDigits(disc)}%
                          </span>
                        </div>
                      )}
                    </td>
                  );
                })}
              </tr>
              <tr>
                <th>ক্যাটাগরি</th>
                {comparedProducts.map((p) => (
                  <td key={p.id}>{getCategoryName(p.category)}</td>
                ))}
              </tr>
              <tr>
                <th>ব্র্যান্ড</th>
                {comparedProducts.map((p) => (
                  <td key={p.id}>{p.brand}</td>
                ))}
              </tr>
              <tr>
                <th>গ্রাহক রেটিং</th>
                {comparedProducts.map((p) => (
                  <td key={p.id}>
                    <RatingStars rating={p.rating} count={p.reviewCount} />
                  </td>
                ))}
              </tr>
              <tr>
                <th>স্টক অবস্থা</th>
                {comparedProducts.map((p) => (
                  <td key={p.id}>
                    {p.stock > 0 ? (
                      <span className="badge badge-success">
                        স্টকে আছে ({toBengaliDigits(p.stock)})
                      </span>
                    ) : (
                      <span className="badge badge-danger">স্টক শেষ</span>
                    )}
                  </td>
                ))}
              </tr>
              <tr>
                <th>বিশেষ বৈশিষ্ট্য</th>
                {comparedProducts.map((p) => (
                  <td key={p.id}>
                    <ul style={{ display: 'grid', gap: 5, fontSize: 13 }}>
                      {(p.specs || []).map((s, idx) => (
                        <li key={idx}>
                          <strong>{s.label}:</strong> {s.value}
                        </li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>
              <tr>
                <th>অ্যাকশন</th>
                {comparedProducts.map((p) => (
                  <td key={p.id}>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm btn-full"
                      disabled={p.stock <= 0}
                      onClick={() => addToCart(p, 1, false)}
                    >
                      <ShoppingBag size={14} /> কার্টে যোগ করুন
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
