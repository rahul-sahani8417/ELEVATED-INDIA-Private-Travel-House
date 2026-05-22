import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Compass, Hotel, KeyRound, Map, Sparkles } from 'lucide-react';
import { images } from '../data/imageMap.js';

const reveal = {
  hidden: { opacity: 0, y: 34 },
  visible: { opacity: 1, y: 0 }
};

const imageReveal = {
  hidden: { opacity: 0, y: 42, scale: 0.96 },
  visible: { opacity: 1, y: 0, scale: 1 }
};

const imageSet = {
  palace: images.rajasthan.palace,
  udaipur: images.rajasthan.udaipur,
  safari: images.ranthambore.tiger,
  mountain: images.ladakh.mountain,
  taj: images.rajasthan.hero,
  desert: images.rajasthan.desert,
  kerala: images.kerala.hero,
  lake: images.rajasthan.udaipur,
  dinner: images.rajasthan.dinner,
  wellness: images.kerala.ayurveda,
  temple: images.varanasi.temple,
  dance: 'https://images.unsplash.com/photo-1590845947670-c009801ffa74?auto=format&fit=crop&w=1200&q=80',
  boat: images.varanasi.boat,
  architecture: images.rajasthan.fort,
  nightPalace: images.train.hero
};

const processSteps = ['Consultation', 'Curation', 'Confirmation', 'Experience', 'Return'];

const lensItems = [
  ['Palace', images.rajasthan.hero],
  ['Tiger', images.ranthambore.hero],
  ['Dance', 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=1200&q=80'],
  ['Temple', imageSet.temple],
  ['Boat', imageSet.boat],
  ['Architecture', imageSet.architecture]
];

function MotionImage({ src, alt, className }) {
  return (
    <motion.figure
      className={className}
      variants={imageReveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8 }}
    >
      <img
        src={src || images.fallback}
        alt={alt}
        onError={(event) => {
          event.currentTarget.src = images.fallback;
        }}
      />
    </motion.figure>
  );
}

function PageSections({ page }) {
  const intro = page.intro;
  const cards = page.cards || [];
  const highlights = page.highlights || [];
  const experienceCards = [
    { title: 'Cultural Immersion', text: 'Step into traditions that are alive.', image: imageSet.dance, link: '/journal' },
    { title: 'Luxury Stays', text: 'Stay exceptional. Stay unforgettable.', image: imageSet.palace, link: '/sanctuary/palace-hotels' },
    { title: 'Rare Dining', text: 'Dine where stories were created.', image: imageSet.dinner, link: '/contact' },
    { title: 'Wellness & Spa', text: 'Rejuvenate mind, body and soul.', image: imageSet.wellness, link: '/sanctuary/wellness-retreats' }
  ];

  return (
    <div id="page-content" className="home-editorial">
      <section className="home-travel-editorial section-pad">
        <div className="container home-editorial-split">
          <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.7 }}>
            <p className="eyebrow">{intro.label}</p>
            <h2>{intro.heading}</h2>
            <p>{intro.description}</p>
            <Link className="text-link" to="/contact">Begin Your Journey -&gt;</Link>
          </motion.div>
          <div className="home-palace-composition">
            <MotionImage src={imageSet.palace} alt="Rajasthan palace facade" className="home-palace-main" />
            <MotionImage src={imageSet.udaipur} alt="Udaipur lake palace" className="home-palace-float" />
            <MotionImage src={imageSet.safari} alt="Private safari in India" className="home-safari-float" />
            <motion.div className="home-overlap-card" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.18 }}>
              <span>Private India</span>
              <p>Rare palace doors, wilderness encounters, and quiet cultural access.</p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="home-landscapes section-pad">
        <div className="container home-landscape-grid">
          <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.7 }}>
            <p className="eyebrow">India In Many Moods</p>
            <h2>Timeless Landscapes. Infinite Experiences.</h2>
            <p>From royal Rajasthan to serene backwaters, from Himalayan retreats to spiritual heartlands, India reveals a new story with every horizon.</p>
            <Link className="text-link" to="/destinations">Explore Destinations -&gt;</Link>
          </motion.div>
          <div className="home-landscape-collage">
            <MotionImage src={imageSet.mountain} alt="Himalayan landscape" className="landscape-large" />
            <MotionImage src={imageSet.taj} alt="Taj Mahal" className="landscape-taj" />
            <MotionImage src={imageSet.desert} alt="Rajasthan desert" className="landscape-desert" />
            <MotionImage src={imageSet.kerala} alt="Kerala backwaters" className="landscape-kerala" />
          </div>
        </div>
      </section>

      <section className="home-discerning">
        <div className="container home-discerning-grid">
          <motion.div className="home-dark-panel" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.7 }}>
            <p className="eyebrow">Curated Exclusively</p>
            <h2>Crafted For The Discerning Traveller.</h2>
            <p>Privileged access. Curated stays. Thoughtful experiences. Every detail, meticulously arranged for you.</p>
            <div className="home-icon-row">
              {[
                [KeyRound, 'Private Access'],
                [Map, 'Curated Journeys'],
                [Compass, 'Local Expertise'],
                [Hotel, 'Unique Stays'],
                [Sparkles, 'Seamless Planning']
              ].map(([Icon, label]) => (
                <div key={label}>
                  <Icon size={22} strokeWidth={1.3} />
                  <span>{label}</span>
                </div>
              ))}
            </div>
            <Link className="text-link" to="/about">Our Philosophy -&gt;</Link>
          </motion.div>
          <MotionImage src={imageSet.lake} alt="Luxury Indian lake palace" className="home-curved-image" />
        </div>
      </section>

      <section className="home-moments section-pad">
        <div className="container">
          <div className="home-section-heading">
            <p className="eyebrow">Experiences That Stay With You</p>
            <h2>Moments beyond the ordinary.</h2>
          </div>
          <div className="home-moment-grid">
            {experienceCards.map((item, index) => (
              <motion.article
                className="home-moment-card"
                key={item.title}
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.22 }}
                transition={{ duration: 0.65, delay: index * 0.06 }}
              >
                <Link to={item.link}>
                  <img
                    src={item.image || images.fallback}
                    alt={item.title}
                    onError={(event) => {
                      event.currentTarget.src = images.fallback;
                    }}
                  />
                  <div>
                    <span>{item.title}</span>
                    <p>{item.text}</p>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
          <Link className="text-link home-centered-link" to="/journeys">Explore Experiences -&gt;</Link>
        </div>
      </section>

      <section className="home-journey-banner">
        <motion.img
          src={imageSet.mountain || images.fallback}
          alt="Cinematic Indian mountain palace"
          initial={{ scale: 1.08 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2.2 }}
          onError={(event) => {
            event.currentTarget.src = images.fallback;
          }}
        />
        <div className="container">
          <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.75 }}>
            <p className="eyebrow">Journeys That Immerse</p>
            <h2>Not Just Places. But Perspectives.</h2>
            <p>Every journey is an invitation to discover deeper, connect richer, and return transformed.</p>
            <Link className="primary-cta" to="/contact"><span>Plan Your Journey</span><span aria-hidden="true">-&gt;</span></Link>
          </motion.div>
        </div>
      </section>

      <section className="home-process section-pad">
        <div className="container home-process-grid">
          <div>
            <p className="eyebrow">The Elevated Journey</p>
            <h2>Thoughtfully designed. Seamlessly delivered.</h2>
            <Link className="text-link" to="/contact">Plan The Experience -&gt;</Link>
          </div>
          <div className="home-process-line">
            {processSteps.map((step, index) => (
              <motion.div key={step} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ duration: 0.55, delay: index * 0.06 }}>
                <span>{index + 1}</span>
                <strong>{step}</strong>
                <p>{['We understand your interests.', 'We design your bespoke journey.', 'Every detail is arranged.', 'Your travel is quietly cared for.', 'Memories continue long after.'][index]}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="home-story">
        <div className="home-story-image">
          <img
            src={imageSet.udaipur || images.fallback}
            alt="Traveler overlooking Udaipur at sunset"
            onError={(event) => {
              event.currentTarget.src = images.fallback;
            }}
          />
        </div>
        <div className="home-story-quote">
          <p className="eyebrow">Stories From Our Travelers</p>
          <blockquote>"Every moment was curated with so much thought and care."</blockquote>
          <span>The Matheson Family, Rajasthan Journey</span>
          <div className="home-story-arrows">
            <button type="button" aria-label="Previous story">&lt;</button>
            <button type="button" aria-label="Next story">&gt;</button>
          </div>
        </div>
      </section>

      <section className="home-lens section-pad">
        <div className="container">
          <div className="home-section-heading compact">
            <p className="eyebrow">A Glimpse Of India</p>
            <h2>Through our lens.</h2>
          </div>
          <div className="home-lens-track">
            {lensItems.map(([title, image]) => (
              <Link className="home-lens-item" to="/journal" key={title}>
                <img
                  src={image || images.fallback}
                  alt={title}
                  onError={(event) => {
                    event.currentTarget.src = images.fallback;
                  }}
                />
                <span>{title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="home-final-cta">
        <img
          src={imageSet.nightPalace || images.fallback}
          alt="Night palace in India"
          onError={(event) => {
            event.currentTarget.src = images.fallback;
          }}
        />
        <div className="container">
          <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.75 }}>
            <p className="eyebrow">Ready To Begin?</p>
            <h2>Your Extraordinary Journey Awaits</h2>
            <p>Let us create something unforgettable, exclusively for you.</p>
            <Link className="primary-cta" to="/contact"><span>Speak To A Travel Designer</span><span aria-hidden="true">-&gt;</span></Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default PageSections;
