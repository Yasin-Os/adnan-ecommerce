import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  User,
  Package,
  Search,
  LogOut,
  CheckCircle2,
  XCircle,
  Clock,
  Truck,
  Box,
  ClipboardCheck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ORDER_STATUSES } from '../data/areas';
import { formatTaka, toBengaliDigits, formatBengaliDate } from '../utils/format';
import ProductImage from '../components/common/ProductImage';

const STATUS_BADGE_MAP = {
  pending: { label: 'অর্ডার গৃহীত', cls: 'badge-warning' },
  confirmed: { label: 'নিশ্চিতকৃত', cls: 'badge-info' },
  processing: { label: 'প্যাকিং চলছে', cls: 'badge-primary' },
  shipped: { label: 'ডেলিভারির পথে', cls: 'badge-primary' },
  delivered: { label: 'ডেলিভারি সম্পন্ন', cls: 'badge-success' },
  cancelled: { label: 'বাতিলকৃত', cls: 'badge-danger' },
};

const STEP_ICONS = [ClipboardCheck, CheckCircle2, Box, Truck, Package];

export default function AccountPage() {
  const {
    currentUser,
    registerUser,
    loginUser,
    logoutUser,
    updateProfile,
    orders,
  } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialTab = searchParams.get('tab') || 'profile';
  const initialOrderId = searchParams.get('orderId') || '';

  const [activeTab, setActiveTab] = useState(initialTab);
  const [authMode, setAuthMode] = useState('login');
  const [authError, setAuthError] = useState('');

  // Login state
  const [loginId, setLoginId] = useState('');
  const [loginPass, setLoginPass] = useState('');

  // Signup state
  const [regName, setRegName] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regAddress, setRegAddress] = useState('');

  // Profile edit state
  const [editName, setEditName] = useState(currentUser?.name || '');
  const [editPhone, setEditPhone] = useState(currentUser?.phone || '');
  const [editAddress, setEditAddress] = useState(currentUser?.address || '');

  // Tracking state
  const [trackInput, setTrackInput] = useState(initialOrderId);
  const [trackedId, setTrackedId] = useState(initialOrderId);

  useEffect(() => {
    const t = searchParams.get('tab');
    const oid = searchParams.get('orderId');
    if (t) setActiveTab(t);
    if (oid) {
      setTrackInput(oid);
      setTrackedId(oid);
    }
  }, [searchParams]);

  useEffect(() => {
    if (currentUser) {
      setEditName(currentUser.name || '');
      setEditPhone(currentUser.phone || '');
      setEditAddress(currentUser.address || '');
    }
  }, [currentUser]);

  const switchTab = (tab) => {
    setActiveTab(tab);
    const next = new URLSearchParams(searchParams);
    next.set('tab', tab);
    setSearchParams(next);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setAuthError('');
    const res = loginUser({ identifier: loginId, password: loginPass });
    if (!res.ok) setAuthError(res.message);
  };

  const handleRegister = (e) => {
    e.preventDefault();
    setAuthError('');
    if (regPassword.length < 4) {
      setAuthError('পাসওয়ার্ড কমপক্ষে ৪ অক্ষরের হতে হবে');
      return;
    }
    const res = registerUser({
      name: regName,
      phone: regPhone,
      email: regEmail,
      password: regPassword,
      address: regAddress,
    });
    if (!res.ok) setAuthError(res.message);
  };

  const handleProfileSave = (e) => {
    e.preventDefault();
    updateProfile({
      name: editName.trim(),
      phone: editPhone.trim(),
      address: editAddress.trim(),
    });
  };

  const handleTrackSubmit = (e) => {
    e.preventDefault();
    setTrackedId(trackInput.trim().toUpperCase());
  };

  // Orders belonging to logged-in user (or all local orders if guest so user sees their placed orders)
  const myOrders = currentUser
    ? orders.filter(
        (o) =>
          o.userId === currentUser.id ||
          o.customer?.phone === currentUser.phone ||
          (currentUser.email && o.customer?.email === currentUser.email)
      )
    : orders;

  const trackedOrder = trackedId
    ? orders.find((o) => o.id.toUpperCase() === trackedId.toUpperCase())
    : null;

  const currentStepIndex = trackedOrder
    ? ORDER_STATUSES.findIndex((s) => s.key === trackedOrder.status)
    : -1;

  return (
    <div className="container" style={{ paddingBottom: 56 }}>
      <div className="page-header">
        <nav className="breadcrumb" aria-label="ব্রেডক্রাম্ব">
          <Link to="/">হোম</Link>
          <span>/</span>
          <span className="breadcrumb-current">আমার অ্যাকাউন্ট</span>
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
              {currentUser ? `স্বাগতম, ${currentUser.name}` : 'গ্রাহক অ্যাকাউন্ট ও অর্ডার ট্র্যাকিং'}
            </h1>
            <p className="section-subtitle">
              আপনার প্রোফাইল, অর্ডার ইতিহাস এবং লাইভ অর্ডার স্ট্যাটাস দেখুন
            </p>
          </div>
          {currentUser && (
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={logoutUser}
            >
              <LogOut size={15} /> লগআউট
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs-nav">
        <button
          type="button"
          className={`tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
          onClick={() => switchTab('profile')}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <User size={16} />
            {currentUser ? 'আমার প্রোফাইল' : 'লগইন / সাইন আপ'}
          </span>
        </button>
        <button
          type="button"
          className={`tab-btn ${activeTab === 'orders' ? 'active' : ''}`}
          onClick={() => switchTab('orders')}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Package size={16} />
            আমার অর্ডারসমূহ ({toBengaliDigits(myOrders.length)})
          </span>
        </button>
        <button
          type="button"
          className={`tab-btn ${activeTab === 'track' ? 'active' : ''}`}
          onClick={() => switchTab('track')}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Truck size={16} />
            অর্ডার ট্র্যাকিং
          </span>
        </button>
      </div>

      {/* ==================== TAB 1: Profile / Auth ==================== */}
      {activeTab === 'profile' && (
        <div className="fade-up" style={{ maxWidth: 560 }}>
          {currentUser ? (
            <form
              className="card"
              style={{ padding: 26, display: 'grid', gap: 16 }}
              onSubmit={handleProfileSave}
            >
              <h2 style={{ fontSize: 19, fontWeight: 700 }}>প্রোফাইল তথ্য</h2>
              <div className="form-group">
                <label className="form-label" htmlFor="prof-name">
                  পূর্ণ নাম
                </label>
                <input
                  id="prof-name"
                  className="form-input"
                  required
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="prof-email">
                  ইমেইল
                </label>
                <input
                  id="prof-email"
                  className="form-input"
                  value={currentUser.email}
                  disabled
                  style={{ opacity: 0.7 }}
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="prof-phone">
                  মোবাইল নম্বর
                </label>
                <input
                  id="prof-phone"
                  className="form-input"
                  required
                  value={editPhone}
                  onChange={(e) => setEditPhone(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="prof-address">
                  ডিফল্ট ডেলিভারি ঠিকানা
                </label>
                <textarea
                  id="prof-address"
                  rows={3}
                  className="form-textarea"
                  value={editAddress}
                  onChange={(e) => setEditAddress(e.target.value)}
                />
              </div>
              <div>
                <button type="submit" className="btn btn-primary">
                  তথ্য সংরক্ষণ করুন
                </button>
              </div>
            </form>
          ) : (
            <div className="card" style={{ padding: 26 }}>
              <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
                <button
                  type="button"
                  className={`btn btn-sm ${
                    authMode === 'login' ? 'btn-primary' : 'btn-outline'
                  }`}
                  style={{ flex: 1 }}
                  onClick={() => {
                    setAuthMode('login');
                    setAuthError('');
                  }}
                >
                  লগইন করুন
                </button>
                <button
                  type="button"
                  className={`btn btn-sm ${
                    authMode === 'signup' ? 'btn-primary' : 'btn-outline'
                  }`}
                  style={{ flex: 1 }}
                  onClick={() => {
                    setAuthMode('signup');
                    setAuthError('');
                  }}
                >
                  নতুন অ্যাকাউন্ট খুলুন
                </button>
              </div>

              {authError && (
                <div
                  style={{
                    background: 'var(--color-danger-soft)',
                    color: 'var(--color-danger)',
                    padding: '10px 14px',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: 13.5,
                    fontWeight: 600,
                    marginBottom: 14,
                  }}
                >
                  {authError}
                </div>
              )}

              {authMode === 'login' ? (
                <form onSubmit={handleLogin} style={{ display: 'grid', gap: 14 }}>
                  <div className="form-group">
                    <label htmlFor="login-id" className="form-label">
                      ইমেইল অথবা মোবাইল নম্বর
                    </label>
                    <input
                      id="login-id"
                      className="form-input"
                      required
                      placeholder="017XXXXXXXX অথবা you@example.com"
                      value={loginId}
                      onChange={(e) => setLoginId(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="login-pass" className="form-label">
                      পাসওয়ার্ড
                    </label>
                    <input
                      id="login-pass"
                      type="password"
                      className="form-input"
                      required
                      placeholder="আপনার পাসওয়ার্ড লিখুন"
                      value={loginPass}
                      onChange={(e) => setLoginPass(e.target.value)}
                    />
                  </div>
                  <button type="submit" className="btn btn-primary btn-lg btn-full">
                    লগইন করুন
                  </button>
                  <p style={{ fontSize: 13, color: 'var(--color-text-muted)', textAlign: 'center' }}>
                    এখনো অ্যাকাউন্ট নেই?{' '}
                    <button
                      type="button"
                      style={{ color: 'var(--color-primary)', fontWeight: 700 }}
                      onClick={() => setAuthMode('signup')}
                    >
                      ফ্রি সাইন আপ করুন
                    </button>
                  </p>
                </form>
              ) : (
                <form onSubmit={handleRegister} style={{ display: 'grid', gap: 14 }}>
                  <div className="form-group">
                    <label htmlFor="reg-name" className="form-label">
                      পূর্ণ নাম *
                    </label>
                    <input
                      id="reg-name"
                      className="form-input"
                      required
                      placeholder="আপনার নাম"
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                    />
                  </div>
                  <div className="form-grid-2">
                    <div className="form-group">
                      <label htmlFor="reg-phone" className="form-label">
                        মোবাইল নম্বর *
                      </label>
                      <input
                        id="reg-phone"
                        className="form-input"
                        required
                        placeholder="017XXXXXXXX"
                        value={regPhone}
                        onChange={(e) => setRegPhone(e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="reg-email" className="form-label">
                        ইমেইল *
                      </label>
                      <input
                        id="reg-email"
                        type="email"
                        className="form-input"
                        required
                        placeholder="you@example.com"
                        value={regEmail}
                        onChange={(e) => setRegEmail(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="reg-pass" className="form-label">
                      পাসওয়ার্ড *
                    </label>
                    <input
                      id="reg-pass"
                      type="password"
                      className="form-input"
                      required
                      placeholder="কমপক্ষে ৪ অক্ষর"
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="reg-addr" className="form-label">
                      ঠিকানা (ঐচ্ছিক)
                    </label>
                    <input
                      id="reg-addr"
                      className="form-input"
                      placeholder="বাসা, রোড, এলাকা"
                      value={regAddress}
                      onChange={(e) => setRegAddress(e.target.value)}
                    />
                  </div>
                  <button type="submit" className="btn btn-primary btn-lg btn-full">
                    অ্যাকাউন্ট তৈরি করুন
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      )}

      {/* ==================== TAB 2: My Orders ==================== */}
      {activeTab === 'orders' && (
        <div className="fade-up" style={{ display: 'grid', gap: 16 }}>
          {myOrders.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">
                <Package size={28} />
              </div>
              <h2>এখনো কোনো অর্ডার পাওয়া যায়নি</h2>
              <p>আপনি অর্ডার করলে এখানে আপনার সব অর্ডারের তালিকা দেখাবে।</p>
              <Link to="/shop" className="btn btn-primary">
                শপিং শুরু করুন
              </Link>
            </div>
          ) : (
            myOrders.map((order) => {
              const st = STATUS_BADGE_MAP[order.status] || STATUS_BADGE_MAP.pending;
              return (
                <div key={order.id} className="card" style={{ padding: 20 }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: 10,
                      paddingBottom: 12,
                      borderBottom: '1px solid var(--color-border)',
                      marginBottom: 14,
                    }}
                  >
                    <div>
                      <div
                        style={{
                          fontWeight: 800,
                          fontSize: 16,
                          fontFamily: 'Plus Jakarta Sans, sans-serif',
                        }}
                      >
                        {order.id}
                      </div>
                      <div style={{ fontSize: 12.5, color: 'var(--color-text-muted)' }}>
                        তারিখ: {formatBengaliDate(order.createdAt)} •{' '}
                        {order.paymentMethod === 'bkash' ? 'বিকাশ' : 'ক্যাশ অন ডেলিভারি'}
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span className={`badge ${st.cls}`}>{st.label}</span>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => {
                          setTrackInput(order.id);
                          setTrackedId(order.id);
                          switchTab('track');
                        }}
                      >
                        ট্র্যাক করুন
                      </button>
                    </div>
                  </div>

                  <div style={{ display: 'grid', gap: 10 }}>
                    {order.items.map((item) => (
                      <div
                        key={item.productId}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 12,
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <ProductImage
                            src={item.image}
                            alt={item.name}
                            style={{ width: 46, height: 46, borderRadius: 6, objectFit: 'cover' }}
                          />
                          <div>
                            <div style={{ fontWeight: 600, fontSize: 14 }}>{item.name}</div>
                            <div style={{ fontSize: 12.5, color: 'var(--color-text-muted)' }}>
                              {formatTaka(item.price)} × {toBengaliDigits(item.quantity)}
                            </div>
                          </div>
                        </div>
                        <strong>{formatTaka(item.price * item.quantity)}</strong>
                      </div>
                    ))}
                  </div>

                  <div
                    style={{
                      marginTop: 14,
                      paddingTop: 12,
                      borderTop: '1px solid var(--color-surface-alt)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: 8,
                    }}
                  >
                    <span style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>
                      ডেলিভারি: {order.customer.areaLabel}
                    </span>
                    <span style={{ fontSize: 17, fontWeight: 700, color: 'var(--color-primary)' }}>
                      মোট: {formatTaka(order.total)}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* ==================== TAB 3: Order Tracking ==================== */}
      {activeTab === 'track' && (
        <div className="fade-up">
          <div className="card" style={{ padding: 24, marginBottom: 22 }}>
            <h2 style={{ fontSize: 19, fontWeight: 700, marginBottom: 6 }}>
              অর্ডার আইডি দিয়ে লাইভ স্ট্যাটাস জানুন
            </h2>
            <p style={{ fontSize: 14, color: 'var(--color-text-secondary)', marginBottom: 16 }}>
              অর্ডার কনফার্মেশনের সময় পাওয়া আইডি লিখুন (যেমন: ADN-2026-1001)
            </p>

            <form
              onSubmit={handleTrackSubmit}
              style={{ display: 'flex', gap: 10, flexWrap: 'wrap', maxWidth: 520 }}
            >
              <input
                id="track-order-input"
                className="form-input"
                style={{ flex: 1, minWidth: 220 }}
                placeholder="অর্ডার আইডি লিখুন (যেমন: ADN-2026-1001)"
                value={trackInput}
                onChange={(e) => setTrackInput(e.target.value)}
              />
              <button type="submit" className="btn btn-primary">
                <Search size={16} /> ট্র্যাক করুন
              </button>
            </form>

            {orders.length > 0 && (
              <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <span style={{ fontSize: 12.5, color: 'var(--color-text-muted)' }}>
                  সাম্প্রতিক অর্ডারসমূহ:
                </span>
                {orders.slice(0, 4).map((o) => (
                  <button
                    key={o.id}
                    type="button"
                    className={`chip-btn ${trackedId === o.id ? 'active' : ''}`}
                    onClick={() => {
                      setTrackInput(o.id);
                      setTrackedId(o.id);
                    }}
                  >
                    {o.id}
                  </button>
                ))}
              </div>
            )}
          </div>

          {trackedId && !trackedOrder && (
            <div className="empty-state">
              <div className="empty-state-icon">
                <Clock size={28} />
              </div>
              <h3>"{trackedId}" আইডির কোনো অর্ডার পাওয়া যায়নি</h3>
              <p>অনুগ্রহ করে সঠিক অর্ডার আইডি যাচাই করে পুনরায় চেষ্টা করুন।</p>
            </div>
          )}

          {trackedOrder && (
            <div className="card fade-up" style={{ padding: 24 }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: 10,
                }}
              >
                <div>
                  <div style={{ fontSize: 12.5, color: 'var(--color-text-muted)' }}>
                    অর্ডার আইডি
                  </div>
                  <h3
                    style={{
                      fontSize: 22,
                      fontWeight: 800,
                      fontFamily: 'Plus Jakarta Sans, sans-serif',
                    }}
                  >
                    {trackedOrder.id}
                  </h3>
                </div>
                <span
                  className={`badge ${
                    (STATUS_BADGE_MAP[trackedOrder.status] || STATUS_BADGE_MAP.pending).cls
                  }`}
                  style={{ fontSize: 13.5, padding: '6px 14px' }}
                >
                  {(STATUS_BADGE_MAP[trackedOrder.status] || STATUS_BADGE_MAP.pending).label}
                </span>
              </div>

              {trackedOrder.status === 'cancelled' ? (
                <div
                  style={{
                    margin: '20px 0',
                    padding: 18,
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--color-danger-soft)',
                    color: 'var(--color-danger)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    fontWeight: 600,
                  }}
                >
                  <XCircle size={22} />
                  এই অর্ডারটি বাতিল করা হয়েছে। বিস্তারিত জানতে আমাদের হটলাইনে যোগাযোগ করুন।
                </div>
              ) : (
                <div className="track-steps">
                  {ORDER_STATUSES.map((step, idx) => {
                    const Icon = STEP_ICONS[idx] || CheckCircle2;
                    const isDone = idx <= currentStepIndex;
                    const isCurrent = idx === currentStepIndex;
                    return (
                      <div
                        key={step.key}
                        className={`track-step ${isDone ? 'done' : ''} ${
                          isCurrent ? 'current' : ''
                        }`}
                      >
                        <div className="track-step-circle">
                          <Icon size={17} />
                        </div>
                        <div>
                          <div style={{ fontWeight: 700, fontSize: 14 }}>{step.label}</div>
                          <div
                            style={{
                              fontSize: 12,
                              color: 'var(--color-text-secondary)',
                              marginTop: 2,
                            }}
                          >
                            {step.desc}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              <div
                style={{
                  borderTop: '1px solid var(--color-border)',
                  paddingTop: 16,
                  display: 'flex',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: 16,
                  fontSize: 14,
                }}
              >
                <div>
                  <strong>গ্রাহক:</strong> {trackedOrder.customer.name} (
                  {trackedOrder.customer.phone})
                  <div style={{ color: 'var(--color-text-secondary)' }}>
                    {trackedOrder.customer.address} — {trackedOrder.customer.areaLabel}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div>
                    মোট পণ্য: {toBengaliDigits(trackedOrder.items.length)} ধরনের
                  </div>
                  <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--color-primary)' }}>
                    সর্বমোট: {formatTaka(trackedOrder.total)}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
