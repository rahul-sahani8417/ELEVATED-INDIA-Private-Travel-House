import { Card, CTASection, EditorialHeader, HighlightChips, HighlightList, ImageLayer, IntroBlock } from './LayoutPrimitives.jsx';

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
      <section className="section-pad">
        <div className="container spiritual-list">
          {page.cards.map((item, index) => <Card key={item.title} item={{ ...item, number: String(index + 1).padStart(2, '0') }} index={index} className="card-spiritual" />)}
        </div>
      </section>
      <HighlightList page={page} title="Ritual Access" />
      <CTASection page={page} />
    </div>
  );
}

export default SpiritualDestinationLayout;
