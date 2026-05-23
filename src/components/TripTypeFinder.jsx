import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { images } from '../data/imageMap.js';

const tripCards = [
  {
    title: 'Family Adventures',
    description: 'Horizon-broadening, mind-expanding experiences for all ages.',
    image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Solo Travel',
    description: 'Private journeys designed for independent travellers.',
    image: 'https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Wildlife and Safari',
    description: "Front-row seats at nature's greatest wildlife spectacles.",
    image: images.ranthambore.safari,
  },
  {
    title: 'Honeymoon Journeys',
    description: 'Romantic palace stays and private candlelit experiences.',
    image: 'https://i.pinimg.com/736x/e4/73/f6/e473f6d24c389583c2e015b4e83e4bfd.jpg',
  },
  {
    title: 'Spiritual India',
    description: 'Sacred rituals, river journeys, temples, and reflection.',
    image: images.varanasi.ghat,
  },
  {
    title: 'Wellness Retreats',
    description: 'Ayurveda, spa rituals, yoga, and restorative luxury.',
    image: images.kerala.ayurveda,
  },
  {
    title: 'Palace Stays',
    description: 'Royal residences, heritage suites, and private dinners.',
    image: images.rajasthan.palace,
  },
  {
    title: 'Luxury Train Journeys',
    description: 'India explored slowly through elegant rail journeys.',
    image: images.train.hero,
  },
];

const duplicatedCards = [...tripCards, ...tripCards];

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

function TripTypeFinder() {
  return (
    <section className="trip-finder-section">
      <div className="trip-finder-inner">
        {/* Left panel */}
        <motion.div
          className="trip-finder-left"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="trip-finder-heading">
            What kind of trip are you looking for?
          </h2>
          <Link className="trip-finder-btn" to="/contact">
            JOURNEY FINDER
          </Link>
        </motion.div>

        {/* Right marquee */}
        <div className="trip-marquee" aria-label="Trip types carousel">
          <div className="trip-marquee-track">
            {duplicatedCards.map((card, index) => (
              <Link
                className="trip-card"
                to="/contact"
                key={`${card.title}-${index}`}
                aria-label={card.title}
              >
                <img
                  src={card.image || images.fallback}
                  alt={card.title}
                  onError={(e) => { e.currentTarget.src = images.fallback; }}
                />
                <div className="trip-card-overlay" />
                <div className="trip-card-content">
                  <h3 className="trip-card-title">{card.title}</h3>
                  <p className="trip-card-desc">{card.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default TripTypeFinder;
