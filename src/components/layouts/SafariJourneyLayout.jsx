import { Card, CTASection, EditorialHeader, HighlightChips, HighlightList, ImageLayer, IntroBlock } from './LayoutPrimitives.jsx';

function SafariJourneyLayout({ page }) {
  return (
    <div id="page-content" className="page-variant safari-layout">
      <IntroBlock page={page} className="shape-safari" />
      <section className="section-pad safari-lodge-story">
        <div className="container safari-lodge-grid">
          <ImageLayer image={page.gallery[1].image} title={page.gallery[1].title} className="safari-lodge-image" />
          <div>
            <EditorialHeader eyebrow={page.label} title={page.intro.heading} text={page.intro.description} />
            <HighlightChips items={page.highlights} />
          </div>
        </div>
      </section>
      <section className="section-pad safari-band">
        <div className="container variant-card-grid">
          {page.cards.map((item, index) => <Card key={item.title} item={item} index={index} className="card-timeline card-safari" />)}
        </div>
      </section>
      <HighlightList page={page} title="Naturalist-Led Access" />
      <CTASection page={page} />
    </div>
  );
}

export default SafariJourneyLayout;
