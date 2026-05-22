import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { images } from '../data/imageMap.js';

function HeroImage({ src, fallback, alt, className }) {
  const safeFallback = fallback || images.fallback;

  return (
    <img
      className={className}
      src={src || safeFallback}
      alt={alt}
      onError={(event) => {
        if (event.currentTarget.src !== safeFallback) {
          event.currentTarget.src = safeFallback;
        }
      }}
    />
  );
}

function PageHero({ slides, showFloatingImage = true }) {
  const location = useLocation();
  const safeSlides = useMemo(() => slides?.filter(Boolean) || [], [slides]);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    setActive(0);
    setPaused(false);
  }, [location.pathname]);

  useEffect(() => {
    if (paused || safeSlides.length < 2) return undefined;
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % safeSlides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [paused, safeSlides.length, location.pathname]);

  if (!safeSlides.length) return null;

  const current = safeSlides[active];
  const backgroundImage = current.backgroundImage || current.image || images.fallback;
  const floatingImage = current.floatingImage || images.fallback;
  const fallbackImage = current.fallbackImage || images.fallback;
  const fallbackFloatingImage = current.fallbackFloatingImage || images.fallback;
  const label = current.label || current.subtitle;
  const goTo = (index) => setActive((index + safeSlides.length) % safeSlides.length);
  const scrollToContent = () => {
    document.getElementById('page-content')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      className="page-hero"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <AnimatePresence mode="wait">
        <motion.div
          className="page-hero-bg"
          key={`${location.pathname}-${active}`}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <HeroImage
            src={backgroundImage}
            fallback={fallbackImage}
            alt={current.title}
          />
        </motion.div>
      </AnimatePresence>
      <div className="hero-overlay" />
      <div className="container page-hero-content">
        <AnimatePresence mode="wait">
          <motion.div
            className={`hero-copy ${showFloatingImage ? 'with-floating' : 'full-width'}`}
            key={`copy-${location.pathname}-${active}`}
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.55 }}
          >
            <p className="hero-label">{label?.replace(/[,:.]/g, '')}</p>
            <h1>{current.title?.replace(/[,:.]/g, '')}</h1>
            <p className="hero-subhead">{current.description}</p>
            <button className="primary-cta" type="button" onClick={scrollToContent}>
              <span>{current.ctaText}</span>
              <span aria-hidden="true">-&gt;</span>
            </button>
          </motion.div>
        </AnimatePresence>

        {showFloatingImage && floatingImage && (
          <AnimatePresence mode="wait">
            <motion.div
              className="floating-card hero-floating-image"
              key={`card-${location.pathname}-${active}`}
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 18 }}
              transition={{ duration: 0.55, delay: 0.08 }}
            >
              <div className="floating-image">
                <HeroImage
                  src={floatingImage}
                  fallback={fallbackFloatingImage}
                  alt={`${current.title} detail`}
                />
              </div>
              <div>
                <span>{label?.replace(/[,:.]/g, '')}</span>
                <p>{current.floatingDescription || current.description}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        )}
      </div>

      <div className="hero-controls" aria-label="Hero slider controls">
        <button aria-label="Previous slide" onClick={() => goTo(active - 1)}>
          <ChevronLeft size={22} />
        </button>
        <span>{String(active + 1).padStart(2, '0')} / {String(safeSlides.length).padStart(2, '0')}</span>
        <button aria-label="Next slide" onClick={() => goTo(active + 1)}>
          <ChevronRight size={22} />
        </button>
      </div>

      <div className="hero-dots">
        {safeSlides.map((slide, index) => (
          <button
            key={slide.title}
            className={index === active ? 'active' : ''}
            aria-label={`Show slide ${index + 1}`}
            onClick={() => goTo(index)}
          />
        ))}
      </div>

      <div className="hero-progress">
        <motion.span
          key={`${location.pathname}-${active}-${paused}`}
          initial={{ width: '0%' }}
          animate={{ width: paused ? '0%' : '100%' }}
          transition={{ duration: paused ? 0 : 5, ease: 'linear' }}
        />
      </div>
    </section>
  );
}

export default PageHero;
