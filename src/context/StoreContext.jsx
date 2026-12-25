import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import { INITIAL_PRODUCTS } from '../data/products';
import {
  INITIAL_ORDERS,
  PROMO_CODES,
  FREE_DELIVERY_THRESHOLD,
  DELIVERY_AREAS,
} from '../data/areas';
import { loadFromStorage, saveToStorage } from '../utils/storage';
import { generateOrderId } from '../utils/format';

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [products, setProducts] = useState(() =>
    loadFromStorage('products', INITIAL_PRODUCTS)
  );
  const [cart, setCart] = useState(() => loadFromStorage('cart', []));
  const [wishlist, setWishlist] = useState(() => loadFromStorage('wishlist', []));
  const [compareIds, setCompareIds] = useState(() => loadFromStorage('compare', []));
  const [orders, setOrders] = useState(() =>
    loadFromStorage('orders', INITIAL_ORDERS)
  );
  const [users, setUsers] = useState(() => loadFromStorage('users', []));
  const [currentUser, setCurrentUser] = useState(() =>
    loadFromStorage('currentUser', null)
  );
  const [appliedPromo, setAppliedPromo] = useState(() =>
    loadFromStorage('promo', '')
  );
  const [selectedAreaId, setSelectedAreaId] = useState(() =>
    loadFromStorage('areaId', DELIVERY_AREAS[0].id)
  );
  const [newsletterEmails, setNewsletterEmails] = useState(() =>
    loadFromStorage('newsletter', [])
  );
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  // Persist to localStorage
  useEffect(() => saveToStorage('products', products), [products]);
  useEffect(() => saveToStorage('cart', cart), [cart]);
  useEffect(() => saveToStorage('wishlist', wishlist), [wishlist]);
  useEffect(() => saveToStorage('compare', compareIds), [compareIds]);
  useEffect(() => saveToStorage('orders', orders), [orders]);
  useEffect(() => saveToStorage('users', users), [users]);
  useEffect(() => saveToStorage('currentUser', currentUser), [currentUser]);
  useEffect(() => saveToStorage('promo', appliedPromo), [appliedPromo]);
  useEffect(() => saveToStorage('areaId', selectedAreaId), [selectedAreaId]);
  useEffect(() => saveToStorage('newsletter', newsletterEmails), [newsletterEmails]);

  const showToast = useCallback((message, type = 'success') => {
    const id = `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // ---------- Cart Actions ----------
  const addToCart = useCallback(
    (product, quantity = 1, openDrawer = false) => {
      if (!product || product.stock <= 0) {
        showToast('দুঃখিত, এই পণ্যটি বর্তমানে স্টকে নেই', 'error');
        return false;
      }

      setCart((prev) => {
        const existing = prev.find((item) => item.productId === product.id);
        if (existing) {
          const nextQty = Math.min(existing.quantity + quantity, product.stock);
          return prev.map((item) =>
            item.productId === product.id ? { ...item, quantity: nextQty } : item
          );
        }
        return [
          ...prev,
          { productId: product.id, quantity: Math.min(quantity, product.stock) },
        ];
      });

      showToast(`"${product.name}" কার্টে যোগ হয়েছে`, 'success');
      if (openDrawer) setIsCartDrawerOpen(true);
      return true;
    },
    [showToast]
  );

  const updateCartQuantity = useCallback(
    (productId, nextQty) => {
      const product = products.find((p) => p.id === productId);
      if (nextQty <= 0) {
        setCart((prev) => prev.filter((item) => item.productId !== productId));
        return;
      }
      const maxStock = product ? product.stock : 99;
      const clamped = Math.min(nextQty, maxStock);
      setCart((prev) =>
        prev.map((item) =>
          item.productId === productId ? { ...item, quantity: clamped } : item
        )
      );
    },
    [products]
  );

  const removeFromCart = useCallback(
    (productId) => {
      setCart((prev) => prev.filter((item) => item.productId !== productId));
      showToast('পণ্যটি কার্ট থেকে সরানো হয়েছে', 'info');
    },
    [showToast]
  );

  const clearCart = useCallback(() => {
    setCart([]);
    setAppliedPromo('');
  }, []);

  // Hydrated cart items with latest product details
  const cartItems = useMemo(() => {
    return cart
      .map((entry) => {
        const product = products.find((p) => p.id === entry.productId);
        if (!product) return null;
        return {
          ...entry,
          product,
          lineTotal: product.price * entry.quantity,
        };
      })
      .filter(Boolean);
  }, [cart, products]);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const cartSubtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.lineTotal, 0),
    [cartItems]
  );

  const selectedArea = useMemo(
    () => DELIVERY_AREAS.find((a) => a.id === selectedAreaId) || DELIVERY_AREAS[0],
    [selectedAreaId]
  );

  const applyPromoCode = useCallback(
    (rawCode) => {
      const code = (rawCode || '').trim().toUpperCase();
      if (!code) {
        showToast('অনুগ্রহ করে প্রোমো কোড লিখুন', 'error');
        return { ok: false, message: 'প্রোমো কোড খালি' };
      }
      const promo = PROMO_CODES[code];
      if (!promo) {
        showToast('দুঃখিত, এই প্রোমো কোডটি সঠিক নয়', 'error');
        return { ok: false, message: 'সঠিক প্রোমো কোড নয়' };
      }
      if (cartSubtotal < promo.minOrder) {
        showToast(`এই কোডের জন্য ন্যূনতম ৳${promo.minOrder} অর্ডার প্রয়োজন`, 'error');
        return { ok: false, message: 'ন্যূনতম অর্ডার পূরণ হয়নি' };
      }
      setAppliedPromo(code);
      showToast(`প্রোমো কোড ${code} সফলভাবে প্রয়োগ হয়েছে!`, 'success');
      return { ok: true, promo };
    },
    [cartSubtotal, showToast]
  );

  const removePromoCode = useCallback(() => {
    setAppliedPromo('');
    showToast('প্রোমো কোড সরানো হয়েছে', 'info');
  }, [showToast]);

  const cartSummary = useMemo(() => {
    const promoObj = appliedPromo ? PROMO_CODES[appliedPromo] : null;
    let discount = 0;
    let isFreeShipByPromo = false;

    if (promoObj && cartSubtotal >= promoObj.minOrder) {
      if (promoObj.type === 'percent') {
        discount = Math.round((cartSubtotal * promoObj.value) / 100);
      } else if (promoObj.type === 'freeship') {
        isFreeShipByPromo = true;
      }
    }

    const baseDelivery = cartSubtotal === 0 ? 0 : selectedArea.fee;
    const deliveryFee =
      cartSubtotal === 0 ||
      cartSubtotal >= FREE_DELIVERY_THRESHOLD ||
      isFreeShipByPromo
        ? 0
        : baseDelivery;

    const total = Math.max(0, cartSubtotal - discount + deliveryFee);

    return {
      subtotal: cartSubtotal,
      discount,
      deliveryFee,
      total,
      promoObj,
      freeDeliveryRemaining: Math.max(0, FREE_DELIVERY_THRESHOLD - cartSubtotal),
    };
  }, [appliedPromo, cartSubtotal, selectedArea]);

  // ---------- Wishlist Actions ----------
  const toggleWishlist = useCallback(
    (productId) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          showToast('উইশলিস্ট থেকে সরানো হয়েছে', 'info');
          return prev.filter((id) => id !== productId);
        }
        showToast('উইশলিস্টে সংরক্ষণ করা হয়েছে', 'success');
        return [...prev, productId];
      });
    },
    [showToast]
  );

  // ---------- Compare Actions ----------
  const toggleCompare = useCallback(
    (productId) => {
      setCompareIds((prev) => {
        if (prev.includes(productId)) {
          showToast('তুলনা তালিকা থেকে সরানো হয়েছে', 'info');
          return prev.filter((id) => id !== productId);
        }
        if (prev.length >= 4) {
          showToast('সর্বোচ্চ ৪টি পণ্য একসাথে তুলনা করা যাবে', 'error');
          return prev;
        }
        showToast('পণ্যটি তুলনা তালিকায় যোগ হয়েছে', 'success');
        return [...prev, productId];
      });
    },
    [showToast]
  );

  const clearCompare = useCallback(() => {
    setCompareIds([]);
    showToast('তুলনা তালিকা খালি করা হয়েছে', 'info');
  }, [showToast]);

  // ---------- Reviews ----------
  const addProductReview = useCallback(
    (productId, { user, rating, comment }) => {
      const review = {
        id: `rev_${Date.now()}`,
        user: user.trim() || 'গ্রাহক',
        rating: Number(rating) || 5,
        date: new Date().toISOString().slice(0, 10),
        comment: comment.trim(),
      };
      setProducts((prev) =>
        prev.map((p) => {
          if (p.id !== productId) return p;
          const nextReviews = [review, ...(p.reviews || [])];
          const totalRating =
            p.rating * p.reviewCount + review.rating;
          const nextCount = p.reviewCount + 1;
          return {
            ...p,
            reviews: nextReviews,
            reviewCount: nextCount,
            rating: Number((totalRating / nextCount).toFixed(1)),
          };
        })
      );
      showToast('আপনার মূল্যবান রিভিউয়ের জন্য ধন্যবাদ!', 'success');
    },
    [showToast]
  );

  // ---------- Orders ----------
  const placeOrder = useCallback(
    ({ customer, paymentMethod, bkashSender, bkashTrxId, note }) => {
      const areaObj =
        DELIVERY_AREAS.find((a) => a.id === customer.areaId) || selectedArea;
      const orderId = generateOrderId();

      const promoObj = appliedPromo ? PROMO_CODES[appliedPromo] : null;
      let discount = 0;
      let isFreeShipByPromo = false;
      if (promoObj && cartSubtotal >= promoObj.minOrder) {
        if (promoObj.type === 'percent') {
          discount = Math.round((cartSubtotal * promoObj.value) / 100);
        } else if (promoObj.type === 'freeship') {
          isFreeShipByPromo = true;
        }
      }
      const deliveryFee =
        cartSubtotal >= FREE_DELIVERY_THRESHOLD || isFreeShipByPromo
          ? 0
          : areaObj.fee;
      const total = Math.max(0, cartSubtotal - discount + deliveryFee);

      const newOrder = {
        id: orderId,
        createdAt: new Date().toISOString(),
        status: 'pending',
        userId: currentUser?.id || null,
        customer: {
          ...customer,
          areaLabel: areaObj.label,
        },
        paymentMethod,
        bkashSender: paymentMethod === 'bkash' ? bkashSender : '',
        bkashTrxId: paymentMethod === 'bkash' ? bkashTrxId : '',
        items: cartItems.map((ci) => ({
          productId: ci.product.id,
          name: ci.product.name,
          price: ci.product.price,
          quantity: ci.quantity,
          image: ci.product.images[0],
        })),
        subtotal: cartSubtotal,
        discount,
        promoCode: discount > 0 || isFreeShipByPromo ? appliedPromo : '',
        deliveryFee,
        total,
        note: note || '',
      };

      // Deduct stock and increment soldCount
      setProducts((prev) =>
        prev.map((p) => {
          const ordered = cartItems.find((ci) => ci.product.id === p.id);
          if (!ordered) return p;
          return {
            ...p,
            stock: Math.max(0, p.stock - ordered.quantity),
            soldCount: (p.soldCount || 0) + ordered.quantity,
          };
        })
      );

      setOrders((prev) => [newOrder, ...prev]);

      // Send order to server (Telegram notify + Google Sheet log)
      fetch('https://adnan-orders.hmmd72738.workers.dev/', {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(newOrder),
      }).catch(() => {});
      clearCart();
      showToast(`অর্ডার সফলভাবে সম্পন্ন হয়েছে! অর্ডার আইডি: ${orderId}`, 'success');
      return newOrder;
    },
    [
      appliedPromo,
      cartItems,
      cartSubtotal,
      clearCart,
      currentUser,
      selectedArea,
      showToast,
    ]
  );

  const updateOrderStatus = useCallback(
    (orderId, nextStatus) => {
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status: nextStatus } : o))
      );
      showToast(`অর্ডার ${orderId} এর স্ট্যাটাস আপডেট হয়েছে`, 'success');
    },
    [showToast]
  );

  // ---------- Auth (localStorage-based, free) ----------
  const registerUser = useCallback(
    ({ name, phone, email, password, address }) => {
      const normalizedEmail = email.trim().toLowerCase();
      const exists = users.find(
        (u) => u.email === normalizedEmail || u.phone === phone.trim()
      );
      if (exists) {
        return {
          ok: false,
          message: 'এই ইমেইল বা মোবাইল নম্বর দিয়ে ইতিমধ্যে অ্যাকাউন্ট খোলা আছে',
        };
      }
      const newUser = {
        id: `usr_${Date.now()}`,
        name: name.trim(),
        phone: phone.trim(),
        email: normalizedEmail,
        password,
        address: (address || '').trim(),
        createdAt: new Date().toISOString(),
      };
      setUsers((prev) => [...prev, newUser]);
      setCurrentUser(newUser);
      showToast(`স্বাগতম, ${newUser.name}! আপনার অ্যাকাউন্ট তৈরি হয়েছে`, 'success');
      return { ok: true, user: newUser };
    },
    [users, showToast]
  );

  const loginUser = useCallback(
    ({ identifier, password }) => {
      const needle = identifier.trim().toLowerCase();
      const found = users.find(
        (u) =>
          (u.email === needle || u.phone === identifier.trim()) &&
          u.password === password
      );
      if (!found) {
        return {
          ok: false,
          message: 'ইমেইল/মোবাইল নম্বর অথবা পাসওয়ার্ড সঠিক নয়',
        };
      }
      setCurrentUser(found);
      showToast(`স্বাগতম ফিরে আসার জন্য, ${found.name}!`, 'success');
      return { ok: true, user: found };
    },
    [users, showToast]
  );

  const logoutUser = useCallback(() => {
    setCurrentUser(null);
    showToast('সফলভাবে লগআউট সম্পন্ন হয়েছে', 'info');
  }, [showToast]);

  const updateProfile = useCallback(
    (updates) => {
      if (!currentUser) return;
      const updated = { ...currentUser, ...updates };
      setCurrentUser(updated);
      setUsers((prev) => prev.map((u) => (u.id === updated.id ? updated : u)));
      showToast('প্রোফাইল তথ্য সফলভাবে আপডেট হয়েছে', 'success');
    },
    [currentUser, showToast]
  );

  // ---------- Admin Product CRUD ----------
  const addProduct = useCallback(
    (productData) => {
      const newProduct = {
        ...productData,
        id: `prd-${Date.now()}`,
        sku: productData.sku || `ADN-${Math.floor(1000 + Math.random() * 9000)}`,
        rating: Number(productData.rating) || 4.7,
        reviewCount: Number(productData.reviewCount) || 0,
        popularity: Number(productData.popularity) || 85,
        soldCount: Number(productData.soldCount) || 0,
        reviews: [],
      };
      setProducts((prev) => [newProduct, ...prev]);
      showToast(`নতুন পণ্য "${newProduct.name}" যোগ করা হয়েছে`, 'success');
      return newProduct;
    },
    [showToast]
  );

  const updateProduct = useCallback(
    (productId, updates) => {
      setProducts((prev) =>
        prev.map((p) => (p.id === productId ? { ...p, ...updates } : p))
      );
      showToast('পণ্যের তথ্য সফলভাবে আপডেট হয়েছে', 'success');
    },
    [showToast]
  );

  const deleteProduct = useCallback(
    (productId) => {
      setProducts((prev) => prev.filter((p) => p.id !== productId));
      setCart((prev) => prev.filter((c) => c.productId !== productId));
      setWishlist((prev) => prev.filter((id) => id !== productId));
      setCompareIds((prev) => prev.filter((id) => id !== productId));
      showToast('পণ্যটি মুছে ফেলা হয়েছে', 'info');
    },
    [showToast]
  );

  // ---------- Newsletter ----------
  const subscribeNewsletter = useCallback(
    (email) => {
      const clean = email.trim().toLowerCase();
      if (!clean || !clean.includes('@')) {
        showToast('সঠিক ইমেইল ঠিকানা লিখুন', 'error');
        return false;
      }
      if (!newsletterEmails.includes(clean)) {
        setNewsletterEmails((prev) => [...prev, clean]);
      }
      showToast('নিউজলেটারে সাবস্ক্রাইব সফল! প্রোমো কোড: ADNAN10', 'success');
      return true;
    },
    [newsletterEmails, showToast]
  );

  const value = {
    products,
    cartItems,
    cartCount,
    cartSummary,
    appliedPromo,
    selectedAreaId,
    setSelectedAreaId,
    selectedArea,
    wishlist,
    compareIds,
    orders,
    currentUser,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    toasts,
    showToast,
    dismissToast,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    applyPromoCode,
    removePromoCode,
    toggleWishlist,
    toggleCompare,
    clearCompare,
    addProductReview,
    placeOrder,
    updateOrderStatus,
    registerUser,
    loginUser,
    logoutUser,
    updateProfile,
    addProduct,
    updateProduct,
    deleteProduct,
    subscribeNewsletter,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
