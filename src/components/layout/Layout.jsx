import React from 'react';
import Header from './Header';
import Footer from './Footer';
import MobileBottomNav from './MobileBottomNav';
import CartDrawer from './CartDrawer';
import ToastContainer from '../common/ToastContainer';

export default function Layout({ children }) {
  return (
    <div className="app-shell">
      <Header />
      <main className="main-content">{children}</main>
      <Footer />
      <MobileBottomNav />
      <CartDrawer />
      <ToastContainer />
    </div>
  );
}
