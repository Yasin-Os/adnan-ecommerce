const BENGALI_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export function toBengaliDigits(value) {
  if (value === null || value === undefined) return '';
  return String(value).replace(/\d/g, (digit) => BENGALI_DIGITS[Number(digit)]);
}

/**
 * Formats a number in Bangladeshi Taka (৳) using South Asian comma grouping (e.g. ৳১,২৫,০০০)
 */
export function formatTaka(amount) {
  const num = Math.round(Number(amount) || 0);
  const formatted = num.toLocaleString('en-IN');
  return `৳${toBengaliDigits(formatted)}`;
}

export function calcDiscountPercent(price, originalPrice) {
  if (!originalPrice || originalPrice <= price) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

export function formatBengaliDate(isoDate) {
  if (!isoDate) return '';
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;

  const months = [
    'জানুয়ারি',
    'ফেব্রুয়ারি',
    'মার্চ',
    'এপ্রিল',
    'মে',
    'জুন',
    'জুলাই',
    'আগস্ট',
    'সেপ্টেম্বর',
    'অক্টোবর',
    'নভেম্বর',
    'ডিসেম্বর',
  ];

  const day = toBengaliDigits(date.getDate());
  const month = months[date.getMonth()];
  const year = toBengaliDigits(date.getFullYear());
  return `${day} ${month} ${year}`;
}

export function generateOrderId() {
  const year = new Date().getFullYear();
  const random = Math.floor(1000 + Math.random() * 9000);
  return `ADN-${year}-${random}`;
}
