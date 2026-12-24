export const CATEGORIES = [
  {
    id: 'electronics',
    name: 'ইলেকট্রনিক্স',
    subtitle: 'স্মার্টফোন, অডিও ও গ্যাজেট',
    image:
      'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=600&q=80',
    accent: '#0B6E4F',
  },
  {
    id: 'fashion',
    name: 'ফ্যাশন',
    subtitle: 'পাঞ্জাবি, শাড়ি, জুতা ও ব্যাগ',
    image:
      'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=600&q=80',
    accent: '#9A3412',
  },
  {
    id: 'home',
    name: 'হোম ও লিভিং',
    subtitle: 'কিচেন, লাইটিং ও ঘর সাজানো',
    image:
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80',
    accent: '#1E40AF',
  },
  {
    id: 'beauty',
    name: 'বিউটি ও কেয়ার',
    subtitle: 'স্কিনকেয়ার, পারফিউম ও গ্রুমিং',
    image:
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80',
    accent: '#9D174D',
  },
  {
    id: 'grocery',
    name: 'গ্রোসারি ও খাবার',
    subtitle: 'খাঁটি মধু, ঘি, চা ও চাল',
    image:
      'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80',
    accent: '#B45309',
  },
];

export function getCategoryName(categoryId) {
  const found = CATEGORIES.find((c) => c.id === categoryId);
  return found ? found.name : 'অন্যান্য';
}
