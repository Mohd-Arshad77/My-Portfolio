import { useState, useEffect } from 'react';

/**
 * Tracks scroll position and calculates scroll progress (0-100).
 * Returns { scrollY, scrollProgress, isScrolled }
 */
const useScroll = (threshold = 80) => {
  const [scrollY, setScrollY] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalHeight > 0 ? (currentScrollY / totalHeight) * 100 : 0;

      setScrollY(currentScrollY);
      setScrollProgress(Math.min(progress, 100));
      setIsScrolled(currentScrollY > threshold);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initialize on mount
    return () => window.removeEventListener('scroll', handleScroll);
  }, [threshold]);

  return { scrollY, scrollProgress, isScrolled };
};

export default useScroll;
