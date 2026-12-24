import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { SlidersHorizontal, Search, RotateCcw, PackageSearch } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES, getCategoryName } from '../data/categories';
import { formatTaka, toBengaliDigits } from '../utils/format';
import ProductCard from '../components/common/ProductCard';

const PRICE_PRESETS = [
  { id: 'all', label: 'সব দাম', min: 0, max: 10000 },
  { id: 'under500', label: '৳৫০০-এর নিচে', min: 0, max: 500 },
  { id: '500-1500', label: '৳৫০০ – ৳১,৫০০', min: 500, max: 1500 },
  { id: '1500-3000', label: '৳১,৫০০ – ৳৩,০০০', min: 1500, max: 3000 },
  { id: '3000plus', label: '৳৩,০০০+', min: 3000, max: 100000 },
];

export default function ShopPage() {
  const { products } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();

  const [category, setCategory] = useState(searchParams.get('category') || 'all');
  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'popularity');
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(10000);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [saleOnly, setSaleOnly] = useState(searchParams.get('sale') === 'true');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Sync URL query params if user clicks category/search from header
  useEffect(() => {
    const urlCat = searchParams.get('category') || 'all';
    const urlQ = searchParams.get('q') || '';
    const urlSale = searchParams.get('sale') === 'true';
    const urlSort = searchParams.get('sort') || 'popularity';
    setCategory(urlCat);
    setSearch(urlQ);
    setSaleOnly(urlSale);
    setSortBy(urlSort);
  }, [searchParams]);

  const maxCatalogPrice = useMemo(
    () => Math.max(5000, ...products.map((p) => p.price)),
    [products]
  );

  const filteredProducts = useMemo(() => {
    const needle = search.trim().toLowerCase();
    let list = products.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (p.price < minPrice || p.price > maxPrice) return false;
      if (inStockOnly && p.stock <= 0) return false;
      if (saleOnly && !p.isFlashSale) return false;
      if (needle) {
        const hay = `${p.name} ${p.brand} ${p.category} ${getCategoryName(p.category)} ${p.shortDesc}`.toLowerCase();
        if (!hay.includes(needle)) return false;
      }
      return true;
    });

    switch (sortBy) {
      case 'price-asc':
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        list = [...list].sort((a, b) => b.rating - a.rating);
        break;
      case 'popularity':
      default:
        list = [...list].sort((a, b) => (b.popularity || 0) - (a.popularity || 0));
        break;
    }

    return list;
  }, [products, category, minPrice, maxPrice, inStockOnly, saleOnly, search, sortBy]);

  const resetFilters = () => {
    setCategory('all');
    setSearch('');
    setSortBy('popularity');
    setMinPrice(0);
    setMaxPrice(maxCatalogPrice);
    setInStockOnly(false);
    setSaleOnly(false);
    setSearchParams({});
  };

  const handleCategoryChange = (catId) => {
    setCategory(catId);
    const next = new URLSearchParams(searchParams);
    if (catId === 'all') next.delete('category');
    else next.set('category', catId);
    setSearchParams(next);
  };

  return (
    <div className="container" style={{ paddingBottom: 48 }}>
      <div className="page-header">
        <nav className="breadcrumb" aria-label="ব্রেডক্রাম্ব">
          <Link to="/">হোম</Link>
          <span>/</span>
          <span className="breadcrumb-current">
            {category === 'all' ? 'সকল পণ্য' : getCategoryName(category)}
          </span>
        </nav>

        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: 12,
            flexWrap: 'wrap',
          }}
        >
          <div>
            <h1 className="section-title">
              {category === 'all' ? 'সকল পণ্য' : getCategoryName(category)}
            </h1>
            <p className="section-subtitle">
              মোট {toBengaliDigits(filteredProducts.length)}টি পণ্য পাওয়া গেছে
            </p>
          </div>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            style={{ display: 'inline-flex' }}
            onClick={() => setMobileFilterOpen((o) => !o)}
          >
            <SlidersHorizontal size={15} />
            {mobileFilterOpen ? 'ফিল্টার লুকান' : 'ফিল্টার অপশন'}
          </button>
        </div>
      </div>

      <div className="shop-layout">
        {/* Sidebar Filters */}
        <aside
          className="filter-sidebar"
          style={{
            display: mobileFilterOpen ? 'flex' : undefined,
          }}
        >
          {/* Search */}
          <div>
            <div className="filter-group-title">পণ্য খুঁজুন</div>
            <div style={{ position: 'relative' }}>
              <input
                id="shop-search-input"
                type="search"
                className="form-input"
                style={{ paddingLeft: 36 }}
                placeholder="নাম বা ব্র্যান্ড লিখুন..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <Search
                size={16}
                style={{
                  position: 'absolute',
                  left: 11,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--color-text-muted)',
                }}
              />
            </div>
          </div>

          {/* Categories */}
          <div>
            <div className="filter-group-title">ক্যাটাগরি</div>
            <div className="filter-cat-list">
              <button
                type="button"
                className={`filter-cat-btn ${category === 'all' ? 'active' : ''}`}
                onClick={() => handleCategoryChange('all')}
              >
                <span>সকল ক্যাটাগরি</span>
                <span>{toBengaliDigits(products.length)}</span>
              </button>
              {CATEGORIES.map((cat) => {
                const count = products.filter((p) => p.category === cat.id).length;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    className={`filter-cat-btn ${category === cat.id ? 'active' : ''}`}
                    onClick={() => handleCategoryChange(cat.id)}
                  >
                    <span>{cat.name}</span>
                    <span>{toBengaliDigits(count)}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Price Range */}
          <div>
            <div className="filter-group-title">মূল্য সীমা (৳)</div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
              <input
                type="number"
                min={0}
                className="form-input"
                style={{ padding: '7px 10px' }}
                value={minPrice}
                onChange={(e) => setMinPrice(Math.max(0, Number(e.target.value) || 0))}
                placeholder="সর্বনিম্ন"
                aria-label="সর্বনিম্ন দাম"
              />
              <input
                type="number"
                min={0}
                className="form-input"
                style={{ padding: '7px 10px' }}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Math.max(0, Number(e.target.value) || 0))}
                placeholder="সর্বোচ্চ"
                aria-label="সর্বোচ্চ দাম"
              />
            </div>
            <input
              type="range"
              min={0}
              max={maxCatalogPrice}
              step={100}
              value={Math.min(maxPrice, maxCatalogPrice)}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              style={{ width: '100%', accentColor: 'var(--color-primary)', marginBottom: 8 }}
            />
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: 12.5,
                color: 'var(--color-text-muted)',
                marginBottom: 10,
              }}
            >
              <span>{formatTaka(minPrice)}</span>
              <span>{formatTaka(maxPrice)}</span>
            </div>
            <div className="price-chips">
              {PRICE_PRESETS.map((preset) => {
                const isActive =
                  minPrice === preset.min &&
                  (preset.id === 'all'
                    ? maxPrice >= maxCatalogPrice
                    : maxPrice === preset.max);
                return (
                  <button
                    key={preset.id}
                    type="button"
                    className={`chip-btn ${isActive ? 'active' : ''}`}
                    onClick={() => {
                      setMinPrice(preset.min);
                      setMaxPrice(
                        preset.id === 'all' ? maxCatalogPrice : preset.max
                      );
                    }}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Toggles */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                fontSize: 14,
                cursor: 'pointer',
              }}
            >
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                style={{ accentColor: 'var(--color-primary)', width: 16, height: 16 }}
              />
              শুধুমাত্র স্টকে আছে
            </label>
            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                fontSize: 14,
                cursor: 'pointer',
              }}
            >
              <input
                type="checkbox"
                checked={saleOnly}
                onChange={(e) => setSaleOnly(e.target.checked)}
                style={{ accentColor: 'var(--color-sale)', width: 16, height: 16 }}
              />
              শুধুমাত্র ফ্ল্যাশ সেল পণ্য
            </label>
          </div>

          <button
            type="button"
            className="btn btn-outline btn-sm btn-full"
            onClick={resetFilters}
          >
            <RotateCcw size={14} /> ফিল্টার রিসেট করুন
          </button>
        </aside>

        {/* Product List Column */}
        <div>
          <div className="shop-toolbar">
            <div style={{ fontSize: 14, color: 'var(--color-text-secondary)' }}>
              দেখানো হচ্ছে{' '}
              <strong style={{ color: 'var(--color-text)' }}>
                {toBengaliDigits(filteredProducts.length)}
              </strong>{' '}
              টি পণ্য
              {search && (
                <span>
                  {' '}
                  — অনুসন্ধান: <strong>"{search}"</strong>
                </span>
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <label htmlFor="shop-sort-select" style={{ fontSize: 13.5, fontWeight: 600 }}>
                সাজান:
              </label>
              <select
                id="shop-sort-select"
                className="form-select"
                style={{ width: 'auto', padding: '7px 12px', fontSize: 13.5 }}
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="popularity">জনপ্রিয়তা অনুযায়ী</option>
                <option value="price-asc">দাম: কম থেকে বেশি</option>
                <option value="price-desc">দাম: বেশি থেকে কম</option>
                <option value="rating">সর্বোচ্চ রেটিং</option>
              </select>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">
                <PackageSearch size={30} />
              </div>
              <h2>কোনো পণ্য পাওয়া যায়নি</h2>
              <p>
                আপনার নির্বাচিত ফিল্টার বা অনুসন্ধানের সাথে মিলে এমন কোনো পণ্য নেই।
                অনুগ্রহ করে ফিল্টার পরিবর্তন করে আবার চেষ্টা করুন।
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={resetFilters}
              >
                সব পণ্য দেখুন
              </button>
            </div>
          ) : (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  showFlashBar={saleOnly}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
