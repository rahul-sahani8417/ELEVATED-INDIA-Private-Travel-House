import PageHero from '../components/PageHero.jsx';
import PageSections from '../components/PageSections.jsx';
import { getPageByRoute } from '../data/siteData.js';

function DestinationPage({ route }) {
  const page = getPageByRoute(route);

  return (
    <>
      <PageHero slides={page.heroSlides} />
      <PageSections page={page} />
    </>
  );
}

export default DestinationPage;
