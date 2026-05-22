import { Card, CTASection, EditorialHeader, HighlightChips, HighlightList, ImageLayer, IntroBlock } from './LayoutPrimitives.jsx';

function SanctuaryCollectionLayout({ page }) {
  return (
    <div id="page-content" className="page-variant sanctuary-layout">
      <IntroBlock page={page} className="shape-arch" />
      <section className="section-pad sanctuary-showcase">
        <div className="container sanctuary-showcase-grid">
          <div>
            <EditorialHeader eyebrow={page.label} title={page.intro.heading} text={page.intro.description} />
            <HighlightChips items={page.highlights} />
          </div>
          <div className="sanctuary-image-stack">
            <ImageLayer image={page.gallery[0].image} title={page.gallery[0].title} className="sanctuary-large-image" />
            <ImageLayer image={page.gallery[1].image} title={page.gallery[1].title} className="sanctuary-small-image" />
          </div>
        </div>
      </section>
      <section className="section-pad">
        <div className="container sanctuary-collection-grid">
          {page.cards.map((item, index) => <Card key={item.title} item={item} index={index} className="card-sanctuary" />)}
        </div>
      </section>
      <HighlightList page={page} title="Signature Sanctuary Features" />
      <CTASection page={page} />
    </div>
  );
}

export default SanctuaryCollectionLayout;
