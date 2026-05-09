/** Utility helper functions */

/**
 * Smoothly scrolls to a section by ID.
 * @param {string} id - Section element id (with or without #)
 */
export const scrollToSection = (id) => {
  const target = document.querySelector(id.startsWith('#') ? id : `#${id}`);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

/**
 * Truncates text to a given word count.
 */
export const truncate = (text, maxWords = 20) => {
  const words = text.split(' ');
  if (words.length <= maxWords) return text;
  return words.slice(0, maxWords).join(' ') + '...';
};

/**
 * Returns a className string conditionally.
 */
export const cn = (...classes) => classes.filter(Boolean).join(' ');

/**
 * Returns formatted date string.
 */
export const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'long' });

/**
 * Stagger delay helper for animations (returns ms string).
 */
export const staggerDelay = (index, base = 100) => `${index * base}ms`;

/**
 * Validate email format.
 */
export const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

/**
 * Get skill level label from numeric value.
 */
export const getSkillLabel = (level) => {
  if (level >= 90) return 'Expert';
  if (level >= 75) return 'Advanced';
  if (level >= 60) return 'Intermediate';
  return 'Beginner';
};

/**
 * Map icon name string to a generic category color.
 */
export const getCategoryColor = (category) => {
  const map = {
    'Full Stack': '#3B82F6',
    Frontend: '#8B5CF6',
    Backend: '#10B981',
    Mobile: '#F59E0B',
  };
  return map[category] || '#3B82F6';
};
