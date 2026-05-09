import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import Button from '@components/ui/Button';
import MagneticButton from '@components/animations/MagneticButton';
import { scrollToSection } from '@utils/helpers';

/**
 * CTA section — full-width gradient call-to-action encouraging contact/hire.
 */
const CTA = () => {
  return (
    <section id="cta" className="py-20 relative overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/30 via-dark to-violet-900/20" />
      <div className="absolute inset-0 bg-grid opacity-50" />

      {/* Animated blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/15 rounded-full filter blur-3xl animate-blob" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-violet-600/15 rounded-full filter blur-3xl animate-blob animation-delay-300" />

      <div className="section-container relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mx-auto"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-accent/20 text-accent text-sm font-medium mb-8">
            <Sparkles size={14} />
            Open to Opportunities
          </div>

          {/* Heading */}
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-light leading-tight mb-6">
            Let's Build Something{' '}
            <span className="gradient-text">Amazing Together</span>
          </h2>

          {/* Subtext */}
          <p className="text-base sm:text-lg text-light-dimmed max-w-xl mx-auto mb-10 leading-relaxed">
            Whether you need a full-stack web app, REST API, or a polished UI — I'm ready to
            turn your vision into reality. Let's talk.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <MagneticButton>
              <Button
                variant="primary"
                size="lg"
                icon={ArrowRight}
                onClick={() => scrollToSection('#contact')}
                className="min-w-[200px]"
              >
                Start a Project
              </Button>
            </MagneticButton>

            <MagneticButton>
              <Button
                variant="secondary"
                size="lg"
                href="https://calendly.com/alexmorgan"
                external
                className="min-w-[200px]"
              >
                Schedule a Call
              </Button>
            </MagneticButton>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap items-center justify-center gap-6 mt-12 text-sm text-light-dimmed">
            {[
              '✅ 20+ Projects Delivered',
              '⚡ Fast Response Time',
              '🔒 NDA Friendly',
              '💯 Satisfaction Guaranteed',
            ].map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
