import { motion } from 'framer-motion';
import { Heart, ArrowUp } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '@utils/constants';
import { scrollToSection } from '@utils/helpers';
import SocialLinks from '@components/ui/SocialLinks';

/**
 * Footer — updated for Mohammed Arshad. Clean, no fake content.
 */
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-dark-border bg-dark-card/50">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

      <div className="section-container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-full overflow-hidden border border-accent/40 shrink-0">
                <img src="/assets/hero-photo.jpg" alt="MA"
                  className="w-full h-full object-cover object-top"
                  onError={(e) => { e.target.style.display='none'; e.target.parentElement.style.background='linear-gradient(135deg,#3B82F6,#8B5CF6)'; e.target.parentElement.innerHTML='<span style="color:white;font-size:10px;font-weight:900;display:flex;align-items:center;justify-content:center;height:100%">MA</span>'; }}
                />
              </div>
              <span className="font-bold text-light text-lg">Mohammed Arshad</span>
            </div>
            <p className="text-sm text-light-dimmed leading-relaxed max-w-xs">
              MERN Stack Developer building scalable full-stack applications. Open to junior developer roles and internship opportunities.
            </p>
            <div className="mt-4">
              <SocialLinks size="sm" />
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-bold text-light mb-4 uppercase tracking-widest">Navigation</h3>
            <ul className="space-y-2">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <button
                    onClick={() => scrollToSection(href)}
                    className="text-sm text-light-dimmed hover:text-accent transition-colors"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-bold text-light mb-4 uppercase tracking-widest">Contact</h3>
            <div className="space-y-2 text-sm text-light-dimmed">
              <p>{PERSONAL_INFO.email}</p>
              <p>{PERSONAL_INFO.location}</p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-dark-border/50">
          <p className="text-sm text-light-dimmed flex items-center gap-1.5">
            © {currentYear} Mohammed Arshad. Built with
            <Heart size={12} className="text-red-400 fill-red-400" />
            and React.
          </p>

          <motion.button
            onClick={() => scrollToSection('#hero')}
            whileHover={{ y: -3, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 text-sm text-light-dimmed hover:text-accent transition-colors"
            aria-label="Back to top"
          >
            Back to top
            <span className="w-7 h-7 flex items-center justify-center rounded-lg glass border border-dark-border hover:border-accent/40">
              <ArrowUp size={13} />
            </span>
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
