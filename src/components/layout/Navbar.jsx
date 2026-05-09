import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, Sun, Moon, Download } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import useScroll from '@hooks/useScroll';
import useTheme from '@hooks/useTheme';
import { NAV_LINKS, PERSONAL_INFO } from '@utils/constants';
import { scrollToSection } from '@utils/helpers';
import Sidebar from './Sidebar';

/**
 * Navbar — updated for Mohammed Arshad.
 * NAV_LINKS from constants.js (no Testimonials/Services).
 */
const Navbar = () => {
  const { isScrolled, scrollProgress } = useScroll();
  const { isDark, toggleTheme } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.3, rootMargin: '-80px 0px 0px 0px' }
    );

    NAV_LINKS.forEach(({ href }) => {
      const el = document.querySelector(href);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (href) => {
    if (isHome) scrollToSection(href);
  };

  return (
    <>
      {/* Scroll Progress Bar */}
      <div
        className="progress-bar"
        style={{ width: `${scrollProgress}%` }}
        role="progressbar"
        aria-valuenow={scrollProgress}
        aria-label="Page scroll progress"
      />

      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'nav-blur shadow-card py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="section-container flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group" aria-label="Mohammed Arshad Portfolio">
            <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-accent/40 shadow-glow group-hover:shadow-glow-lg transition-all shrink-0">
              <img src="/assets/hero-photo.jpg" alt="Mohammed Arshad"
                className="w-full h-full object-cover object-top"
                onError={(e) => {
                  e.target.style.display='none';
                  e.target.parentElement.style.background='linear-gradient(135deg,#3B82F6,#8B5CF6)';
                  e.target.parentElement.classList.add('flex','items-center','justify-center','rounded-lg');
                  e.target.parentElement.innerHTML='<span style="color:white;font-size:10px;font-weight:900">MA</span>';
                }}
              />
            </div>
            <span className="font-bold text-light hidden sm:block text-sm">
              Mohammed <span className="gradient-text-static">Arshad</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1" role="navigation" aria-label="Main navigation">
            {NAV_LINKS.map(({ label, href }) => {
              const sectionId = href.replace('#', '');
              const isActive = activeSection === sectionId;
              return (
                <button
                  key={label}
                  onClick={() => handleNavClick(href)}
                  className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                    isActive ? 'text-accent' : 'text-light-dimmed hover:text-light hover:bg-white/5'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {label}
                  {isActive && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full bg-accent"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            {/* Theme toggle */}
            <motion.button
              onClick={toggleTheme}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-9 h-9 flex items-center justify-center rounded-lg glass border border-dark-border text-light-dimmed hover:text-accent hover:border-accent/40 transition-all"
              aria-label="Toggle theme"
            >
              <AnimatePresence mode="wait">
                {isDark ? (
                  <motion.span key="sun" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <Sun size={15} />
                  </motion.span>
                ) : (
                  <motion.span key="moon" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <Moon size={15} />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            {/* Resume */}
            <a
              href={PERSONAL_INFO.resume}
              download
              className="hidden md:flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg bg-accent/10 text-accent border border-accent/20 hover:bg-accent hover:text-white transition-all duration-300"
            >
              <Download size={14} />
              Resume
            </a>

            {/* Hamburger */}
            <motion.button
              onClick={() => setSidebarOpen(true)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="lg:hidden w-9 h-9 flex items-center justify-center rounded-lg glass border border-dark-border text-light"
              aria-label="Open menu"
            >
              <Menu size={17} />
            </motion.button>
          </div>
        </div>
      </motion.header>

      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activeSection={activeSection}
        onNavClick={handleNavClick}
      />
    </>
  );
};

export default Navbar;
