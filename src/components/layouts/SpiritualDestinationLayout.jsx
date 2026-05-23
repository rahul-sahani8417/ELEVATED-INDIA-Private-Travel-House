import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { HighlightChips, HighlightList, ImageLayer, IntroBlock, EditorialHeader, reveal } from './LayoutPrimitives.jsx';
import { images } from '../../data/imageMap.js';

function SpiritualDestinationLayout({ page }) {
  return (
    <div id="page-content" className="page-variant spiritual-layout">
      <IntroBlock page={page} className="shape-temple" />
      
      <section className="section-pad spiritual-courtyard">
        <div className="container spiritual-editorial">
          <ImageLayer image={page.gallery[0].image} title={page.gallery[0].title} className="spiritual-river-image" />
          <div>
            <EditorialHeader eyebrow={page.label} title={page.intro.heading} text={page.intro.description} />
            <HighlightChips items={page.highlights} />
          </div>
        </div>
      </section>

      {/* Redesigned Experience Section */}
      <section className="varanasi-redesign-section">
        <div className="container">
          <div className="home-section-heading">
            <p className="eyebrow">Signature Experiences</p>
            <h2>Sacred Varanasi Experiences</h2>
          </div>
          
          <div className="varanasi-redesign-grid">
            {/* Left side: Large sticky image card */}
            <motion.div 
              className="varanasi-sticky-card"
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8 }}
            >
              <img 
                src={page.gallery[2]?.image || images.varanasi.boat || images.fallback} 
                alt="Sacred Ganges Sunrise Boat" 
                onError={(e) => {
                  e.currentTarget.src = images.fallback;
                }}
              />
              <div className="varanasi-sticky-overlay">
                <p>“Where the river becomes memory.”</p>
              </div>
            </motion.div>

            {/* Right side: Premium stacked cards */}
            <div className="varanasi-cards-stack">
              {page.cards.map((item, index) => (
                <motion.div
                  key={item.title}
                  variants={reveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.22 }}
                  transition={{ duration: 0.65, delay: Math.min(index * 0.05, 0.2) }}
                >
                  <Link to={item.link || '/contact'} className="varanasi-experience-card">
                    <div className="varanasi-card-content">
                      <span className="varanasi-card-number">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                      <span className="varanasi-card-link">
                        Explore <span aria-hidden="true">→</span>
                      </span>
                    </div>
                    <div className="varanasi-card-thumbnail">
                      <img 
                        src={item.image || images.fallback} 
                        alt={item.title} 
                        onError={(e) => {
                          e.currentTarget.src = images.fallback;
                        }}
                      />
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <HighlightList page={page} title="Ritual Access" />
      
      {/* Bottom CTA Banner */}
      <section className="varanasi-cta-banner">
        <div className="varanasi-cta-banner-content container">
          <h2>Plan a Private Varanasi Journey</h2>
          <p>
            Experience sacred rituals, river life, and ancient culture with quiet access and expert local guidance.
          </p>
          <Link className="primary-cta" to="/contact">
            <span>Begin Your Journey</span>
            <span aria-hidden="true">-&gt;</span>
          </Link>
        </div>
      </section>
    </div>
  );
}

export default SpiritualDestinationLayout;
