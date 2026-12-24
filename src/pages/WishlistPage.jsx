import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { toBengaliDigits } from '../utils/format';
import ProductCard from '../components/common/ProductCard';

export default function WishlistPage() {
  const { products, wishlist, addToCart } = useStore();
  const wishedProducts = products.filter((p) => wishlist.includes(p.id));

  const handleAddAll = () => {
    wishedProducts.forEach((p) => {
      if (p.stock > 0) addToCart(p, 1, false);
    });
  };

  return (
    <div className="container" style={{ paddingBottom: 56 }}>
      <div className="page-header">
        <nav className="breadcrumb" aria-label="ব্রেডক্রাম্ব">
          <Link to="/">হোম</Link>
          <span>/</span>
          <span className="breadcrumb-current">উইশলিস্ট</span>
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
              আমার উইশলিস্ট ({toBengaliDigits(wishedProducts.length)}টি পণ্য)
            </h1>
            <p className="section-subtitle">
              আপনার পছন্দের সংরক্ষিত পণ্যগুলো এখান থেকে সহজেই কার্টে যোগ করুন
            </p>
          </div>
          {wishedProducts.length > 0 && (
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={handleAddAll}
            >
              <ShoppingBag size={15} /> সবগুলো কার্টে যোগ করুন
            </button>
          )}
        </div>
      </div>

      {wishedProducts.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">
            <Heart size={30} />
          </div>
          <h2>উইশলিস্টে কোনো পণ্য নেই</h2>
          <p>
            যেসব পণ্য পরে কিনতে চান সেগুলোর হার্ট আইকনে ক্লিক করে উইশলিস্টে সংরক্ষণ
            করে রাখুন।
          </p>
          <Link to="/shop" className="btn btn-primary btn-lg">
            পণ্য দেখুন <ArrowRight size={17} />
          </Link>
        </div>
      ) : (
        <div className="product-grid">
          {wishedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
