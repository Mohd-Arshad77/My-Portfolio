import { motion } from 'framer-motion';

/**
 * SlideUp — wraps children in a staggered slide-up animation.
 * Useful for lists and grids — each child animates sequentially.
 */

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

/** Parent container — wraps a list of SlideUp.Item children */
const SlideUp = ({ children, className = '', delay = 0 }) => (
  <motion.div
    variants={{
      ...containerVariants,
      visible: {
        transition: { staggerChildren: 0.1, delayChildren: delay },
      },
    }}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: '-60px' }}
    className={className}
  >
    {children}
  </motion.div>
);

/** Individual animated item */
SlideUp.Item = ({ children, className = '' }) => (
  <motion.div variants={itemVariants} className={className}>
    {children}
  </motion.div>
);

export default SlideUp;
