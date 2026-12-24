import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, ShieldCheck } from 'lucide-react';
import { CATEGORIES } from '../../data/categories';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="brand-logo" style={{ marginBottom: 14 }}>
              <div className="brand-mark">A</div>
              <div className="brand-text">
                <span className="brand-name" style={{ color: '#ffffff' }}>
                  Adnan-<span style={{ color: '#6ee7b7' }}>ইকমার্স</span>
                </span>
                <span className="brand-tagline" style={{ color: '#9eb3a8' }}>
                  বাংলাদেশের বিশ্বস্ত অনলাইন শপিং
                </span>
              </div>
            </Link>
            <p style={{ fontSize: 13.5, lineHeight: 1.7, color: '#b7c8c0' }}>
              আধুনিক প্রযুক্তি, ঐতিহ্যবাহী পোশাক ও খাঁটি দেশীয় পণ্যের নির্ভরযোগ্য
              ঠিকানা Adnan-ইকমার্স। সারা বাংলাদেশে দ্রুত হোম ডেলিভারি ও সহজ রিটার্ন
              নিশ্চয়তা।
            </p>
            <div className="footer-payment-pills">
              <span className="payment-pill">ক্যাশ অন ডেলিভারি</span>
              <span className="payment-pill bkash">bKash বিকাশ</span>
            </div>
          </div>

          <div>
            <h4 className="footer-heading">ক্যাটাগরিসমূহ</h4>
            <ul className="footer-links">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link to={`/shop?category=${cat.id}`}>{cat.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">গ্রাহক সেবা</h4>
            <ul className="footer-links">
              <li>
                <Link to="/account">আমার অ্যাকাউন্ট</Link>
              </li>
              <li>
                <Link to="/account?tab=track">অর্ডার ট্র্যাকিং</Link>
              </li>
              <li>
                <Link to="/wishlist">উইশলিস্ট</Link>
              </li>
              <li>
                <Link to="/compare">পণ্য তুলনা করুন</Link>
              </li>
              <li>
                <Link to="/cart">শপিং কার্ট</Link>
              </li>
              <li>
                <Link to="/admin" style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <ShieldCheck size={14} /> অ্যাডমিন প্যানেল
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">যোগাযোগ</h4>
            <ul className="footer-links">
              <li style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                <MapPin size={16} style={{ marginTop: 3, flexShrink: 0, color: '#6ee7b7' }} />
                <span>বাড়ি ৪২, রোড ১১, ধানমন্ডি, ঢাকা-১২০৯, বাংলাদেশ</span>
              </li>
              <li style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <Phone size={15} style={{ flexShrink: 0, color: '#6ee7b7' }} />
                <span>হটলাইন: ০১৭১২-৩৪৫৬৭৮</span>
              </li>
              <li style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <Mail size={15} style={{ flexShrink: 0, color: '#6ee7b7' }} />
                <span>support@adnan-ecommerce.bd</span>
              </li>
              <li style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <Clock size={15} style={{ flexShrink: 0, color: '#6ee7b7' }} />
                <span>সকাল ৯টা – রাত ১০টা (প্রতিদিন)</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© ২০২৬ Adnan-ইকমার্স। সর্বস্বত্ব সংরক্ষিত।</span>
          <span>বাংলাদেশে ভালোবাসায় তৈরি • ক্যাশ অন ডেলিভারি ও বিকাশ সুবিধা</span>
        </div>
      </div>
    </footer>
  );
}
