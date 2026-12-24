export const DELIVERY_AREAS = [
  { id: 'dhaka-dhanmondi', label: 'ঢাকা — ধানমন্ডি / লালমাটিয়া', zone: 'dhaka', fee: 60 },
  { id: 'dhaka-gulshan', label: 'ঢাকা — গুলশান / বনানী / বারিধারা', zone: 'dhaka', fee: 60 },
  { id: 'dhaka-uttara', label: 'ঢাকা — উত্তরা', zone: 'dhaka', fee: 60 },
  { id: 'dhaka-mirpur', label: 'ঢাকা — মিরপুর / পল্লবী', zone: 'dhaka', fee: 60 },
  { id: 'dhaka-mohammadpur', label: 'ঢাকা — মোহাম্মদপুর / আদাবর', zone: 'dhaka', fee: 60 },
  { id: 'dhaka-bashundhara', label: 'ঢাকা — বসুন্ধরা আবাসিক / বাড্ডা', zone: 'dhaka', fee: 60 },
  { id: 'dhaka-motijheel', label: 'ঢাকা — মতিঝিল / রামপুরা / খিলগাঁও', zone: 'dhaka', fee: 60 },
  { id: 'dhaka-other', label: 'ঢাকা সিটির অন্যান্য এলাকা', zone: 'dhaka', fee: 60 },
  { id: 'chattogram', label: 'চট্টগ্রাম সিটি ও জেলা', zone: 'outside', fee: 120 },
  { id: 'sylhet', label: 'সিলেট সিটি ও জেলা', zone: 'outside', fee: 120 },
  { id: 'rajshahi', label: 'রাজশাহী সিটি ও জেলা', zone: 'outside', fee: 120 },
  { id: 'khulna', label: 'খুলনা সিটি ও জেলা', zone: 'outside', fee: 120 },
  { id: 'barishal', label: 'বরিশাল সিটি ও জেলা', zone: 'outside', fee: 120 },
  { id: 'rangpur', label: 'রংপুর সিটি ও জেলা', zone: 'outside', fee: 120 },
  { id: 'mymensingh', label: 'ময়মনসিংহ সিটি ও জেলা', zone: 'outside', fee: 120 },
  { id: 'cumilla', label: 'কুমিল্লা / গাজীপুর / নারায়ণগঞ্জ', zone: 'outside', fee: 100 },
  { id: 'other-bd', label: 'বাংলাদেশের অন্যান্য জেলা', zone: 'outside', fee: 120 },
];

export const FREE_DELIVERY_THRESHOLD = 2000;

export const PROMO_CODES = {
  ADNAN10: {
    code: 'ADNAN10',
    type: 'percent',
    value: 10,
    minOrder: 0,
    description: 'সব অর্ডারে ১০% বিশেষ ছাড়',
  },
  WELCOME15: {
    code: 'WELCOME15',
    type: 'percent',
    value: 15,
    minOrder: 1500,
    description: '৳১,৫০০+ অর্ডারে ১৫% স্বাগতম ছাড়',
  },
  FREESHIP: {
    code: 'FREESHIP',
    type: 'freeship',
    value: 0,
    minOrder: 500,
    description: '৳৫০০+ অর্ডারে ফ্রি ডেলিভারি',
  },
};

export const ORDER_STATUSES = [
  { key: 'pending', label: 'অর্ডার গৃহীত', desc: 'আপনার অর্ডারটি সফলভাবে জমা হয়েছে' },
  { key: 'confirmed', label: 'নিশ্চিতকৃত', desc: 'আমাদের টিম অর্ডারটি যাচাই ও নিশ্চিত করেছে' },
  { key: 'processing', label: 'প্যাকিং চলছে', desc: 'পণ্যগুলো মান যাচাই করে প্যাক করা হচ্ছে' },
  { key: 'shipped', label: 'ডেলিভারির পথে', desc: 'কুরিয়ার পার্টনারের কাছে হস্তান্তর করা হয়েছে' },
  { key: 'delivered', label: 'ডেলিভারি সম্পন্ন', desc: 'পণ্যটি আপনার ঠিকানায় পৌঁছে দেওয়া হয়েছে' },
];

export const BKASH_MERCHANT_NUMBER = '01712-345678';

export const HERO_SLIDES = [
  {
    id: 'slide-1',
    eyebrow: 'মৌসুমী মেগা কালেকশন ২০২৬',
    title: 'আধুনিক জীবনযাত্রার সব সেরা পণ্য এখন এক ছাদের নিচে',
    subtitle:
      'ইলেকট্রনিক্স, ঐতিহ্যবাহী ফ্যাশন থেকে শুরু করে খাঁটি দেশীয় গ্রোসারি — ১০০% আসল পণ্যের নিশ্চয়তা এবং দ্রুত হোম ডেলিভারি।',
    ctaLabel: 'এখনই শপিং করুন',
    ctaTo: '/shop',
    secondaryLabel: 'ফ্ল্যাশ সেল দেখুন',
    secondaryTo: '/shop?sale=true',
    image:
      'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1400&q=80',
    bgTone: '#0A3D2E',
  },
  {
    id: 'slide-2',
    eyebrow: 'স্মার্ট টেক ও অডিও ফেস্ট',
    title: 'নতুন প্রজন্মের স্মার্টওয়াচ ও ওয়্যারলেস অডিওতে ৪০% পর্যন্ত ছাড়',
    subtitle:
      'অফিসিয়াল ওয়ারেন্টিসহ প্রিমিয়াম গ্যাজেট। প্রোমো কোড ADNAN10 ব্যবহার করে পান অতিরিক্ত ১০% ছাড়।',
    ctaLabel: 'ইলেকট্রনিক্স দেখুন',
    ctaTo: '/shop?category=electronics',
    secondaryLabel: 'তুলনা করুন',
    secondaryTo: '/compare',
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1400&q=80',
    bgTone: '#1B2A41',
  },
  {
    id: 'slide-3',
    eyebrow: 'বাংলার ঐতিহ্য ও খাঁটি স্বাদ',
    title: 'সুন্দরবনের খাঁটি মধু, পাবনার ঘি ও ঢাকাই জামদানির সম্ভার',
    subtitle:
      'সরাসরি উৎপাদক ও তাঁতিদের কাছ থেকে সংগৃহীত খাঁটি ও প্রিমিয়াম মানের দেশীয় পণ্য। ৳২,০০০+ অর্ডারে ফ্রি ডেলিভারি।',
    ctaLabel: 'গ্রোসারি দেখুন',
    ctaTo: '/shop?category=grocery',
    secondaryLabel: 'ফ্যাশন কালেকশন',
    secondaryTo: '/shop?category=fashion',
    image:
      'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=1400&q=80',
    bgTone: '#5C2C0C',
  },
];

export const INITIAL_ORDERS = [
  {
    id: 'ADN-2026-1001',
    createdAt: '2026-12-20T11:30:00.000Z',
    status: 'shipped',
    customer: {
      name: 'তানভীর আহমেদ',
      phone: '01711223344',
      address: 'বাসা ২৪, রোড ৯/এ, ধানমন্ডি, ঢাকা',
      areaId: 'dhaka-dhanmondi',
      areaLabel: 'ঢাকা — ধানমন্ডি / লালমাটিয়া',
      email: 'tanvir@example.com',
    },
    paymentMethod: 'bkash',
    bkashSender: '01711223344',
    bkashTrxId: 'BKS8H92K1M',
    items: [
      {
        productId: 'el-1',
        name: 'অ্যামোলেড প্রো স্মার্টওয়াচ (ব্লুটুথ কলিং)',
        price: 3450,
        quantity: 1,
        image:
          'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=600&q=80',
      },
      {
        productId: 'gr-1',
        name: 'সুন্দরবনের খাঁটি প্রাকৃতিক মধু (৫০০ গ্রাম)',
        price: 680,
        quantity: 2,
        image:
          'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=600&q=80',
      },
    ],
    subtotal: 4810,
    discount: 481,
    promoCode: 'ADNAN10',
    deliveryFee: 0,
    total: 4329,
    note: 'দুপুরের পর ডেলিভারি করলে ভালো হয়',
  },
  {
    id: 'ADN-2026-1002',
    createdAt: '2026-12-22T15:45:00.000Z',
    status: 'confirmed',
    customer: {
      name: 'নুসরাত জাহান',
      phone: '01819556677',
      address: 'ফ্ল্যাট ৫বি, জিন্দাবাজার, সিলেট',
      areaId: 'sylhet',
      areaLabel: 'সিলেট সিটি ও জেলা',
      email: 'nusrat@example.com',
    },
    paymentMethod: 'cod',
    bkashSender: '',
    bkashTrxId: '',
    items: [
      {
        productId: 'fa-2',
        name: 'ঐতিহ্যবাহী ঢাকাই হাফ-সিল্ক জামদানি শাড়ি',
        price: 4200,
        quantity: 1,
        image:
          'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80',
      },
    ],
    subtotal: 4200,
    discount: 0,
    promoCode: '',
    deliveryFee: 0,
    total: 4200,
    note: '',
  },
];
