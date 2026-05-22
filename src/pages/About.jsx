import PageHero from '../components/PageHero.jsx';
import PageSections from '../components/PageSections.jsx';
import { getPageByRoute } from '../data/siteData.js';

function About() {
  const page = getPageByRoute('/about');

  return (
    <>
      <PageHero slides={page.heroSlides} />
      <PageSections page={page} />
    </>
  );
}

export default About;
