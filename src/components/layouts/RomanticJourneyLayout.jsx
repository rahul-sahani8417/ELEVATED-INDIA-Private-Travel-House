import { Card, CTASection, HighlightList, IntroBlock } from './LayoutPrimitives.jsx';
import { images } from '../../data/imageMap.js';

function RomanticJourneyLayout({ page }) {
  return (
    <div id="page-content" className="page-variant romantic-layout">
      <IntroBlock page={page} className="shape-wave" />
      <section className="section-pad">
        <div className="container romantic-split">
          <img
            src={page.gallery[0].image || images.fallback}
            alt={page.gallery[0].title}
            onError={(event) => {
              event.currentTarget.src = images.fallback;
            }}
          />
          <div>
            {page.cards.slice(0, 3).map((item, index) => <Card key={item.title} item={item} index={index} className="card-coastal" />)}
          </div>
        </div>
      </section>
      <section className="section-pad">
        <div className="container variant-card-grid">
          {page.cards.slice(3).map((item, index) => <Card key={item.title} item={item} index={index} className="card-wellness" />)}
        </div>
      </section>
      <HighlightList page={page} title="Private Romance" />
      <CTASection page={page} />
    </div>
  );
}

export default RomanticJourneyLayout;
