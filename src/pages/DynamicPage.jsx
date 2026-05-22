import { useLocation } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import PageRenderer from '../components/PageRenderer.jsx';
import { allPages, fallbackPage } from '../data/siteData.js';

function DynamicPage() {
  const location = useLocation();
  const page = allPages.find((item) => item.route === location.pathname) || fallbackPage;

  return (
    <>
      <PageHero slides={page.heroSlides} showFloatingImage={false} />
      <PageRenderer page={page} />
    </>
  );
}

export default DynamicPage;
