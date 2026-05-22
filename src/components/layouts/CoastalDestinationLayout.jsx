import { Card, CTASection, EditorialHeader, HighlightChips, HighlightList, ImageLayer, IntroBlock } from './LayoutPrimitives.jsx';

function CoastalDestinationLayout({ page }) {
  return (
    <div id="page-content" className="page-variant coastal-layout">
      <IntroBlock page={page} className="shape-wave" />
      <section className="section-pad coastal-story">
        <div className="container coastal-editorial">
          <EditorialHeader
            eyebrow={page.label}
            title={page.intro.heading}
            text={page.description}
          />
          <div className="coastal-collage-rich">
            <ImageLayer image={page.gallery[0].image} title={page.gallery[0].title} className="coastal-main-image" />
            <ImageLayer image={page.gallery[1].image} title={page.gallery[1].title} className="coastal-side-image" />
            <ImageLayer image={page.gallery[2].image} title={page.gallery[2].title} className="coastal-small-image" />
            <div className="coastal-floating-note">
              <span>{page.cards[0].title}</span>
              <p>{page.cards[0].description}</p>
            </div>
          </div>
          <HighlightChips items={page.highlights} />
        </div>
      </section>
      <section className="section-pad coastal-card-band">
        <div className="container variant-card-grid coastal-grid">
          {page.cards.map((item, index) => <Card key={item.title} item={item} index={index} className="card-coastal" />)}
        </div>
      </section>
      <HighlightList page={page} title="Coastal Privileges" />
      <CTASection page={page} />
    </div>
  );
}

export default CoastalDestinationLayout;
