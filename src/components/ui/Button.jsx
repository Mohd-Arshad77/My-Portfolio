import { motion } from 'framer-motion';
import { cn } from '@utils/helpers';

/**
 * Reusable Button component with primary, secondary, ghost, and outline variants.
 * Supports optional icon, loading state, and full-width mode.
 */
const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'right',
  loading = false,
  fullWidth = false,
  href,
  external = false,
  className = '',
  onClick,
  type = 'button',
  disabled = false,
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-300 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-dark disabled:opacity-50 disabled:cursor-not-allowed';

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
    xl: 'px-10 py-5 text-xl',
  };

  const variants = {
    primary:
      'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-glow hover:shadow-glow-lg hover:scale-[1.02] active:scale-[0.98]',
    secondary:
      'bg-dark-card text-light border border-dark-border hover:border-accent hover:bg-accent/10 active:scale-[0.98]',
    ghost:
      'bg-transparent text-light hover:bg-accent/10 hover:text-accent active:scale-[0.98]',
    outline:
      'bg-transparent text-accent border-2 border-accent hover:bg-accent hover:text-white active:scale-[0.98]',
    danger:
      'bg-red-600 text-white hover:bg-red-700 active:scale-[0.98]',
  };

  const classes = cn(
    baseStyles,
    sizes[size],
    variants[variant],
    fullWidth && 'w-full',
    className
  );

  const content = (
    <>
      {loading ? (
        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
      ) : (
        <>
          {Icon && iconPosition === 'left' && <Icon size={18} />}
          <span>{children}</span>
          {Icon && iconPosition === 'right' && <Icon size={18} />}
        </>
      )}
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        target={external ? '_blank' : '_self'}
        rel={external ? 'noopener noreferrer' : undefined}
        className={classes}
        whileHover={{ scale: disabled ? 1 : 1.02 }}
        whileTap={{ scale: disabled ? 1 : 0.98 }}
        {...props}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled || loading}
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      {...props}
    >
      {content}
    </motion.button>
  );
};

export default Button;
