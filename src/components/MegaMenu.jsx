import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { images } from '../data/imageMap.js';
import { menuItems, popularMenuItems } from '../data/siteData.js';

function MegaMenu({ isOpen, onClose }) {
  const location = useLocation();
  const defaultParent = useMemo(() => menuItems.find((item) => item.children?.length), []);
  const [activeItem, setActiveItem] = useState(defaultParent);
  const [previewItem, setPreviewItem] = useState(defaultParent?.children?.[0] || defaultParent);
  const previousPath = useRef(location.pathname);

  useEffect(() => {
    const matchingParent = menuItems.find((item) =>
      item.route === location.pathname || item.children?.some((child) => child.route === location.pathname)
    );

    if (matchingParent?.children?.length) {
      setActiveItem(matchingParent);
    }

    if (previousPath.current !== location.pathname) {
      previousPath.current = location.pathname;
      onClose();
    }
  }, [location.pathname, onClose]);

  useEffect(() => {
    if (isOpen && !activeItem) {
      setActiveItem(defaultParent);
    }
  }, [isOpen, activeItem, defaultParent]);

  useEffect(() => {
    if (activeItem?.children?.length) {
      setPreviewItem(activeItem.children[0]);
    } else if (activeItem) {
      setPreviewItem(activeItem);
    }
  }, [activeItem]);

  const closeMenu = () => {
    window.requestAnimationFrame(onClose);
  };

  const openPanel = (event, item) => {
    if (!item.children?.length) return;
    event.preventDefault();
    setActiveItem(item);
  };

  const isParentActive = (item) =>
    item.route === location.pathname ||
    item.children?.some((child) => child.route === location.pathname) ||
    activeItem?.id === item.id;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.button
            className="menu-backdrop"
            aria-label="Close menu overlay"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.aside
            className="mega-menu"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Travel menu"
          >
            <div className="mega-primary">
              <button className="close-button" aria-label="Close menu" onClick={onClose}>
                <X size={23} strokeWidth={1.7} />
              </button>

              <div className="mega-group main-links">
                {menuItems.map((item) => {
                  const hasChildren = item.children?.length > 0;

                  return (
                    <NavLink
                      key={item.id}
                      to={item.route}
                      className={isParentActive(item) ? 'active' : ''}
                      onMouseEnter={() => hasChildren && setActiveItem(item)}
                      onFocus={() => hasChildren && setActiveItem(item)}
                      onClick={(event) => {
                        if (hasChildren) {
                          openPanel(event, item);
                          return;
                        }
                        closeMenu();
                      }}
                    >
                      <span>{item.title}</span>
                      {hasChildren && <ChevronRight size={17} strokeWidth={1.7} />}
                    </NavLink>
                  );
                })}
              </div>

              <div className="mega-group">
                <p>Popular</p>
                {popularMenuItems.map((item) => (
                  <NavLink
                    className={({ isActive }) => (isActive ? 'active' : '')}
                    to={item.route}
                    key={item.id}
                    onClick={closeMenu}
                  >
                    {item.title}
                  </NavLink>
                ))}
              </div>

              <div className="menu-contact-card">
                <strong>Account Login</strong>
                <span>Speak to us</span>
                <NavLink to="/contact" onClick={closeMenu}>+91 98765 43210</NavLink>
                <p>Talk to a travel consultant Mon-Fri 9am-7pm IST</p>
              </div>
            </div>

            {activeItem?.children?.length > 0 && (
              <motion.div
                className="mega-panel"
                key={activeItem.id}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 18 }}
                transition={{ duration: 0.28 }}
              >
                <button className="mega-panel-back" type="button" onClick={() => setActiveItem(null)}>
                  <ChevronLeft size={17} strokeWidth={1.7} />
                  <span>{activeItem.title}</span>
                </button>

                <NavLink className="mega-panel-parent-link" to={activeItem.route} onClick={closeMenu}>
                  View all {activeItem.title}
                  <ChevronRight size={16} strokeWidth={1.7} />
                </NavLink>

                <div className="mega-panel-grid">
                  {activeItem.children.map((item) => (
                    <NavLink
                      className={({ isActive }) => (isActive ? 'active' : '')}
                      to={item.route}
                      key={item.id}
                      onClick={closeMenu}
                      onMouseEnter={() => setPreviewItem(item)}
                      onFocus={() => setPreviewItem(item)}
                    >
                      <img
                        src={item.image || images.fallback}
                        onError={(event) => {
                          event.currentTarget.src = images.fallback;
                        }}
                        alt={item.title}
                      />
                      <span>{item.title}</span>
                      <ChevronRight size={16} strokeWidth={1.7} />
                    </NavLink>
                  ))}
                </div>
              </motion.div>
            )}

            {previewItem && (
              <motion.div
                className="mega-preview"
                key={previewItem.id}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35 }}
              >
                <img
                  src={previewItem.image || images.fallback}
                  onError={(event) => {
                    event.currentTarget.src = images.fallback;
                  }}
                  alt={previewItem.title}
                />
                <div>
                  <p>{activeItem?.title || 'Elevated India'}</p>
                  <h3>{previewItem.title}</h3>
                  <span>{previewItem.description}</span>
                </div>
              </motion.div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

export default MegaMenu;
