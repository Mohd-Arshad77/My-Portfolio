import { motion, AnimatePresence } from 'framer-motion';
import { X, Download } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '@utils/constants';
import SocialLinks from '@components/ui/SocialLinks';

/**
 * Sidebar — mobile slide-in navigation panel.
 */
const Sidebar = ({ isOpen, onClose, activeSection, onNavClick }) => {
  const handleNavClick = (href) => {
    onNavClick(href);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="sidebar-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm lg:hidden"
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            key="sidebar-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 z-[70] w-72 flex flex-col bg-dark-card border-l border-dark-border lg:hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-dark-border">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full overflow-hidden border border-accent/40 shrink-0">
                  <img src="/assets/hero-photo.jpg" alt="MA" className="w-full h-full object-cover object-top"
                    onError={(e) => { e.target.style.display='none'; e.target.parentElement.style.background='linear-gradient(135deg,#3B82F6,#8B5CF6)'; e.target.parentElement.innerHTML='<span style="color:white;font-size:10px;font-weight:900;display:flex;align-items:center;justify-content:center;height:100%">MA</span>'; }} />
                </div>
                <span className="font-bold text-light">Mohammed Arshad</span>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 flex items-center justify-center rounded-lg text-light-dimmed hover:text-light hover:bg-white/5 transition-colors"
                aria-label="Close menu"
              >
                <X size={18} />
              </button>
            </div>

            {/* Nav links */}
            <nav className="flex-1 overflow-y-auto p-5 space-y-1">
              {NAV_LINKS.map(({ label, href }, i) => {
                const sectionId = href.replace('#', '');
                const isActive = activeSection === sectionId;
                return (
                  <motion.button
                    key={label}
                    onClick={() => handleNavClick(href)}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07 }}
                    className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-accent/10 text-accent border border-accent/20'
                        : 'text-light-dimmed hover:text-light hover:bg-white/5'
                    }`}
                  >
                    <span className="text-accent/60 mr-2 font-mono text-xs">
                      {String(i + 1).padStart(2, '0')}.
                    </span>
                    {label}
                  </motion.button>
                );
              })}
            </nav>

            {/* Footer */}
            <div className="p-5 border-t border-dark-border space-y-4">
              <a
                href={PERSONAL_INFO.resume}
                download
                className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl bg-accent text-white text-sm font-semibold hover:bg-accent-dark transition-colors"
              >
                <Download size={15} />
                Download Resume
              </a>
              <SocialLinks direction="row" size="sm" className="justify-center" />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default Sidebar;
