import { Route, Routes } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import DynamicPage from './pages/DynamicPage.jsx';
import Home from './pages/Home.jsx';

function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/destinations" element={<DynamicPage />} />
          <Route path="/destinations/:slug" element={<DynamicPage />} />
          <Route path="/journeys" element={<DynamicPage />} />
          <Route path="/journeys/:slug" element={<DynamicPage />} />
          <Route path="/sanctuary" element={<DynamicPage />} />
          <Route path="/sanctuary/:slug" element={<DynamicPage />} />
          <Route path="/about" element={<DynamicPage />} />
          <Route path="/journal" element={<DynamicPage />} />
          <Route path="/contact" element={<DynamicPage />} />
          <Route path="*" element={<DynamicPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
