import { motion } from 'framer-motion';

/**
 * SectionTitle component — displays a pre-label, bold heading, and optional subtitle.
 * Animates in with fade-up on scroll.
 */
const SectionTitle = ({
  preLabel,
  title,
  highlight,
  subtitle,
  centered = true,
  className = '',
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className={`${centered ? 'text-center' : 'text-left'} mb-14 ${className}`}
    >
      {/* Pre-label pill */}
      {preLabel && (
        <div className={`inline-flex items-center gap-2 mb-4 ${centered ? 'mx-auto' : ''}`}>
          <span className="w-6 h-0.5 bg-accent rounded-full" />
          <span className="text-sm font-semibold text-accent tracking-widest uppercase">
            {preLabel}
          </span>
          <span className="w-6 h-0.5 bg-accent rounded-full" />
        </div>
      )}

      {/* Main heading */}
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-light leading-tight">
        {title}{' '}
        {highlight && (
          <span className="gradient-text-static">{highlight}</span>
        )}
      </h2>

      {/* Animated underline */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
        className={`mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-blue-500 to-violet-500 ${centered ? 'mx-auto' : ''}`}
      />

      {/* Subtitle */}
      {subtitle && (
        <p className="mt-5 text-base sm:text-lg text-light-dimmed max-w-2xl leading-relaxed mx-auto">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};

export default SectionTitle;
