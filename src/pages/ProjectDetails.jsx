import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, GitBranch, ExternalLink, CheckCircle } from 'lucide-react';
import { projects } from '@data/projects';
import Navbar from '@components/layout/Navbar';
import Footer from '@components/layout/Footer';
import Button from '@components/ui/Button';

/**
 * ProjectDetails page — detailed view of a single project.
 * Accessed via /projects/:slug
 */
const ProjectDetails = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const project = projects.find((p) => p.slug === slug);

  // 404 fallback if project not found
  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-dark text-light gap-4">
        <p className="text-6xl">🔍</p>
        <h1 className="text-2xl font-bold">Project Not Found</h1>
        <Link to="/" className="text-accent hover:underline">← Back to Portfolio</Link>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-dark pt-24 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back button */}
          <motion.button
            onClick={() => navigate(-1)}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 text-sm text-light-dimmed hover:text-accent transition-colors mb-8"
          >
            <ArrowLeft size={16} />
            Back to Projects
          </motion.button>

          {/* Hero banner */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative h-64 rounded-3xl overflow-hidden mb-8 flex items-center justify-center"
            style={{ background: `linear-gradient(135deg, ${project.color}20, ${project.color}05)` }}
          >
            <div className="absolute inset-0 bg-grid opacity-30" />
            <div
              className="relative z-10 w-24 h-24 rounded-3xl flex items-center justify-center text-4xl font-black text-white shadow-glow"
              style={{ background: `linear-gradient(135deg, ${project.color}, ${project.color}aa)` }}
            >
              {project.title.charAt(0)}
            </div>
            {project.featured && (
              <div className="absolute top-4 right-4 tech-tag">⭐ Featured</div>
            )}
          </motion.div>

          {/* Title + category */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <span className="tech-tag">{project.category}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-light mb-4">{project.title}</h1>
            <p className="text-light-dimmed leading-relaxed mb-8">{project.longDescription}</p>
          </motion.div>

          {/* Action links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-3 mb-10"
          >
            <Button variant="primary" icon={ExternalLink} href={project.live} external>
              Live Demo
            </Button>
            <Button variant="secondary" icon={GitBranch} href={project.github} external>
              View Code
            </Button>
          </motion.div>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="p-6 rounded-2xl glass border border-dark-border mb-6"
          >
            <h2 className="text-base font-bold text-light mb-4">Key Features</h2>
            <ul className="grid sm:grid-cols-2 gap-3">
              {project.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-light-dimmed">
                  <CheckCircle size={15} className="text-accent shrink-0 mt-0.5" />
                  {f}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Tech stack */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="p-6 rounded-2xl glass border border-dark-border"
          >
            <h2 className="text-base font-bold text-light mb-4">Tech Stack</h2>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span key={t} className="tech-tag">{t}</span>
              ))}
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default ProjectDetails;
