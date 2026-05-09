import { RouterProvider } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import router from './routes';
import { ThemeProvider } from '@context/ThemeContext';
import Loader from '@components/ui/Loader';

/**
 * Custom animated cursor — dot + trailing outline ring.
 * Only rendered on non-touch desktop devices.
 */
const CustomCursor = () => {
  const dotRef = useRef(null);
  const outlineRef = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });
  const outline = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Detect touch-only devices and skip
    if (window.matchMedia('(hover: none)').matches) return;

    let animId;

    const onMouseMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      if (dotRef.current) {
        dotRef.current.style.left = `${e.clientX}px`;
        dotRef.current.style.top = `${e.clientY}px`;
      }
    };

    const onMouseOver = (e) => {
      const isInteractive =
        e.target.tagName === 'A' ||
        e.target.tagName === 'BUTTON' ||
        e.target.closest('a') ||
        e.target.closest('button');

      if (outlineRef.current) {
        outlineRef.current.style.width = isInteractive ? '52px' : '36px';
        outlineRef.current.style.height = isInteractive ? '52px' : '36px';
        outlineRef.current.style.opacity = isInteractive ? '0.7' : '0.5';
      }
    };

    const animate = () => {
      outline.current.x += (mouse.current.x - outline.current.x) * 0.15;
      outline.current.y += (mouse.current.y - outline.current.y) * 0.15;
      if (outlineRef.current) {
        outlineRef.current.style.left = `${outline.current.x}px`;
        outlineRef.current.style.top = `${outline.current.y}px`;
      }
      animId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseover', onMouseOver);
    animId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', onMouseOver);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={outlineRef} className="cursor-outline" aria-hidden="true" />
    </>
  );
};

/**
 * App — root component: ThemeProvider → Loader → CustomCursor → RouterProvider
 */
const App = () => {
  const [loading, setLoading] = useState(true);

  return (
    <ThemeProvider>
      <AnimatePresence>
        {loading && <Loader key="loader" onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      <CustomCursor />

      {!loading && <RouterProvider router={router} />}
    </ThemeProvider>
  );
};

export default App;
