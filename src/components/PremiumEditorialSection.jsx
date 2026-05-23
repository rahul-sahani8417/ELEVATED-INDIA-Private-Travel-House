import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { KeyRound, Hotel, Sparkles, Compass } from 'lucide-react';
import { images } from '../data/imageMap.js';

const editorialContentMap = {
  ranthambore: {
    tag: 'SIGNATURE EXPERIENCE',
    title: 'Wilderness & Private Safaris',
    desc: 'Rare wildlife encounters, luxury jungle stays, and immersive journeys curated with expert naturalists.',
    label: 'Wilderness Safaris'
  },
  'tiger-safari': {
    tag: 'SIGNATURE EXPERIENCE',
    title: 'Wilderness & Private Safaris',
    desc: 'Rare wildlife encounters, luxury jungle stays, and immersive journeys curated with expert naturalists.',
    label: 'Wilderness Safaris'
  },
  'tiger-safari-lodges': {
    tag: 'SIGNATURE EXPERIENCE',
    title: 'Wilderness & Private Safaris',
    desc: 'Rare wildlife encounters, luxury jungle stays, and immersive journeys curated with expert naturalists.',
    label: 'Wilderness Safaris'
  },
  goa: {
    tag: 'SIGNATURE EXPERIENCE',
    title: 'Coastal Villas & Golden Sunsets',
    desc: 'Private beachfront sanctuaries, heritage walks, and curated dining overlooking the Arabian Sea.',
    label: 'Coastal Stays'
  },
  'private-villas': {
    tag: 'SIGNATURE EXPERIENCE',
    title: 'Coastal Villas & Golden Sunsets',
    desc: 'Private beachfront sanctuaries, heritage walks, and curated dining overlooking the Arabian Sea.',
    label: 'Coastal Stays'
  },
  rajasthan: {
    tag: 'SIGNATURE EXPERIENCE',
    title: 'Royal Palaces & Heritage Living',
    desc: 'Immersive stays in living legends, private dinners under the stars, and hidden desert camps.',
    label: 'Palace Stays'
  },
  'palace-hotels': {
    tag: 'SIGNATURE EXPERIENCE',
    title: 'Royal Palaces & Heritage Living',
    desc: 'Immersive stays in living legends, private dinners under the stars, and hidden desert camps.',
    label: 'Palace Stays'
  },
  'royal-rajasthan': {
    tag: 'SIGNATURE EXPERIENCE',
    title: 'Royal Palaces & Heritage Living',
    desc: 'Immersive stays in living legends, private dinners under the stars, and hidden desert camps.',
    label: 'Palace Stays'
  },
  'lake-palace-stays': {
    tag: 'SIGNATURE EXPERIENCE',
    title: 'Royal Palaces & Heritage Living',
    desc: 'Immersive stays in living legends, private dinners under the stars, and hidden desert camps.',
    label: 'Palace Stays'
  },
  'desert-camps': {
    tag: 'SIGNATURE EXPERIENCE',
    title: 'Royal Palaces & Heritage Living',
    desc: 'Immersive stays in living legends, private dinners under the stars, and hidden desert camps.',
    label: 'Palace Stays'
  },
  kerala: {
    tag: 'SIGNATURE EXPERIENCE',
    title: 'Backwater Serenity & Ayurveda',
    desc: 'Restorative wellness retreats, private houseboat journeys, and aromatic spice hill walks.',
    label: 'Backwater Escapes'
  },
  'kerala-backwater': {
    tag: 'SIGNATURE EXPERIENCE',
    title: 'Backwater Serenity & Ayurveda',
    desc: 'Restorative wellness retreats, private houseboat journeys, and aromatic spice hill walks.',
    label: 'Backwater Escapes'
  },
  'wellness-retreats': {
    tag: 'SIGNATURE EXPERIENCE',
    title: 'Backwater Serenity & Ayurveda',
    desc: 'Restorative wellness retreats, private houseboat journeys, and aromatic spice hill walks.',
    label: 'Backwater Escapes'
  },
  'ayurveda-resorts': {
    tag: 'SIGNATURE EXPERIENCE',
    title: 'Backwater Serenity & Ayurveda',
    desc: 'Restorative wellness retreats, private houseboat journeys, and aromatic spice hill walks.',
    label: 'Backwater Escapes'
  },
  ladakh: {
    tag: 'SIGNATURE EXPERIENCE',
    title: 'High Himalayan Wilderness',
    desc: 'Sacred mountain silence, luxury camp stays, monastery visits, and high-altitude stargazing.',
    label: 'Himalayan Retreats'
  },
  'himalayan-escape': {
    tag: 'SIGNATURE EXPERIENCE',
    title: 'High Himalayan Wilderness',
    desc: 'Sacred mountain silence, luxury camp stays, monastery visits, and high-altitude stargazing.',
    label: 'Himalayan Retreats'
  },
  'himalayan-retreats': {
    tag: 'SIGNATURE EXPERIENCE',
    title: 'High Himalayan Wilderness',
    desc: 'Sacred mountain silence, luxury camp stays, monastery visits, and high-altitude stargazing.',
    label: 'Himalayan Retreats'
  }
};

const editorialImagesMap = {
  ranthambore: {
    img1: images.ranthambore.tiger,
    img2: images.ranthambore.lodge,
    img2Label: 'Tiger Country'
  },
  'tiger-safari': {
    img1: images.ranthambore.tiger,
    img2: images.ranthambore.lodge,
    img2Label: 'Tiger Country'
  },
  'tiger-safari-lodges': {
    img1: images.ranthambore.tiger,
    img2: images.ranthambore.lodge,
    img2Label: 'Tiger Country'
  },
  goa: {
    img1: images.goa.beach,
    img2: images.goa.villa,
    img2Label: 'Arabian Sea'
  },
  'private-villas': {
    img1: images.goa.beach,
    img2: images.goa.villa,
    img2Label: 'Arabian Sea'
  },
  rajasthan: {
    img1: images.rajasthan.palace,
    img2: images.rajasthan.dinner,
    img2Label: 'Royal Dinners'
  },
  'palace-hotels': {
    img1: images.rajasthan.palace,
    img2: images.rajasthan.dinner,
    img2Label: 'Royal Dinners'
  },
  'royal-rajasthan': {
    img1: images.rajasthan.palace,
    img2: images.rajasthan.dinner,
    img2Label: 'Royal Dinners'
  },
  'lake-palace-stays': {
    img1: images.rajasthan.palace,
    img2: images.rajasthan.dinner,
    img2Label: 'Royal Dinners'
  },
  'desert-camps': {
    img1: images.rajasthan.palace,
    img2: images.rajasthan.dinner,
    img2Label: 'Royal Dinners'
  },
  kerala: {
    img1: images.kerala.houseboat,
    img2: images.kerala.ayurveda,
    img2Label: 'Wellness Sanctuary'
  },
  'kerala-backwater': {
    img1: images.kerala.houseboat,
    img2: images.kerala.ayurveda,
    img2Label: 'Wellness Sanctuary'
  },
  'wellness-retreats': {
    img1: images.kerala.houseboat,
    img2: images.kerala.ayurveda,
    img2Label: 'Wellness Sanctuary'
  },
  'ayurveda-resorts': {
    img1: images.kerala.houseboat,
    img2: images.kerala.ayurveda,
    img2Label: 'Wellness Sanctuary'
  },
  ladakh: {
    img1: images.ladakh.mountain,
    img2: images.ladakh.monastery,
    img2Label: 'High Himalayas'
  },
  'himalayan-escape': {
    img1: images.ladakh.mountain,
    img2: images.ladakh.monastery,
    img2Label: 'High Himalayas'
  },
  'himalayan-retreats': {
    img1: images.ladakh.mountain,
    img2: images.ladakh.monastery,
    img2Label: 'High Himalayas'
  }
};

const defaultContent = {
  tag: 'SIGNATURE EXPERIENCE',
  title: 'Wilderness & Private Safaris',
  desc: 'Rare wildlife encounters, luxury jungle stays, and immersive journeys curated with expert naturalists.',
  label: 'Wilderness Safaris'
};

const defaultImages = {
  img1: images.ranthambore.tiger,
  img2: images.varanasi.ghat,
  img2Label: 'Varanasi Ghats'
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15
    }
  }
};

const fadeUpVariants = {
  hidden: { opacity: 0, y: 35 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.85, ease: [0.25, 1, 0.5, 1] }
  }
};

const imageRevealVariants = {
  hidden: { opacity: 0, scale: 1.08 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { duration: 1.2, ease: [0.25, 1, 0.5, 1] }
  }
};

function PremiumEditorialSection({ pageId }) {
  const content = editorialContentMap[pageId] || defaultContent;
  const imgs = editorialImagesMap[pageId] || defaultImages;

  return (
    <section className="premium-editorial-section">
      <motion.div 
        className="premium-editorial-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
      >
        {/* TOP LEFT CARD: Large immersive image */}
        <motion.div 
          className="editorial-card image-card"
          variants={imageRevealVariants}
        >
          <img 
            src={imgs.img1 || images.fallback} 
            alt={content.title}
            onError={(e) => { e.currentTarget.src = images.fallback; }}
          />
        </motion.div>

        {/* TOP RIGHT CONTENT */}
        <motion.div 
          className="editorial-card content-card"
          variants={fadeUpVariants}
        >
          <span className="editorial-tag">{content.tag}</span>
          <h2 className="editorial-title">{content.title}</h2>
          <p className="editorial-desc">{content.desc}</p>
          <Link className="editorial-btn" to="/contact">
            Explore Experience <span aria-hidden="true">→</span>
          </Link>
        </motion.div>

        {/* BOTTOM LEFT: Dark luxury panel */}
        <motion.div 
          className="editorial-card dark-panel-card"
          variants={fadeUpVariants}
        >
          <h2 className="dark-panel-title">Curated With Intention</h2>
          <div className="dark-panel-icons">
            <div className="dark-icon-item">
              <div className="dark-icon-wrapper">
                <KeyRound size={20} strokeWidth={1.5} />
              </div>
              <span className="dark-icon-label">Private Access</span>
            </div>
            <div className="dark-icon-item">
              <div className="dark-icon-wrapper">
                <Hotel size={20} strokeWidth={1.5} />
              </div>
              <span className="dark-icon-label">Luxury Stays</span>
            </div>
            <div className="dark-icon-item">
              <div className="dark-icon-wrapper">
                <Sparkles size={20} strokeWidth={1.5} />
              </div>
              <span className="dark-icon-label">Rare Experiences</span>
            </div>
            <div className="dark-icon-item">
              <div className="dark-icon-wrapper">
                <Compass size={20} strokeWidth={1.5} />
              </div>
              <span className="dark-icon-label">Expert Guides</span>
            </div>
          </div>
        </motion.div>

        {/* BOTTOM RIGHT: Large cinematic image */}
        <motion.div 
          className="editorial-card image-card gradient-overlay"
          variants={imageRevealVariants}
        >
          <img 
            src={imgs.img2 || images.fallback} 
            alt={imgs.img2Label}
            onError={(e) => { e.currentTarget.src = images.fallback; }}
          />
          <span className="editorial-card-label">{imgs.img2Label}</span>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default PremiumEditorialSection;
