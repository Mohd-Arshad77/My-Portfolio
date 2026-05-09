import { motion } from 'framer-motion';

/**
 * FadeIn — wraps children with a fade-in animation on scroll.
 * Accepts delay, duration, and direction.
 */
const FadeIn = ({
  children,
  delay = 0,
  duration = 0.7,
  direction = 'up', // 'up' | 'down' | 'left' | 'right' | 'none'
  distance = 30,
  once = true,
  className = '',
  ...props
}) => {
  const directionMap = {
    up: { y: distance },
    down: { y: -distance },
    left: { x: distance },
    right: { x: -distance },
    none: {},
  };

  return (
    <motion.div
      initial={{ opacity: 0, ...directionMap[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, margin: '-80px' }}
      transition={{ duration, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default FadeIn;
