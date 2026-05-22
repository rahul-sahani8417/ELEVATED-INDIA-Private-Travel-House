import { Card, CTASection, EditorialHeader, HighlightChips, HighlightList, IntroBlock } from './LayoutPrimitives.jsx';

function JourneyTimelineLayout({ page }) {
  return (
    <div id="page-content" className="page-variant timeline-layout">
      <IntroBlock page={page} />
      <section className="section-pad journey-story-map">
        <div className="container journey-map-grid">
          <EditorialHeader eyebrow="Storyline" title={page.intro.heading} text={page.intro.description} />
          <div className="journey-access-panel">
            {page.cards.slice(0, 3).map((item, index) => (
              <div key={item.title}>
                <span>{['Stay', 'Experience', 'Access'][index]}</span>
                <strong>{item.title}</strong>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section-pad">
        <div className="container timeline-heading">
          <p className="eyebrow">Private Route</p>
          <h2>{page.title}</h2>
        </div>
        <div className="container timeline-route">
          {page.timeline.map((item, index) => <Card key={item.title} item={item} index={index} className="card-timeline" />)}
        </div>
      </section>
      <section className="section-pad journey-highlight-strip">
        <div className="container">
          <HighlightChips items={page.highlights} />
        </div>
      </section>
      <HighlightList page={page} title="Stay / Experience / Access" />
      <CTASection page={page} />
    </div>
  );
}

export default JourneyTimelineLayout;
