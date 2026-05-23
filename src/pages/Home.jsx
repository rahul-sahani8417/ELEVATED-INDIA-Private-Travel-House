import PageHero from '../components/PageHero.jsx';
import PageSections from '../components/PageSections.jsx';
import TripTypeFinder from '../components/TripTypeFinder.jsx';
import { homePage } from '../data/siteData.js';

function Home() {
  return (
    <>
      <PageHero slides={homePage.heroSlides} showFloatingImage={false} />
      <TripTypeFinder />
      <PageSections page={homePage} />
    </>
  );
}

export default Home;
