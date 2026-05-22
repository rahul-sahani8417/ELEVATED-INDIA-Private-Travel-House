import { Card, CTASection, EditorialHeader, HighlightChips, HighlightList, ImageLayer, IntroBlock } from './LayoutPrimitives.jsx';

function WellnessSanctuaryLayout({ page }) {
  return (
    <div id="page-content" className="page-variant wellness-layout">
      <IntroBlock page={page} className="shape-wave" />
      <section className="section-pad wellness-ritual">
        <div className="container wellness-ritual-grid">
          <ImageLayer image={page.gallery[0].image} title={page.gallery[0].title} className="wellness-ritual-image" />
          <div>
            <EditorialHeader eyebrow={page.label} title={page.intro.heading} text={page.intro.description} />
            <HighlightChips items={page.highlights} />
          </div>
        </div>
      </section>
      <section className="section-pad">
        <div className="container wellness-flow">
          {page.cards.map((item, index) => <Card key={item.title} item={item} index={index} className="card-wellness" />)}
        </div>
      </section>
      <HighlightList page={page} title="Restorative Rituals" />
      <CTASection page={page} />
    </div>
  );
}

export default WellnessSanctuaryLayout;
