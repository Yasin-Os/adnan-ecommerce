import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Lock,
  LayoutDashboard,
  Package,
  ShoppingCart,
  Plus,
  Pencil,
  Trash2,
  LogOut,
  X,
  TrendingUp,
  AlertTriangle,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES, getCategoryName } from '../data/categories';
import { formatTaka, toBengaliDigits, formatBengaliDate } from '../utils/format';
import ProductImage from '../components/common/ProductImage';

const ADMIN_PASS = 'admin123';
const ADMIN_SESSION_KEY = 'adnan_admin_auth';

const EMPTY_FORM = {
  name: '',
  category: 'electronics',
  brand: '',
  price: '',
  originalPrice: '',
  stock: '15',
  image1: '',
  image2: '',
  shortDesc: '',
  description: '',
  isFeatured: false,
  isBestSeller: false,
  isFlashSale: false,
};

const ORDER_STATUS_OPTIONS = [
  { value: 'pending', shortLabel: 'পেন্ডিং', label: 'অর্ডার গৃহীত (Pending)' },
  { value: 'confirmed', shortLabel: 'নিশ্চিতকৃত', label: 'নিশ্চিতকৃত (Confirmed)' },
  { value: 'processing', shortLabel: 'প্যাকিং চলছে', label: 'প্যাকিং চলছে (Processing)' },
  { value: 'shipped', shortLabel: 'ডেলিভারির পথে', label: 'ডেলিভারির পথে (Shipped)' },
  { value: 'delivered', shortLabel: 'ডেলিভারি সম্পন্ন', label: 'ডেলিভারি সম্পন্ন (Delivered)' },
  { value: 'cancelled', shortLabel: 'বাতিলকৃত', label: 'বাতিলকৃত (Cancelled)' },
];

export default function AdminPage() {
  const {
    products,
    orders,
    addProduct,
    updateProduct,
    deleteProduct,
    updateOrderStatus,
    showToast,
  } = useStore();

  const [isAuthed, setIsAuthed] = useState(
    () => sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true'
  );
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const [activeTab, setActiveTab] = useState('dashboard');
  const [productQuery, setProductQuery] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState('all');
  const [expandedOrderId, setExpandedOrderId] = useState(null);

  // Add/Edit Product Modal
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (password === ADMIN_PASS) {
      sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
      setIsAuthed(true);
      setLoginError('');
      showToast('অ্যাডমিন প্যানেলে স্বাগতম!', 'success');
    } else {
      setLoginError('পাসওয়ার্ড সঠিক নয়! (ডিফল্ট পাসওয়ার্ড: admin123)');
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
    setIsAuthed(false);
    setPassword('');
  };

  // Dashboard Metrics
  const stats = useMemo(() => {
    const validOrders = orders.filter((o) => o.status !== 'cancelled');
    const totalRevenue = validOrders.reduce((sum, o) => sum + (o.total || 0), 0);
    const pendingCount = orders.filter((o) => o.status === 'pending').length;
    const lowStockCount = products.filter((p) => p.stock <= 10).length;
    const avgOrder = validOrders.length
      ? Math.round(totalRevenue / validOrders.length)
      : 0;
    return { totalRevenue, pendingCount, lowStockCount, avgOrder };
  }, [orders, products]);

  const filteredProducts = useMemo(() => {
    const q = productQuery.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        getCategoryName(p.category).toLowerCase().includes(q)
    );
  }, [products, productQuery]);

  const filteredOrders = useMemo(() => {
    if (orderStatusFilter === 'all') return orders;
    return orders.filter((o) => o.status === orderStatusFilter);
  }, [orders, orderStatusFilter]);

  const openAddModal = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEditModal = (product) => {
    setEditingId(product.id);
    setForm({
      name: product.name,
      category: product.category,
      brand: product.brand,
      price: String(product.price),
      originalPrice: String(product.originalPrice || product.price),
      stock: String(product.stock),
      image1: product.images?.[0] || '',
      image2: product.images?.[1] || '',
      shortDesc: product.shortDesc || '',
      description: product.description || '',
      isFeatured: Boolean(product.isFeatured),
      isBestSeller: Boolean(product.isBestSeller),
      isFlashSale: Boolean(product.isFlashSale),
    });
    setModalOpen(true);
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    const priceNum = Math.max(1, Number(form.price) || 0);
    const origNum = Math.max(priceNum, Number(form.originalPrice) || priceNum);
    const stockNum = Math.max(0, Number(form.stock) || 0);
    const imgs = [form.image1.trim(), form.image2.trim()].filter(Boolean);
    if (imgs.length === 0) {
      imgs.push(
        'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80'
      );
    }

    const payload = {
      name: form.name.trim(),
      category: form.category,
      brand: form.brand.trim() || 'Adnan-ইকমার্স',
      price: priceNum,
      originalPrice: origNum,
      stock: stockNum,
      images: imgs,
      shortDesc: form.shortDesc.trim() || form.name.trim(),
      description: form.description.trim() || form.shortDesc.trim(),
      isFeatured: form.isFeatured,
      isBestSeller: form.isBestSeller,
      isFlashSale: form.isFlashSale,
      flashSoldPercent: form.isFlashSale ? 72 : undefined,
      specs: [
        { label: 'ব্র্যান্ড', value: form.brand.trim() || 'Adnan-ইকমার্স' },
        { label: 'ক্যাটাগরি', value: getCategoryName(form.category) },
      ],
    };

    if (editingId) {
      updateProduct(editingId, payload);
    } else {
      addProduct(payload);
    }
    setModalOpen(false);
  };

  const handleDeleteProduct = (product) => {
    if (window.confirm(`আপনি কি নিশ্চিতভাবে "${product.name}" পণ্যটি মুছে ফেলতে চান?`)) {
      deleteProduct(product.id);
    }
  };

  // ==================== Admin Password Gate ====================
  if (!isAuthed) {
    return (
      <div className="container" style={{ padding: '48px 16px 72px', maxWidth: 460 }}>
        <div className="card fade-up" style={{ padding: 30 }}>
          <div style={{ textAlign: 'center', marginBottom: 22 }}>
            <div className="empty-state-icon" style={{ margin: '0 auto 12px' }}>
              <Lock size={28} />
            </div>
            <h1 style={{ fontSize: 23, fontWeight: 700 }}>অ্যাডমিন প্যানেল লগইন</h1>
            <p style={{ fontSize: 13.5, color: 'var(--color-text-secondary)', marginTop: 4 }}>
              Adnan-ইকমার্স স্টোর পরিচালনার জন্য অ্যাডমিন পাসওয়ার্ড দিন
            </p>
          </div>

          {loginError && (
            <div
              style={{
                background: 'var(--color-danger-soft)',
                color: 'var(--color-danger)',
                padding: '10px 12px',
                borderRadius: 'var(--radius-sm)',
                fontSize: 13,
                fontWeight: 600,
                marginBottom: 14,
              }}
            >
              {loginError}
            </div>
          )}

          <form onSubmit={handleAdminLogin} style={{ display: 'grid', gap: 14 }}>
            <div className="form-group">
              <label htmlFor="admin-pass-input" className="form-label">
                অ্যাডমিন পাসওয়ার্ড
              </label>
              <input
                id="admin-pass-input"
                type="password"
                className="form-input"
                required
                placeholder="পাসওয়ার্ড লিখুন (admin123)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-primary btn-lg btn-full">
              <ShieldCheck size={17} /> প্রবেশ করুন
            </button>
          </form>

          <p style={{ fontSize: 12.5, color: 'var(--color-text-muted)', textAlign: 'center', marginTop: 14 }}>
            ডেমো পাসওয়ার্ড: <code>admin123</code>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingBottom: 60 }}>
      <div className="page-header">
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
            <div className="section-eyebrow">স্টোর ম্যানেজমেন্ট</div>
            <h1 className="section-title">Adnan-ইকমার্স অ্যাডমিন প্যানেল</h1>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <Link to="/" className="btn btn-outline btn-sm">
              স্টোর দেখুন
            </Link>
            <button
              type="button"
              className="btn btn-danger btn-sm"
              onClick={handleLogout}
            >
              <LogOut size={14} /> লগআউট
            </button>
          </div>
        </div>
      </div>

      {/* Admin Tabs */}
      <div className="tabs-nav">
        <button
          type="button"
          className={`tab-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <LayoutDashboard size={16} /> ড্যাশবোর্ড
          </span>
        </button>
        <button
          type="button"
          className={`tab-btn ${activeTab === 'products' ? 'active' : ''}`}
          onClick={() => setActiveTab('products')}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Package size={16} /> পণ্য ব্যবস্থাপনা ({toBengaliDigits(products.length)})
          </span>
        </button>
        <button
          type="button"
          className={`tab-btn ${activeTab === 'orders' ? 'active' : ''}`}
          onClick={() => setActiveTab('orders')}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <ShoppingCart size={16} /> অর্ডারসমূহ ({toBengaliDigits(orders.length)})
          </span>
        </button>
      </div>

      {/* ==================== TAB 1: Dashboard ==================== */}
      {activeTab === 'dashboard' && (
        <div className="fade-up">
          <div className="stats-grid">
            <div className="stat-card">
              <span style={{ fontSize: 13, color: 'var(--color-text-muted)' }}>
                মোট বিক্রি (রেভিনিউ)
              </span>
              <div className="stat-value" style={{ color: 'var(--color-primary)' }}>
                {formatTaka(stats.totalRevenue)}
              </div>
              <span style={{ fontSize: 12, color: 'var(--color-success)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <TrendingUp size={13} /> বাতিল অর্ডার বাদে
              </span>
            </div>

            <div className="stat-card">
              <span style={{ fontSize: 13, color: 'var(--color-text-muted)' }}>
                মোট অর্ডার
              </span>
              <div className="stat-value">{toBengaliDigits(orders.length)}টি</div>
              <span style={{ fontSize: 12, color: 'var(--color-warning)' }}>
                পেন্ডিং আছে: {toBengaliDigits(stats.pendingCount)}টি
              </span>
            </div>

            <div className="stat-card">
              <span style={{ fontSize: 13, color: 'var(--color-text-muted)' }}>
                মোট পণ্য
              </span>
              <div className="stat-value">{toBengaliDigits(products.length)}টি</div>
              <span style={{ fontSize: 12, color: stats.lowStockCount > 0 ? 'var(--color-danger)' : 'var(--color-success)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <AlertTriangle size={13} /> সীমিত স্টক: {toBengaliDigits(stats.lowStockCount)}টি
              </span>
            </div>

            <div className="stat-card">
              <span style={{ fontSize: 13, color: 'var(--color-text-muted)' }}>
                গড় অর্ডার মূল্য
              </span>
              <div className="stat-value">{formatTaka(stats.avgOrder)}</div>
              <span style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>
                প্রতি সফল অর্ডারে
              </span>
            </div>
          </div>

          <div className="form-grid-2">
            {/* Category Breakdown */}
            <div className="card" style={{ padding: 20 }}>
              <h2 style={{ fontSize: 17, fontWeight: 700, marginBottom: 14 }}>
                ক্যাটাগরি অনুযায়ী পণ্যের সংখ্যা
              </h2>
              <div style={{ display: 'grid', gap: 12 }}>
                {CATEGORIES.map((cat) => {
                  const count = products.filter((p) => p.category === cat.id).length;
                  const pct = products.length
                    ? Math.round((count / products.length) * 100)
                    : 0;
                  return (
                    <div key={cat.id}>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          fontSize: 13.5,
                          marginBottom: 4,
                        }}
                      >
                        <strong>{cat.name}</strong>
                        <span>
                          {toBengaliDigits(count)}টি ({toBengaliDigits(pct)}%)
                        </span>
                      </div>
                      <div
                        style={{
                          height: 8,
                          background: 'var(--color-surface-alt)',
                          borderRadius: 'var(--radius-full)',
                          overflow: 'hidden',
                        }}
                      >
                        <div
                          style={{
                            width: `${pct}%`,
                            height: '100%',
                            background: 'var(--color-primary)',
                            borderRadius: 'var(--radius-full)',
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Recent Orders Summary */}
            <div className="card" style={{ padding: 20 }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 14,
                }}
              >
                <h2 style={{ fontSize: 17, fontWeight: 700 }}>সাম্প্রতিক অর্ডারসমূহ</h2>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => setActiveTab('orders')}
                >
                  সব দেখুন →
                </button>
              </div>
              <div style={{ display: 'grid', gap: 10 }}>
                {orders.slice(0, 5).map((order) => (
                  <div
                    key={order.id}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '10px 12px',
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--color-bg)',
                      fontSize: 13.5,
                    }}
                  >
                    <div>
                      <strong>{order.id}</strong> — {order.customer.name}
                      <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>
                        {formatBengaliDate(order.createdAt)}
                      </div>
                    </div>
                    <strong style={{ color: 'var(--color-primary)' }}>
                      {formatTaka(order.total)}
                    </strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== TAB 2: Products Management ==================== */}
      {activeTab === 'products' && (
        <div className="fade-up">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 12,
              marginBottom: 16,
            }}
          >
            <input
              type="search"
              className="form-input"
              style={{ maxWidth: 320 }}
              placeholder="পণ্য বা ব্র্যান্ড খুঁজুন..."
              value={productQuery}
              onChange={(e) => setProductQuery(e.target.value)}
            />
            <button
              id="admin-add-product-btn"
              type="button"
              className="btn btn-primary"
              onClick={openAddModal}
            >
              <Plus size={16} /> নতুন পণ্য যোগ করুন
            </button>
          </div>

          <div className="data-table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>পণ্য</th>
                  <th>ক্যাটাগরি</th>
                  <th>মূল্য</th>
                  <th>স্টক</th>
                  <th>ট্যাগ</th>
                  <th>অ্যাকশন</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <ProductImage
                          src={p.images?.[0]}
                          alt={p.name}
                          style={{
                            width: 44,
                            height: 44,
                            borderRadius: 6,
                            objectFit: 'cover',
                            flexShrink: 0,
                          }}
                        />
                        <div>
                          <div style={{ fontWeight: 600 }}>{p.name}</div>
                          <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>
                            {p.brand} • {p.sku}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>{getCategoryName(p.category)}</td>
                    <td>
                      <strong>{formatTaka(p.price)}</strong>
                      {p.originalPrice > p.price && (
                        <div
                          style={{
                            fontSize: 12,
                            color: 'var(--color-text-muted)',
                            textDecoration: 'line-through',
                          }}
                        >
                          {formatTaka(p.originalPrice)}
                        </div>
                      )}
                    </td>
                    <td>
                      <span
                        className={`badge ${
                          p.stock === 0
                            ? 'badge-danger'
                            : p.stock <= 10
                            ? 'badge-warning'
                            : 'badge-success'
                        }`}
                      >
                        {toBengaliDigits(p.stock)} টি
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                        {p.isFeatured && <span className="badge badge-primary">ফিচার্ড</span>}
                        {p.isFlashSale && <span className="badge badge-sale">ফ্ল্যাশ</span>}
                        {p.isBestSeller && <span className="badge badge-warning">বেস্ট</span>}
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          onClick={() => openEditModal(p)}
                          aria-label="এডিট"
                        >
                          <Pencil size={14} /> এডিট
                        </button>
                        <button
                          type="button"
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDeleteProduct(p)}
                          aria-label="মুছুন"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ==================== TAB 3: Orders Management ==================== */}
      {activeTab === 'orders' && (
        <div className="fade-up">
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
            <button
              type="button"
              className={`chip-btn ${orderStatusFilter === 'all' ? 'active' : ''}`}
              onClick={() => setOrderStatusFilter('all')}
            >
              সব অর্ডার ({toBengaliDigits(orders.length)})
            </button>
            {ORDER_STATUS_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                className={`chip-btn ${orderStatusFilter === opt.value ? 'active' : ''}`}
                onClick={() => setOrderStatusFilter(opt.value)}
              >
                {opt.shortLabel}
              </button>
            ))}
          </div>

          <div className="data-table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>অর্ডার আইডি</th>
                  <th>গ্রাহক</th>
                  <th>পেমেন্ট</th>
                  <th>মোট টাকা</th>
                  <th>স্ট্যাটাস পরিবর্তন</th>
                  <th>বিস্তারিত</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => (
                  <React.Fragment key={order.id}>
                    <tr>
                      <td>
                        <strong style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                          {order.id}
                        </strong>
                        <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>
                          {formatBengaliDate(order.createdAt)}
                        </div>
                      </td>
                      <td>
                        <div style={{ fontWeight: 600 }}>{order.customer.name}</div>
                        <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>
                          {order.customer.phone} • {order.customer.areaLabel}
                        </div>
                      </td>
                      <td>
                        {order.paymentMethod === 'bkash' ? (
                          <div>
                            <span
                              className="badge"
                              style={{ background: 'var(--color-bkash-soft)', color: 'var(--color-bkash)' }}
                            >
                              বিকাশ
                            </span>
                            <div style={{ fontSize: 11.5, marginTop: 3 }}>
                              TrxID: <strong>{order.bkashTrxId}</strong>
                            </div>
                          </div>
                        ) : (
                          <span className="badge badge-neutral">ক্যাশ অন ডেলিভারি</span>
                        )}
                      </td>
                      <td>
                        <strong style={{ color: 'var(--color-primary)' }}>
                          {formatTaka(order.total)}
                        </strong>
                        <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>
                          {toBengaliDigits(order.items.length)} ধরনের পণ্য
                        </div>
                      </td>
                      <td>
                        <select
                          className="form-select"
                          style={{ padding: '6px 10px', fontSize: 13, minWidth: 185 }}
                          value={order.status}
                          onChange={(e) =>
                            updateOrderStatus(order.id, e.target.value)
                          }
                        >
                          {ORDER_STATUS_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          onClick={() =>
                            setExpandedOrderId((cur) =>
                              cur === order.id ? null : order.id
                            )
                          }
                        >
                          {expandedOrderId === order.id ? 'বন্ধ' : 'দেখুন'}
                        </button>
                      </td>
                    </tr>

                    {expandedOrderId === order.id && (
                      <tr>
                        <td colSpan={6} style={{ background: 'var(--color-bg)' }}>
                          <div style={{ display: 'grid', gap: 10 }}>
                            <div style={{ fontSize: 13.5 }}>
                              <strong>ঠিকানা:</strong> {order.customer.address} (
                              {order.customer.areaLabel})
                              {order.note && (
                                <span style={{ marginLeft: 12 }}>
                                  • <strong>নোট:</strong> {order.note}
                                </span>
                              )}
                            </div>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                              {order.items.map((item) => (
                                <div
                                  key={item.productId}
                                  style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 8,
                                    background: '#fff',
                                    padding: '6px 10px',
                                    borderRadius: 8,
                                    border: '1px solid var(--color-border)',
                                    fontSize: 13,
                                  }}
                                >
                                  <ProductImage
                                    src={item.image}
                                    alt={item.name}
                                    style={{ width: 32, height: 32, borderRadius: 4, objectFit: 'cover' }}
                                  />
                                  <span>
                                    {item.name} × {toBengaliDigits(item.quantity)} (
                                    {formatTaka(item.price * item.quantity)})
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ==================== Add/Edit Product Modal ==================== */}
      {modalOpen && (
        <div
          className="modal-backdrop"
          onClick={() => setModalOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div className="modal-panel fade-up" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 18,
              }}
            >
              <h2 style={{ fontSize: 19, fontWeight: 700 }}>
                {editingId ? 'পণ্য সম্পাদনা করুন' : 'নতুন পণ্য যোগ করুন'}
              </h2>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setModalOpen(false)}
                aria-label="বন্ধ করুন"
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} style={{ display: 'grid', gap: 14 }}>
              <div className="form-group">
                <label className="form-label">পণ্যের নাম (বাংলায়) *</label>
                <input
                  className="form-input"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="যেমন: প্রিমিয়াম কটন পাঞ্জাবি"
                />
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label className="form-label">ক্যাটাগরি *</label>
                  <select
                    className="form-select"
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">ব্র্যান্ড *</label>
                  <input
                    className="form-input"
                    required
                    value={form.brand}
                    onChange={(e) => setForm({ ...form, brand: e.target.value })}
                    placeholder="যেমন: আড়ং / ওয়ালটন"
                  />
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label className="form-label">বিক্রয় মূল্য (৳) *</label>
                  <input
                    type="number"
                    min={1}
                    required
                    className="form-input"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">আসল মূল্য / পূর্বের দাম (৳)</label>
                  <input
                    type="number"
                    min={1}
                    className="form-input"
                    value={form.originalPrice}
                    onChange={(e) =>
                      setForm({ ...form, originalPrice: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label className="form-label">স্টক সংখ্যা *</label>
                  <input
                    type="number"
                    min={0}
                    required
                    className="form-input"
                    value={form.stock}
                    onChange={(e) => setForm({ ...form, stock: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">প্রধান ছবির URL (Unsplash)</label>
                  <input
                    className="form-input"
                    value={form.image1}
                    onChange={(e) => setForm({ ...form, image1: e.target.value })}
                    placeholder="https://images.unsplash.com/..."
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">সংক্ষিপ্ত বিবরণ</label>
                <input
                  className="form-input"
                  value={form.shortDesc}
                  onChange={(e) => setForm({ ...form, shortDesc: e.target.value })}
                  placeholder="পণ্যের মূল বৈশিষ্ট্য..."
                />
              </div>

              <div className="form-group">
                <label className="form-label">বিস্তারিত বিবরণ</label>
                <textarea
                  rows={3}
                  className="form-textarea"
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                />
              </div>

              <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 14 }}>
                  <input
                    type="checkbox"
                    checked={form.isFeatured}
                    onChange={(e) =>
                      setForm({ ...form, isFeatured: e.target.checked })
                    }
                  />
                  ফিচার্ড পণ্য
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 14 }}>
                  <input
                    type="checkbox"
                    checked={form.isBestSeller}
                    onChange={(e) =>
                      setForm({ ...form, isBestSeller: e.target.checked })
                    }
                  />
                  বেস্ট সেলার
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 14 }}>
                  <input
                    type="checkbox"
                    checked={form.isFlashSale}
                    onChange={(e) =>
                      setForm({ ...form, isFlashSale: e.target.checked })
                    }
                  />
                  ফ্ল্যাশ সেল
                </label>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 8 }}>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setModalOpen(false)}
                >
                  বাতিল
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingId ? 'পরিবর্তন সংরক্ষণ করুন' : 'পণ্য যোগ করুন'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
