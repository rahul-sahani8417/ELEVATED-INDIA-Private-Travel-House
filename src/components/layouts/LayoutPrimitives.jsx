import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { images } from '../../data/imageMap.js';

export const reveal = {
  hidden: { opacity: 0, y: 34 },
  visible: { opacity: 1, y: 0 }
};

export function IntroBlock({ page, className = '' }) {
  return (
    <section className={`variant-intro section-pad ${className}`}>
      <div className="container variant-intro-grid">
        <p className="eyebrow">{page.intro.label}</p>
        <div>
          <h2>{page.intro.heading}</h2>
          <p>{page.intro.description}</p>
        </div>
      </div>
    </section>
  );
}

export function CTASection({ page }) {
  return (
    <section className="final-cta">
      <div className="container">
        <p className="eyebrow">CTA</p>
        <h2>{page.cta.heading}</h2>
        <p className="cta-copy">{page.cta.description}</p>
        <Link className="primary-cta" to="/contact">
          <span>{page.cta.buttonText}</span>
          <span aria-hidden="true">-&gt;</span>
        </Link>
      </div>
    </section>
  );
}

export function HighlightList({ page, title = 'Signature Highlights', className = '' }) {
  return (
    <section className={`why-section section-pad ${className}`}>
      <div className="container why-grid">
        <div>
          <p className="eyebrow">{title}</p>
          <h2>{page.title}</h2>
        </div>
        <div className="reason-list">
          {page.highlights.map((item, index) => (
            <div key={item.title}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <p>{item.title}: {item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Card({ item, className, index }) {
  return (
    <motion.article
      className={className}
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.22 }}
      transition={{ duration: 0.65, delay: Math.min(index * 0.04, 0.2) }}
    >
      <img
        src={item.image || images.fallback}
        alt={item.title}
        onError={(event) => {
          event.currentTarget.src = images.fallback;
        }}
      />
      <div>
        <span>{item.number}</span>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        <Link className="text-link" to={item.link || '/contact'}>Explore -&gt;</Link>
      </div>
    </motion.article>
  );
}

export function HighlightChips({ items = [], limit = 3 }) {
  return (
    <div className="highlight-chip-stack">
      {items.slice(0, limit).map((item, index) => (
        <motion.div
          key={item.title}
          className="highlight-chip"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, delay: index * 0.08 }}
        >
          <span>{String(index + 1).padStart(2, '0')}</span>
          <strong>{item.title}</strong>
          <p>{item.description}</p>
        </motion.div>
      ))}
    </div>
  );
}

export function EditorialHeader({ eyebrow, title, text }) {
  return (
    <motion.div
      className="editorial-header"
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7 }}
    >
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </motion.div>
  );
}

export function ImageLayer({ image, title, className = '' }) {
  return (
    <motion.figure
      className={`image-layer ${className}`}
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.24 }}
      transition={{ duration: 0.75 }}
    >
      <img
        src={image || images.fallback}
        alt={title || 'Elevated India luxury travel'}
        onError={(event) => {
          event.currentTarget.src = images.fallback;
        }}
      />
    </motion.figure>
  );
}
