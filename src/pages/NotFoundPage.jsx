import React from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="container" style={{ padding: '56px 16px' }}>
      <div className="empty-state">
        <span style={{ fontSize: 46, fontWeight: 800, color: 'var(--color-primary)' }}>
          ৪০৪
        </span>
        <h1>পৃষ্ঠাটি পাওয়া যায়নি</h1>
        <p>দুঃখিত, আপনি যে লিংকটি খুঁজছেন তা বর্তমানে উপলব্ধ নয়।</p>
        <Link to="/" className="btn btn-primary btn-lg">
          <Home size={17} /> হোম পেজে ফিরে যান
        </Link>
      </div>
    </div>
  );
}
