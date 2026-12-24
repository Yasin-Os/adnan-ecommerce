import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Store, ShoppingBag, Heart, User } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { toBengaliDigits } from '../../utils/format';

export default function MobileBottomNav() {
  const { cartCount, wishlist } = useStore();

  return (
    <nav className="mobile-bottom-nav" aria-label="মোবাইল নেভিগেশন">
      <NavLink
        to="/"
        end
        className={({ isActive }) => `bottom-nav-item ${isActive ? 'active' : ''}`}
      >
        <Home size={20} />
        <span>হোম</span>
      </NavLink>

      <NavLink
        to="/shop"
        className={({ isActive }) => `bottom-nav-item ${isActive ? 'active' : ''}`}
      >
        <Store size={20} />
        <span>শপ</span>
      </NavLink>

      <NavLink
        to="/cart"
        className={({ isActive }) => `bottom-nav-item ${isActive ? 'active' : ''}`}
      >
        <span className="bottom-nav-icon-wrap">
          <ShoppingBag size={20} />
          {cartCount > 0 && (
            <span className="bottom-nav-badge">{toBengaliDigits(cartCount)}</span>
          )}
        </span>
        <span>কার্ট</span>
      </NavLink>

      <NavLink
        to="/wishlist"
        className={({ isActive }) => `bottom-nav-item ${isActive ? 'active' : ''}`}
      >
        <span className="bottom-nav-icon-wrap">
          <Heart size={20} />
          {wishlist.length > 0 && (
            <span className="bottom-nav-badge">
              {toBengaliDigits(wishlist.length)}
            </span>
          )}
        </span>
        <span>উইশলিস্ট</span>
      </NavLink>

      <NavLink
        to="/account"
        className={({ isActive }) => `bottom-nav-item ${isActive ? 'active' : ''}`}
      >
        <User size={20} />
        <span>অ্যাকাউন্ট</span>
      </NavLink>
    </nav>
  );
}
