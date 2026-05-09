import { motion } from 'framer-motion';
import { getSkillLabel } from '@utils/helpers';

/**
 * SkillCard — animated card showing skill name, icon, proficiency level,
 * and an animated progress bar.
 */
const SkillCard = ({ skill, color = '#3B82F6', index = 0, animate = false }) => {
  const { name, level, icon } = skill;
  const label = getSkillLabel(level);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: 'easeOut' }}
      whileHover={{ y: -4, scale: 1.02 }}
      className="group relative p-4 rounded-xl glass border border-dark-border hover:border-accent/30 transition-all duration-300"
    >
      {/* Hover glow */}
      <div
        className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: `radial-gradient(circle at 50% 0%, ${color}10, transparent 70%)` }}
      />

      <div className="relative z-10">
        {/* Icon + name */}
        <div className="flex items-center gap-3 mb-3">
          <span className="text-xl leading-none">{icon}</span>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-light truncate">{name}</p>
            <p className="text-xs text-light-dimmed">{label}</p>
          </div>
          <span
            className="text-xs font-bold tabular-nums"
            style={{ color }}
          >
            {level}%
          </span>
        </div>

        {/* Progress bar */}
        <div className="skill-bar">
          <motion.div
            className="skill-bar-fill"
            style={{ background: `linear-gradient(90deg, ${color}, ${color}99)` }}
            initial={{ width: 0 }}
            whileInView={{ width: `${level}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: index * 0.08 + 0.3, ease: 'easeOut' }}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default SkillCard;
