import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Search } from 'lucide-react';
import MegaMenu from './MegaMenu.jsx';

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <>
      <div className="top-bar">
        <div>SPEAK TO US | +91 98765 43210</div>
        <div>We are open today until 7pm IST</div>
        <div>SUBSCRIBE / BROCHURES / SIGN IN / REGISTER</div>
      </div>

      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <nav className="nav-shell" aria-label="Main navigation">
          <div className="nav-left">
            <button
              className="icon-button menu-trigger"
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
            >
              <Menu size={24} strokeWidth={1.8} />
            </button>
            <NavLink to="/destinations">DESTINATIONS</NavLink>
            <NavLink to="/journeys">OUR JOURNEYS</NavLink>
            <NavLink to="/sanctuary">INDIA SANCTUARY</NavLink>
          </div>

          <Link className="brand-mark" to="/" aria-label="Elevated India home">
            <span>ELEVATED INDIA</span>
            <small>Private Travel House</small>
          </Link>

          <div className="nav-right">
            <button className="icon-button" aria-label="Search">
              <Search size={21} strokeWidth={1.8} />
            </button>
            <NavLink className="journey-link" to="/contact">BEGIN YOUR JOURNEY</NavLink>
          </div>
        </nav>
      </header>

      <MegaMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}

export default Header;
