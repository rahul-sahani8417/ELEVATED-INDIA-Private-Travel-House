import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { HighlightList, ImageLayer, IntroBlock, EditorialHeader, reveal, HighlightChips } from './LayoutPrimitives.jsx';
import { images } from '../../data/imageMap.js';

function SafariJourneyLayout({ page }) {
  const cards = page.cards || [];

  return (
    <div id="page-content" className="page-variant safari-layout">
      <IntroBlock page={page} className="shape-safari" />

      {/* Lodge Story Section */}
      <section className="section-pad safari-lodge-story">
        <div className="container safari-lodge-grid">
          <ImageLayer image={page.gallery[1]?.image || images.ranthambore.lodge} title={page.gallery[1]?.title} className="safari-lodge-image" />
          <div>
            <EditorialHeader eyebrow={page.label} title={page.intro.heading} text={page.intro.description} />
            <HighlightChips items={page.highlights} />
          </div>
        </div>
      </section>

      {/* ─── PREMIUM IVORY EDITORIAL SECTION ─── */}
      <section className="rant-section">
        <div className="container">

          {/* Section Header */}
          <div className="rant-header">
            <p className="rant-eyebrow">WILDERNESS &amp; PRIVATE SAFARIS</p>
            <h2 className="rant-title">Ranthambore Experiences</h2>
            <p className="rant-sub">Rare tiger country, quiet forest access, luxury lodges, and naturalist-led discovery.</p>
          </div>

          {/* Featured Split Card */}
          <motion.div
            className="rant-feature"
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9 }}
          >
            {/* Left: Text */}
            <div className="rant-feature-text">
              <span className="rant-feat-label">FEATURED EXPERIENCE</span>
              <div className="rant-feat-rule" />
              <h3 className="rant-feat-heading">
                Ranthambore<br />Private Tiger Country
              </h3>
              <p className="rant-feat-desc">
                A cinematic wilderness experience shaped through private safaris, luxury lodges, and expert naturalists.
              </p>
              <Link className="rant-cta-link" to="/contact">
                PLAN YOUR SAFARI <span aria-hidden="true">→</span>
              </Link>
            </div>

            {/* Right: Hero Image */}
            <div className="rant-feature-img">
              <img
                src={images.ranthambore.hero}
                alt="Tiger with safari jeep at golden hour"
                onError={(e) => { e.currentTarget.src = images.fallback; }}
              />
            </div>
          </motion.div>

          {/* 3×2 Experience Cards Grid */}
          <div className="rant-cards-grid">
            {cards.slice(0, 6).map((item, index) => (
              <motion.article
                key={item.title}
                className="rant-card"
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: index * 0.07 }}
              >
                {/* Image */}
                <div className="rant-card-img-wrap">
                  <img
                    src={item.image || images.fallback}
                    alt={item.title}
                    onError={(e) => { e.currentTarget.src = images.fallback; }}
                  />
                  {/* Number badge */}
                  <span className="rant-card-num">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                {/* Content */}
                <div className="rant-card-body">
                  <h3 className="rant-card-title">{item.title}</h3>
                  <div className="rant-card-rule" />
                  <p className="rant-card-desc">{item.description}</p>
                  <Link className="rant-card-link" to={item.link || '/contact'}>
                    EXPLORE <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>

        </div>
      </section>

      {/* ─── BOTTOM CTA BANNER ─── */}
      <section className="rant-cta-banner">
        <div className="rant-cta-banner-overlay" />
        <div className="rant-cta-banner-content">
          <svg className="rant-cta-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 2C8.5 6 4 8 4 12c0 4.4 3.6 8 8 8s8-3.6 8-8c0-4-4.5-6-8-10z"/>
            <path d="M12 2c3.5 4 8 6 8 10"/>
            <line x1="12" y1="10" x2="12" y2="20"/>
          </svg>
          <h2 className="rant-cta-heading">Plan a Private Ranthambore Journey</h2>
          <p className="rant-cta-text">
            Exclusive access. Expert naturalists. Luxury stays.<br />A safari crafted around you.
          </p>
          <Link className="rant-cta-btn" to="/contact">
            BEGIN YOUR JOURNEY →
          </Link>
        </div>
        <div className="rant-cta-bg">
          <img
            src={images.ranthambore.safari}
            alt="Ranthambore safari landscape"
            onError={(e) => { e.currentTarget.src = images.fallback; }}
          />
        </div>
      </section>

      <HighlightList page={page} title="Naturalist-Led Access" />
    </div>
  );
}

export default SafariJourneyLayout;
