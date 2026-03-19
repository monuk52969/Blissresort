import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useActiveSection } from '../../hooks/useScroll';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  // Track active section for navbar highlighting
  const sectionIds = ['about', 'accommodations', 'experiences', 'gallery', 'dining', 'wellness', 'testimonials', 'booking', 'faq', 'location'];
  const activeSection = useActiveSection(sectionIds, 150);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const toggleMenu = () => setIsOpen(!isOpen);

  // Animation variants mapped from the GSAP timeline
  const menuVariants = {
    closed: { x: '120%', transition: { duration: 0.7, ease: [0.65, 0.01, 0.05, 0.99] } },
    open: { x: '0%', transition: { duration: 0.7, ease: [0.65, 0.01, 0.05, 0.99] } }
  };

  const overlayVariants = {
    closed: { opacity: 0, transition: { duration: 0.7 } },
    open: { opacity: 1, transition: { duration: 0.7 } }
  };

  const panelVariants = {
    closed: { x: '101%' },
    open: (i) => ({
      x: '0%',
      transition: { duration: 0.575, ease: [0.65, 0.01, 0.05, 0.99], delay: i * 0.12 }
    })
  };

  const linkVariants = {
    closed: { y: '140%', rotate: 10, opacity: 0 },
    open: (i) => ({
      y: '0%',
      rotate: 0,
      opacity: 1,
      transition: { duration: 0.7, ease: [0.65, 0.01, 0.05, 0.99], delay: 0.35 + (i * 0.05) }
    })
  };

  const fadeVariants = {
    closed: { opacity: 0, y: 50 },
    open: (i) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.65, 0.01, 0.05, 0.99], delay: 0.2 + (i * 0.04) }
    })
  };

  const { isDark, toggleTheme } = useTheme();

  const scrollToSection = (sectionId) => {
    setIsOpen(false);
    
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  const menuItems = [
    { title: 'About us', num: '01', id: 'about' },
    { title: 'Accommodations', num: '02', id: 'accommodations' },
    { title: 'Experiences', num: '03', id: 'experiences' },
    { title: 'Dining', num: '04', id: 'dining' },
    { title: 'Wellness', num: '05', id: 'wellness' },
    { title: 'Gallery', num: '06', id: 'gallery' },
    { title: 'Testimonials', num: '07', id: 'testimonials' },
    { title: 'Booking', num: '08', id: 'booking' },
    { title: 'FAQ', num: '09', id: 'faq' },
    { title: 'Location', num: '10', id: 'location' }
  ];

  return (
    <>
      <div className="osmo-ui">
        <header className={`header ${scrolled ? 'scrolled' : ''}`}>
          <div className="container is--full header-container-custom">
            <nav className="nav-row">
              <button 
                aria-label="home" 
                className="nav-logo-row w-inline-block" 
                onClick={() => {
                  setIsOpen(false);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                style={{background: 'none', border: 'none', cursor: 'pointer', padding: 0}}
              >
                <img src="https://forestblissresort.com/assets/images/logo-dark.png" alt="Forest Bliss Logo" className="nav-logo-image" style={{ width: '150px' }} />
              </button>
              <div className="nav-row__right">
                <motion.button
                  onClick={toggleTheme}
                  className="theme-toggle"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label="Toggle dark mode"
                >
                  {isDark ? <Sun size={20} /> : <Moon size={20} />}
                </motion.button>
                <button role="button" onClick={toggleMenu} className="menu-button">
                  <div className="menu-button-text">
                    <motion.p 
                      className="p-large"
                      animate={{ y: isOpen ? '-100%' : '0%' }}
                      transition={{ duration: 0.5, ease: [0.65, 0.01, 0.05, 0.99] }}
                    >
                      Menu
                    </motion.p>
                    <motion.p 
                      className="p-large"
                      animate={{ y: isOpen ? '-100%' : '0%' }}
                      transition={{ duration: 0.5, ease: [0.65, 0.01, 0.05, 0.99] }}
                    >
                      Close
                    </motion.p>
                  </div>
                  <motion.div 
                    className="icon-wrap"
                    animate={{ rotate: isOpen ? 315 : 0 }}
                    transition={{ duration: 0.5, ease: [0.65, 0.01, 0.05, 0.99] }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 16 16" fill="none" className="menu-button-icon">
                      <path d="M7.33333 16L7.33333 -3.2055e-07L8.66667 -3.78832e-07L8.66667 16L7.33333 16Z" fill="currentColor"></path>
                      <path d="M16 8.66667L-2.62269e-07 8.66667L-3.78832e-07 7.33333L16 7.33333L16 8.66667Z" fill="currentColor"></path>
                      <path d="M6 7.33333L7.33333 7.33333L7.33333 6C7.33333 6.73637 6.73638 7.33333 6 7.33333Z" fill="currentColor"></path>
                      <path d="M10 7.33333L8.66667 7.33333L8.66667 6C8.66667 6.73638 9.26362 7.33333 10 7.33333Z" fill="currentColor"></path>
                      <path d="M6 8.66667L7.33333 8.66667L7.33333 10C7.33333 9.26362 6.73638 8.66667 6 8.66667Z" fill="currentColor"></path>
                      <path d="M10 8.66667L8.66667 8.66667L8.66667 10C8.66667 9.26362 9.26362 8.66667 10 8.66667Z" fill="currentColor"></path>
                    </svg>
                  </motion.div>
                </button>
              </div>
            </nav>
          </div>
        </header>
      </div>

      <AnimatePresence>
        {isOpen && (
          <div className="nav-fullscreen-overlay">
            <motion.div 
              className="overlay" 
              onClick={toggleMenu}
              variants={overlayVariants}
              initial="closed"
              animate="open"
              exit="closed"
            ></motion.div>
            
            <motion.nav 
              className="menu"
              variants={menuVariants}
              initial="closed"
              animate="open"
              exit="closed"
            >
              <div className="menu-bg">
                <motion.div custom={0} variants={panelVariants} initial="closed" animate="open" exit="closed" className="bg-panel first"></motion.div>
                <motion.div custom={1} variants={panelVariants} initial="closed" animate="open" exit="closed" className="bg-panel second"></motion.div>
                <motion.div custom={2} variants={panelVariants} initial="closed" animate="open" exit="closed" className="bg-panel"></motion.div>
              </div>
              
              <div className="menu-inner">
                <ul className="menu-list">
                  {menuItems.map((item, i) => (
                    <li key={item.num} className="menu-list-item">
                      <button 
                        className={`menu-link w-inline-block ${activeSection === item.id ? 'active' : ''}`}
                        onClick={() => scrollToSection(item.id)}
                        style={{background: 'none', border: 'none', cursor: 'pointer', padding: 0, width: '100%', textAlign: 'left'}}
                      >
                        <motion.div 
                          custom={i}
                          variants={linkVariants}
                          initial="closed"
                          animate="open"
                          exit="closed"
                        >
                          <p className="menu-link-heading">{item.title}</p>
                        </motion.div>
                        <motion.div 
                          custom={i}
                          variants={linkVariants}
                          initial="closed"
                          animate="open"
                          exit="closed"
                        >
                          <p className="eyebrow">{item.num}</p>
                        </motion.div>
                        <div className="menu-link-bg"></div>
                      </button>
                    </li>
                  ))}
                </ul>
                
                <div className="menu-details">
                  <motion.p 
                    custom={0} variants={fadeVariants} initial="closed" animate="open" exit="closed" 
                    className="p-small"
                  >
                    Socials
                  </motion.p>
                  <div className="socials-row">
                    {['Instagram', 'LinkedIn', 'X/Twitter', 'Awwwards'].map((social, i) => (
                      <motion.a 
                        key={social}
                        href="#" 
                        className="p-large text-link"
                        custom={i + 1}
                        variants={fadeVariants}
                        initial="closed"
                        animate="open"
                        exit="closed"
                      >
                        {social}
                      </motion.a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.nav>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
