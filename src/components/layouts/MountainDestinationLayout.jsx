import { Card, CTASection, EditorialHeader, HighlightChips, HighlightList, ImageLayer, IntroBlock } from './LayoutPrimitives.jsx';

function MountainDestinationLayout({ page }) {
  return (
    <div id="page-content" className="page-variant mountain-layout">
      <IntroBlock page={page} className="shape-mountain" />
      <section className="section-pad mountain-panorama">
        <div className="container mountain-editorial">
          <EditorialHeader eyebrow={page.label} title={page.intro.heading} text={page.intro.description} />
          <div className="mountain-layers">
            <ImageLayer image={page.gallery[0].image} title={page.gallery[0].title} className="mountain-layer-large" />
            <ImageLayer image={page.gallery[1].image} title={page.gallery[1].title} className="mountain-layer-tall" />
            <ImageLayer image={page.gallery[2].image} title={page.gallery[2].title} className="mountain-layer-small" />
          </div>
          <HighlightChips items={page.highlights} />
        </div>
      </section>
      <section className="section-pad">
        <div className="container mountain-stack">
          {page.cards.map((item, index) => <Card key={item.title} item={item} index={index} className="card-mountain" />)}
        </div>
      </section>
      <HighlightList page={page} title="High-Altitude Notes" />
      <CTASection page={page} />
    </div>
  );
}

export default MountainDestinationLayout;
