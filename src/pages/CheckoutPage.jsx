import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Copy,
  Truck,
  Banknote,
  Smartphone,
  ShoppingBag,
  ArrowRight,
  PackageCheck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { DELIVERY_AREAS, BKASH_MERCHANT_NUMBER } from '../data/areas';
import { formatTaka, toBengaliDigits, formatBengaliDate } from '../utils/format';
import ProductImage from '../components/common/ProductImage';

export default function CheckoutPage() {
  const {
    cartItems,
    cartSummary,
    appliedPromo,
    selectedAreaId,
    setSelectedAreaId,
    currentUser,
    placeOrder,
    showToast,
  } = useStore();

  const [name, setName] = useState(currentUser?.name || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [address, setAddress] = useState(currentUser?.address || '');
  const [areaId, setAreaId] = useState(selectedAreaId || DELIVERY_AREAS[0].id);
  const [note, setNote] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [bkashSender, setBkashSender] = useState('');
  const [bkashTrxId, setBkashTrxId] = useState('');
  const [errors, setErrors] = useState({});
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const handleAreaChange = (nextAreaId) => {
    setAreaId(nextAreaId);
    setSelectedAreaId(nextAreaId);
  };

  const copyText = (text, label) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    showToast(`${label} কপি করা হয়েছে: ${text}`, 'success');
  };

  const validate = () => {
    const errs = {};
    if (!name.trim()) errs.name = 'অনুগ্রহ করে আপনার পূর্ণ নাম লিখুন';
    const cleanPhone = phone.replace(/[\s-]/g, '');
    if (!/^01[3-9]\d{8}$/.test(cleanPhone)) {
      errs.phone = 'সঠিক ১১ সংখ্যার বাংলাদেশি মোবাইল নম্বর লিখুন (যেমন: 017XXXXXXXX)';
    }
    if (!address.trim() || address.trim().length < 8) {
      errs.address = 'অনুগ্রহ করে বিস্তারিত বাসা/রোড/এলাকার ঠিকানা লিখুন';
    }
    if (paymentMethod === 'bkash') {
      const cleanSender = bkashSender.replace(/[\s-]/g, '');
      if (!/^01[3-9]\d{8}$/.test(cleanSender)) {
        errs.bkashSender = 'যে নম্বর থেকে বিকাশ করেছেন তা সঠিকভাবে লিখুন';
      }
      if (!bkashTrxId.trim() || bkashTrxId.trim().length < 6) {
        errs.bkashTrxId = 'বিকাশ Transaction ID (TrxID) সঠিকভাবে লিখুন';
      }
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      showToast('অনুগ্রহ করে ফর্মের প্রয়োজনীয় তথ্যগুলো সঠিকভাবে পূরণ করুন', 'error');
      return;
    }

    const order = placeOrder({
      customer: {
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        address: address.trim(),
        areaId,
      },
      paymentMethod,
      bkashSender: bkashSender.trim(),
      bkashTrxId: bkashTrxId.trim().toUpperCase(),
      note: note.trim(),
    });
    setConfirmedOrder(order);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ==================== Order Confirmation Screen ====================
  if (confirmedOrder) {
    return (
      <div className="container" style={{ padding: '32px 16px 64px', maxWidth: 800 }}>
        <div className="card fade-up" style={{ padding: '32px 24px' }}>
          <div style={{ textAlign: 'center', marginBottom: 24 }}>
            <div
              style={{
                width: 68,
                height: 68,
                borderRadius: 'var(--radius-full)',
                background: 'var(--color-success-soft)',
                color: 'var(--color-success)',
                display: 'grid',
                placeItems: 'center',
                margin: '0 auto 14px',
              }}
            >
              <CheckCircle2 size={36} />
            </div>
            <h1 style={{ fontSize: 26, fontWeight: 700, marginBottom: 6 }}>
              ধন্যবাদ! আপনার অর্ডারটি সফলভাবে গৃহীত হয়েছে
            </h1>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              আমাদের প্রতিনিধি শীঘ্রই আপনার মোবাইল নম্বরে যোগাযোগ করে অর্ডারটি নিশ্চিত করবেন।
            </p>
          </div>

          <div
            style={{
              background: 'var(--color-primary-soft)',
              border: '1px solid var(--color-primary-border)',
              borderRadius: 'var(--radius-md)',
              padding: '16px 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 12,
              marginBottom: 24,
            }}
          >
            <div>
              <div style={{ fontSize: 12.5, color: 'var(--color-text-secondary)' }}>
                আপনার অর্ডার আইডি (ট্র্যাকিংয়ের জন্য সংরক্ষণ করুন)
              </div>
              <div
                style={{
                  fontSize: 22,
                  fontWeight: 800,
                  color: 'var(--color-primary-dark)',
                  fontFamily: 'Plus Jakarta Sans, sans-serif',
                }}
              >
                {confirmedOrder.id}
              </div>
            </div>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => copyText(confirmedOrder.id, 'অর্ডার আইডি')}
            >
              <Copy size={14} /> আইডি কপি করুন
            </button>
          </div>

          <div className="form-grid-2" style={{ marginBottom: 22 }}>
            <div
              style={{
                padding: 16,
                borderRadius: 'var(--radius-md)',
                background: 'var(--color-bg)',
                border: '1px solid var(--color-border)',
              }}
            >
              <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 8 }}>
                ডেলিভারি তথ্য
              </h3>
              <p style={{ fontSize: 14 }}>
                <strong>{confirmedOrder.customer.name}</strong>
              </p>
              <p style={{ fontSize: 13.5, color: 'var(--color-text-secondary)' }}>
                মোবাইল: {confirmedOrder.customer.phone}
              </p>
              <p style={{ fontSize: 13.5, color: 'var(--color-text-secondary)' }}>
                ঠিকানা: {confirmedOrder.customer.address}
              </p>
              <p style={{ fontSize: 13.5, color: 'var(--color-text-secondary)' }}>
                এলাকা: {confirmedOrder.customer.areaLabel}
              </p>
            </div>

            <div
              style={{
                padding: 16,
                borderRadius: 'var(--radius-md)',
                background: 'var(--color-bg)',
                border: '1px solid var(--color-border)',
              }}
            >
              <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 8 }}>
                পেমেন্ট ও তারিখ
              </h3>
              <p style={{ fontSize: 14 }}>
                পদ্ধতি:{' '}
                <strong>
                  {confirmedOrder.paymentMethod === 'bkash'
                    ? 'বিকাশ (ম্যানুয়াল)'
                    : 'ক্যাশ অন ডেলিভারি'}
                </strong>
              </p>
              {confirmedOrder.paymentMethod === 'bkash' && (
                <>
                  <p style={{ fontSize: 13.5, color: 'var(--color-text-secondary)' }}>
                    প্রেরক নম্বর: {confirmedOrder.bkashSender}
                  </p>
                  <p style={{ fontSize: 13.5, color: 'var(--color-bkash)', fontWeight: 700 }}>
                    TrxID: {confirmedOrder.bkashTrxId}
                  </p>
                </>
              )}
              <p style={{ fontSize: 13.5, color: 'var(--color-text-secondary)' }}>
                তারিখ: {formatBengaliDate(confirmedOrder.createdAt)}
              </p>
            </div>
          </div>

          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 10 }}>
            অর্ডারকৃত পণ্যসমূহ
          </h3>
          <div
            style={{
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-md)',
              overflow: 'hidden',
              marginBottom: 20,
            }}
          >
            {confirmedOrder.items.map((item) => (
              <div
                key={item.productId}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                  padding: '12px 14px',
                  borderBottom: '1px solid var(--color-surface-alt)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <ProductImage
                    src={item.image}
                    alt={item.name}
                    style={{ width: 44, height: 44, borderRadius: 6, objectFit: 'cover' }}
                  />
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600 }}>{item.name}</div>
                    <div style={{ fontSize: 12.5, color: 'var(--color-text-muted)' }}>
                      {formatTaka(item.price)} × {toBengaliDigits(item.quantity)}
                    </div>
                  </div>
                </div>
                <strong>{formatTaka(item.price * item.quantity)}</strong>
              </div>
            ))}
            <div style={{ padding: '14px', background: 'var(--color-bg)', display: 'grid', gap: 6 }}>
              <div className="summary-row">
                <span>সাবটোটাল</span>
                <span>{formatTaka(confirmedOrder.subtotal)}</span>
              </div>
              {confirmedOrder.discount > 0 && (
                <div className="summary-row" style={{ color: 'var(--color-success)' }}>
                  <span>ছাড় ({confirmedOrder.promoCode})</span>
                  <span>−{formatTaka(confirmedOrder.discount)}</span>
                </div>
              )}
              <div className="summary-row">
                <span>ডেলিভারি চার্জ</span>
                <span>
                  {confirmedOrder.deliveryFee === 0
                    ? 'ফ্রি'
                    : formatTaka(confirmedOrder.deliveryFee)}
                </span>
              </div>
              <div className="summary-row summary-total" style={{ paddingTop: 10 }}>
                <span>সর্বমোট পরিশোধযোগ্য</span>
                <span style={{ color: 'var(--color-primary)' }}>
                  {formatTaka(confirmedOrder.total)}
                </span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
            <Link
              to={`/account?tab=track&orderId=${confirmedOrder.id}`}
              className="btn btn-primary btn-lg"
            >
              <PackageCheck size={18} /> অর্ডার ট্র্যাক করুন
            </Link>
            <Link to="/shop" className="btn btn-outline btn-lg">
              কেনাকাটা চালিয়ে যান
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ==================== Empty Cart Fallback ====================
  if (cartItems.length === 0) {
    return (
      <div className="container" style={{ padding: '40px 16px 64px' }}>
        <div className="empty-state">
          <div className="empty-state-icon">
            <ShoppingBag size={30} />
          </div>
          <h1>চেকআউটের জন্য কোনো পণ্য নেই</h1>
          <p>অর্ডার সম্পন্ন করতে প্রথমে আপনার পছন্দের পণ্যগুলো কার্টে যোগ করুন।</p>
          <Link to="/shop" className="btn btn-primary btn-lg">
            শপে যান <ArrowRight size={17} />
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
          <Link to="/cart">কার্ট</Link>
          <span>/</span>
          <span className="breadcrumb-current">চেকআউট</span>
        </nav>
        <h1 className="section-title">চেকআউট ও অর্ডার নিশ্চিতকরণ</h1>
        <p className="section-subtitle">
          আপনার ডেলিভারি ঠিকানা ও পেমেন্ট মাধ্যম নির্বাচন করে অর্ডার সম্পন্ন করুন
        </p>
      </div>

      <form className="two-col-layout" onSubmit={handleSubmit} noValidate>
        {/* Left: Customer & Payment Form */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div className="card" style={{ padding: 24, display: 'grid', gap: 16 }}>
            <h2 style={{ fontSize: 18, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Truck size={19} color="var(--color-primary)" /> ডেলিভারি ঠিকানা
            </h2>

            <div className="form-grid-2">
              <div className="form-group">
                <label htmlFor="chk-name" className="form-label">
                  আপনার পূর্ণ নাম *
                </label>
                <input
                  id="chk-name"
                  className="form-input"
                  placeholder="যেমন: আদনান মাহমুদ"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                {errors.name && <span className="form-error">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="chk-phone" className="form-label">
                  মোবাইল নম্বর *
                </label>
                <input
                  id="chk-phone"
                  className="form-input"
                  placeholder="017XXXXXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
                {errors.phone && <span className="form-error">{errors.phone}</span>}
              </div>
            </div>

            <div className="form-grid-2">
              <div className="form-group">
                <label htmlFor="chk-area" className="form-label">
                  এলাকা / জেলা *
                </label>
                <select
                  id="chk-area"
                  className="form-select"
                  value={areaId}
                  onChange={(e) => handleAreaChange(e.target.value)}
                >
                  {DELIVERY_AREAS.map((area) => (
                    <option key={area.id} value={area.id}>
                      {area.label} (ডেলিভারি {formatTaka(area.fee)})
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="chk-email" className="form-label">
                  ইমেইল (ঐচ্ছিক)
                </label>
                <input
                  id="chk-email"
                  type="email"
                  className="form-input"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="chk-address" className="form-label">
                সম্পূর্ণ ঠিকানা (বাসা, রোড, ব্লক/গ্রাম) *
              </label>
              <textarea
                id="chk-address"
                rows={3}
                className="form-textarea"
                placeholder="যেমন: বাসা ১২, রোড ৫, সেক্টর ৭, উত্তরা, ঢাকা"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
              {errors.address && <span className="form-error">{errors.address}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="chk-note" className="form-label">
                অর্ডার নোট (ঐচ্ছিক)
              </label>
              <input
                id="chk-note"
                className="form-input"
                placeholder="ডেলিভারি সময় বা বিশেষ নির্দেশনা থাকলে লিখুন..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </div>
          </div>

          {/* Payment Options */}
          <div className="card" style={{ padding: 24, display: 'grid', gap: 14 }}>
            <h2 style={{ fontSize: 18, fontWeight: 700 }}>পেমেন্ট মাধ্যম নির্বাচন করুন</h2>

            {/* Cash on Delivery */}
            <label
              className={`payment-option ${
                paymentMethod === 'cod' ? 'selected' : ''
              }`}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <input
                  type="radio"
                  name="paymentMethod"
                  value="cod"
                  checked={paymentMethod === 'cod'}
                  onChange={() => setPaymentMethod('cod')}
                  style={{ accentColor: 'var(--color-primary)', width: 17, height: 17 }}
                />
                <Banknote size={20} color="var(--color-primary)" />
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>
                    ক্যাশ অন ডেলিভারি (Cash on Delivery)
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>
                    পণ্য হাতে পেয়ে যাচাই করে নগদ টাকা পরিশোধ করুন
                  </div>
                </div>
              </div>
            </label>

            {/* bKash Manual Payment */}
            <div
              className={`payment-option ${
                paymentMethod === 'bkash' ? 'selected-bkash' : ''
              }`}
              onClick={() => setPaymentMethod('bkash')}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <input
                  type="radio"
                  name="paymentMethod"
                  value="bkash"
                  checked={paymentMethod === 'bkash'}
                  onChange={() => setPaymentMethod('bkash')}
                  style={{ accentColor: 'var(--color-bkash)', width: 17, height: 17 }}
                />
                <Smartphone size={20} color="var(--color-bkash)" />
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--color-bkash)' }}>
                    বিকাশ (bKash — ম্যানুয়াল সেন্ড মানি)
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>
                    আমাদের বিকাশ নম্বরে টাকা পাঠিয়ে Transaction ID দিন
                  </div>
                </div>
              </div>

              {paymentMethod === 'bkash' && (
                <div className="bkash-box" onClick={(e) => e.stopPropagation()}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 10,
                      flexWrap: 'wrap',
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 12.5, color: 'var(--color-text-secondary)' }}>
                        বিকাশ পার্সোনাল নম্বর (Send Money করুন):
                      </div>
                      <div
                        style={{
                          fontSize: 20,
                          fontWeight: 800,
                          color: 'var(--color-bkash)',
                          fontFamily: 'Plus Jakarta Sans, sans-serif',
                        }}
                      >
                        {BKASH_MERCHANT_NUMBER}
                      </div>
                    </div>
                    <button
                      type="button"
                      className="btn btn-sm"
                      style={{ background: 'var(--color-bkash)', color: '#fff' }}
                      onClick={() => copyText(BKASH_MERCHANT_NUMBER, 'বিকাশ নম্বর')}
                    >
                      <Copy size={14} /> নম্বর কপি
                    </button>
                  </div>

                  <p style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>
                    অনুগ্রহ করে <strong>{formatTaka(cartSummary.total)}</strong> সেন্ড
                    মানি করুন এবং নিচে আপনার বিকাশ নম্বর ও TrxID লিখুন।
                  </p>

                  <div className="form-grid-2">
                    <div className="form-group">
                      <label htmlFor="bkash-sender" className="form-label">
                        আপনার বিকাশ নম্বর *
                      </label>
                      <input
                        id="bkash-sender"
                        className="form-input"
                        placeholder="017XXXXXXXX"
                        value={bkashSender}
                        onChange={(e) => setBkashSender(e.target.value)}
                      />
                      {errors.bkashSender && (
                        <span className="form-error">{errors.bkashSender}</span>
                      )}
                    </div>

                    <div className="form-group">
                      <label htmlFor="bkash-trx" className="form-label">
                        বিকাশ Transaction ID (TrxID) *
                      </label>
                      <input
                        id="bkash-trx"
                        className="form-input"
                        placeholder="যেমন: BKS9A72M1P"
                        value={bkashTrxId}
                        onChange={(e) => setBkashTrxId(e.target.value)}
                      />
                      {errors.bkashTrxId && (
                        <span className="form-error">{errors.bkashTrxId}</span>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right: Order Summary */}
        <aside className="summary-card">
          <h2 style={{ fontSize: 18, fontWeight: 700 }}>আপনার অর্ডার</h2>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
              maxHeight: 280,
              overflowY: 'auto',
              paddingRight: 4,
            }}
          >
            {cartItems.map(({ product, quantity, lineTotal }) => (
              <div
                key={product.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  paddingBottom: 10,
                  borderBottom: '1px solid var(--color-surface-alt)',
                }}
              >
                <ProductImage
                  src={product.images[0]}
                  alt={product.name}
                  style={{ width: 48, height: 48, borderRadius: 6, objectFit: 'cover', flexShrink: 0 }}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontSize: 13.5,
                      fontWeight: 600,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {product.name}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>
                    পরিমাণ: {toBengaliDigits(quantity)}টি
                  </div>
                </div>
                <strong style={{ fontSize: 14 }}>{formatTaka(lineTotal)}</strong>
              </div>
            ))}
          </div>

          <div style={{ display: 'grid', gap: 8 }}>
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

          <button
            id="confirm-order-btn"
            type="submit"
            className="btn btn-primary btn-lg btn-full"
          >
            অর্ডার কনফার্ম করুন ({formatTaka(cartSummary.total)})
          </button>

          <p style={{ fontSize: 12, color: 'var(--color-text-muted)', textAlign: 'center' }}>
            অর্ডার কনফার্ম করার মাধ্যমে আপনি আমাদের শর্তাবলী ও রিটার্ন নীতিমালায় সম্মতি
            দিচ্ছেন।
          </p>
        </aside>
      </form>
    </div>
  );
}
