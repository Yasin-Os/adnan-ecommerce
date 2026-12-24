import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { HERO_SLIDES } from '../../data/areas';

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [paused]);

  const slide = HERO_SLIDES[index];
  const goPrev = () =>
    setIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const goNext = () => setIndex((prev) => (prev + 1) % HERO_SLIDES.length);

  return (
    <section className="hero-section">
      <div className="container">
        <div
          className="hero-slider"
          style={{ backgroundColor: slide.bgTone }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <img
            key={slide.id}
            src={slide.image}
            alt={slide.title}
            className="hero-slide-bg"
          />
          <div className="hero-overlay" />

          <div className="hero-content fade-up" key={`content-${slide.id}`}>
            <span className="hero-eyebrow">{slide.eyebrow}</span>
            <h1 className="hero-title">{slide.title}</h1>
            <p className="hero-subtitle">{slide.subtitle}</p>
            <div className="hero-cta-row">
              <Link to={slide.ctaTo} className="btn btn-accent btn-lg">
                {slide.ctaLabel} <ArrowRight size={17} />
              </Link>
              <Link
                to={slide.secondaryTo}
                className="btn hero-btn-secondary btn-lg"
              >
                {slide.secondaryLabel}
              </Link>
            </div>
          </div>

          <div className="hero-controls">
            <div className="hero-dots" role="tablist" aria-label="স্লাইডার ইন্ডিকেটর">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  className={`hero-dot ${idx === index ? 'active' : ''}`}
                  onClick={() => setIndex(idx)}
                  aria-label={`স্লাইড ${idx + 1}`}
                />
              ))}
            </div>
            <div className="hero-arrows">
              <button
                type="button"
                className="hero-arrow-btn"
                onClick={goPrev}
                aria-label="পূর্ববর্তী স্লাইড"
              >
                <ChevronLeft size={19} />
              </button>
              <button
                type="button"
                className="hero-arrow-btn"
                onClick={goNext}
                aria-label="পরবর্তী স্লাইড"
              >
                <ChevronRight size={19} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
