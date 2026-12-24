import React, { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Search,
  ShoppingBag,
  Heart,
  GitCompareArrows,
  User,
  Truck,
  ShieldCheck,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatTaka, toBengaliDigits } from '../../utils/format';
import ProductImage from '../common/ProductImage';

export default function Header() {
  const {
    products,
    cartCount,
    wishlist,
    compareIds,
    currentUser,
    setIsCartDrawerOpen,
  } = useStore();
  const [query, setQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const searchRef = useRef(null);
  const navigate = useNavigate();

  const matches = query.trim().length > 0
    ? products
        .filter((p) => {
          const q = query.trim().toLowerCase();
          return (
            p.name.toLowerCase().includes(q) ||
            p.brand.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q)
          );
        })
        .slice(0, 5)
    : [];

  useEffect(() => {
    function handleOutside(e) {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setShowDropdown(false);
    navigate(`/shop${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ''}`);
  };

  return (
    <>
      <div className="announcement-bar">
        <div className="container announcement-inner">
          <div className="announcement-promo">
            <Truck size={15} />
            <span>
              ৳২,০০০+ অর্ডারে ফ্রি ডেলিভারি! ১০% ছাড়ের প্রোমো কোড:{' '}
              <span className="promo-pill">ADNAN10</span>
            </span>
          </div>
          <div className="announcement-links">
            <Link to="/account?tab=track">অর্ডার ট্র্যাক করুন</Link>
            <Link to="/compare">পণ্য তুলনা</Link>
            <Link to="/admin" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <ShieldCheck size={13} />
              অ্যাডমিন প্যানেল
            </Link>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="container">
          <div className="header-main">
            <Link to="/" className="brand-logo" aria-label="Adnan-ইকমার্স হোম">
              <div className="brand-mark">A</div>
              <div className="brand-text">
                <span className="brand-name">
                  Adnan-<span>ইকমার্স</span>
                </span>
                <span className="brand-tagline">বিশ্বস্ত অনলাইন শপিং</span>
              </div>
            </Link>

            <div className="header-search-wrap" ref={searchRef}>
              <form className="header-search-form" onSubmit={handleSearchSubmit}>
                <input
                  id="header-search-input"
                  type="search"
                  className="header-search-input"
                  placeholder="পণ্য, ব্র্যান্ড বা ক্যাটাগরি খুঁজুন (যেমন: মধু, পাঞ্জাবি, স্মার্টওয়াচ)..."
                  value={query}
                  onFocus={() => setShowDropdown(true)}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setShowDropdown(true);
                  }}
                />
                <button
                  type="submit"
                  className="header-search-btn"
                  aria-label="খুঁজুন"
                >
                  <Search size={16} />
                </button>
              </form>

              {showDropdown && query.trim().length > 0 && (
                <div className="search-dropdown">
                  {matches.length > 0 ? (
                    <>
                      {matches.map((item) => (
                        <Link
                          key={item.id}
                          to={`/product/${item.id}`}
                          className="search-dropdown-item"
                          onClick={() => {
                            setShowDropdown(false);
                            setQuery('');
                          }}
                        >
                          <ProductImage
                            src={item.images[0]}
                            alt={item.name}
                            className="search-dropdown-thumb"
                          />
                          <div className="search-dropdown-meta">
                            <div className="search-dropdown-name">{item.name}</div>
                            <div className="search-dropdown-price">
                              {formatTaka(item.price)}
                            </div>
                          </div>
                        </Link>
                      ))}
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm btn-full"
                        style={{ padding: '10px', borderRadius: 0 }}
                        onClick={handleSearchSubmit}
                      >
                        "{query}" এর সব ফলাফল দেখুন →
                      </button>
                    </>
                  ) : (
                    <div style={{ padding: 16, fontSize: 13.5, color: 'var(--color-text-muted)' }}>
                      "{query}" নামে কোনো পণ্য পাওয়া যায়নি
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="header-actions">
              <nav className="header-nav" aria-label="প্রধান নেভিগেশন">
                <NavLink
                  to="/"
                  end
                  className={({ isActive }) =>
                    `header-nav-link ${isActive ? 'active' : ''}`
                  }
                >
                  হোম
                </NavLink>
                <NavLink
                  to="/shop"
                  className={({ isActive }) =>
                    `header-nav-link ${isActive ? 'active' : ''}`
                  }
                >
                  শপ
                </NavLink>
                <NavLink
                  to="/account?tab=track"
                  className="header-nav-link"
                >
                  ট্র্যাকিং
                </NavLink>
              </nav>

              <Link
                to="/compare"
                className="icon-btn"
                title="পণ্য তুলনা"
                aria-label="পণ্য তুলনা"
              >
                <GitCompareArrows size={20} />
                {compareIds.length > 0 && (
                  <span className="icon-btn-badge emerald">
                    {toBengaliDigits(compareIds.length)}
                  </span>
                )}
              </Link>

              <Link
                to="/wishlist"
                className="icon-btn"
                title="উইশলিস্ট"
                aria-label="উইশলিস্ট"
              >
                <Heart size={20} />
                {wishlist.length > 0 && (
                  <span className="icon-btn-badge">
                    {toBengaliDigits(wishlist.length)}
                  </span>
                )}
              </Link>

              <Link
                to="/account"
                className="icon-btn"
                title={currentUser ? currentUser.name : 'অ্যাকাউন্ট'}
                aria-label="অ্যাকাউন্ট"
              >
                <User size={20} />
              </Link>

              <button
                type="button"
                className="icon-btn"
                onClick={() => setIsCartDrawerOpen(true)}
                title="শপিং কার্ট"
                aria-label="শপিং কার্ট খুলুন"
              >
                <ShoppingBag size={20} />
                {cartCount > 0 && (
                  <span className="icon-btn-badge">
                    {toBengaliDigits(cartCount)}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Mobile Search Bar */}
          <div className="mobile-search-bar">
            <form className="header-search-form" onSubmit={handleSearchSubmit}>
              <input
                type="search"
                className="header-search-input"
                placeholder="পণ্য খুঁজুন..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button
                type="submit"
                className="header-search-btn"
                aria-label="খুঁজুন"
              >
                <Search size={15} />
              </button>
            </form>
          </div>
        </div>
      </header>
    </>
  );
}
