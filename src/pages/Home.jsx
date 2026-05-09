import { Suspense, lazy } from 'react';
import Navbar from '@components/layout/Navbar';
import Footer from '@components/layout/Footer';

// Eagerly load critical sections
import Hero from '@sections/Hero';
import About from '@sections/About';

// Lazy load remaining sections
const Skills = lazy(() => import('@sections/Skills'));
const Projects = lazy(() => import('@sections/Projects'));
const Experience = lazy(() => import('@sections/Experience'));
const Contact = lazy(() => import('@sections/Contact'));

/**
 * Home page — assembles all sections.
 * Removed: Testimonials, CTA (fake marketing sections).
 */
const Home = () => {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Suspense fallback={<SectionLoader />}>
          <Skills />
          <Projects />
          <Experience />
          <Contact />
        </Suspense>
      </main>
      <Footer />
    </>
  );
};

const SectionLoader = () => (
  <div className="flex justify-center items-center py-20">
    <div className="w-8 h-8 rounded-full border-2 border-accent/30 border-t-accent animate-spin" />
  </div>
);

export default Home;
