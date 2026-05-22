import CoastalDestinationLayout from './layouts/CoastalDestinationLayout.jsx';
import RoyalDestinationLayout from './layouts/RoyalDestinationLayout.jsx';
import MountainDestinationLayout from './layouts/MountainDestinationLayout.jsx';
import SpiritualDestinationLayout from './layouts/SpiritualDestinationLayout.jsx';
import JourneyTimelineLayout from './layouts/JourneyTimelineLayout.jsx';
import RomanticJourneyLayout from './layouts/RomanticJourneyLayout.jsx';
import SafariJourneyLayout from './layouts/SafariJourneyLayout.jsx';
import SanctuaryCollectionLayout from './layouts/SanctuaryCollectionLayout.jsx';
import WellnessSanctuaryLayout from './layouts/WellnessSanctuaryLayout.jsx';

const layouts = {
  'destination-coastal': CoastalDestinationLayout,
  'destination-royal': RoyalDestinationLayout,
  'destination-mountain': MountainDestinationLayout,
  'destination-spiritual': SpiritualDestinationLayout,
  'journey-timeline': JourneyTimelineLayout,
  'journey-romantic': RomanticJourneyLayout,
  'journey-safari': SafariJourneyLayout,
  'sanctuary-collection': SanctuaryCollectionLayout,
  'sanctuary-wellness': WellnessSanctuaryLayout
};

function PageRenderer({ page }) {
  const Layout = layouts[page.layoutVariant] || RoyalDestinationLayout;
  return <Layout page={page} />;
}

export default PageRenderer;
