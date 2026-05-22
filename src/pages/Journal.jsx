import PageHero from '../components/PageHero.jsx';
import PageSections from '../components/PageSections.jsx';
import { getPageByRoute } from '../data/siteData.js';

function Journal() {
  const page = getPageByRoute('/journal');

  return (
    <>
      <PageHero slides={page.heroSlides} />
      <PageSections page={page} />
    </>
  );
}

export default Journal;
