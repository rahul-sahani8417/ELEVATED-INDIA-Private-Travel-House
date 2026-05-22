import { Card, CTASection, HighlightChips, HighlightList, ImageLayer, IntroBlock } from './LayoutPrimitives.jsx';
import { images } from '../../data/imageMap.js';

function RoyalDestinationLayout({ page }) {
  return (
    <div id="page-content" className="page-variant royal-layout">
      <IntroBlock page={page} className="shape-arch" />
      <section className="section-pad">
        <div className="container royal-feature">
          <ImageLayer image={page.gallery[0].image} title={page.gallery[0].title} className="royal-arch-image" />
          <div>
            <p className="eyebrow">{page.label}</p>
            <h2>{page.intro.heading}</h2>
            <p>{page.intro.description}</p>
            <HighlightChips items={page.highlights} limit={2} />
          </div>
        </div>
      </section>
      <section className="royal-banner">
        <img
          src={page.gallery[2].image || images.fallback}
          alt={page.gallery[2].title}
          onError={(event) => {
            event.currentTarget.src = images.fallback;
          }}
        />
        <div className="container royal-banner-card">
          <span>{page.cards[3]?.title || page.title}</span>
          <p>{page.cards[3]?.description || page.description}</p>
        </div>
      </section>
      <section className="section-pad">
        <div className="container royal-grid">
          {page.cards.map((item, index) => <Card key={item.title} item={item} index={index} className="card-royal" />)}
        </div>
      </section>
      <HighlightList page={page} title="Royal Details" />
      <CTASection page={page} />
    </div>
  );
}

export default RoyalDestinationLayout;
