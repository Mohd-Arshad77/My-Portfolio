import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, GitBranch, ArrowUpRight, X, CheckCircle } from 'lucide-react';
import SectionTitle from '@components/ui/SectionTitle';
import { projects, projectCategories } from '@data/projects';

/**
 * ProjectCard — premium project card with modal detail view.
 */
const ProjectCard = ({ project, index = 0, onOpenModal }) => {
  const { title, category, description, tech, github, githubFrontend, githubBackend, live, color, featured } = project;
  const hasLive = !!live;
  const hasGithub = !!github;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative flex flex-col h-full"
    >
      <div className="relative flex flex-col h-full overflow-hidden rounded-2xl glass border border-dark-border hover:border-accent/40 transition-all duration-500 card-glow">

        {/* Colored top line */}
        <div
          className="absolute top-0 left-0 right-0 h-0.5"
          style={{ background: `linear-gradient(90deg, ${color}, transparent)` }}
        />

        {/* Card header */}
        <div
          className="relative h-40 flex items-center justify-center overflow-hidden"
          style={{ background: `linear-gradient(135deg, ${color}12, ${color}04)` }}
        >
          <div className="absolute inset-0 bg-grid opacity-25" />

          {/* Project initial */}
          <div
            className="relative z-10 w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-black text-white shadow-lg transition-transform duration-300 group-hover:scale-110"
            style={{ background: `linear-gradient(135deg, ${color}, ${color}99)` }}
          >
            {title.charAt(0)}
          </div>

          {/* Featured badge */}
          {featured && (
            <div className="absolute top-3 right-3 text-xs font-semibold px-2.5 py-1 rounded-full bg-accent/20 text-accent border border-accent/30">
              ⭐ Featured
            </div>
          )}

          {/* Category */}
          <div className="absolute bottom-3 left-3 tech-tag text-xs">{category}</div>
        </div>

        {/* Body */}
        <div className="flex flex-col flex-1 p-5">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="text-sm font-bold text-light group-hover:text-accent transition-colors leading-snug">
              {title}
            </h3>
            <button
              onClick={() => onOpenModal(project)}
              className="shrink-0 p-1.5 rounded-lg text-light-dimmed hover:text-accent hover:bg-accent/10 transition-all"
              aria-label="View details"
            >
              <ArrowUpRight size={15} />
            </button>
          </div>

          <p className="text-xs text-light-dimmed leading-relaxed line-clamp-3 mb-4 flex-1">
            {description}
          </p>

          {/* Tech tags */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {tech.slice(0, 5).map((t) => (
              <span key={t} className="tech-tag text-xs">{t}</span>
            ))}
            {tech.length > 5 && <span className="tech-tag text-xs">+{tech.length - 5}</span>}
          </div>

          {/* Action links */}
          <div className="flex items-center gap-2 pt-3 border-t border-dark-border/50">
            {hasGithub && (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-medium text-light-dimmed hover:text-accent transition-colors"
              >
                <GitBranch size={13} /> Code
              </a>
            )}
            {githubFrontend && (
              <a href={githubFrontend} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-medium text-light-dimmed hover:text-accent transition-colors">
                <GitBranch size={13} /> Frontend
              </a>
            )}
            {githubBackend && (
              <a href={githubBackend} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-medium text-light-dimmed hover:text-accent transition-colors">
                <GitBranch size={13} /> Backend
              </a>
            )}
            {!hasGithub && !githubFrontend && (
              <span className="text-xs text-light-dimmed/50 italic">No repo yet</span>
            )}
            {hasLive && (
              <a
                href={live}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-auto flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent text-white text-xs font-semibold hover:bg-accent-dark transition-colors"
              >
                <ExternalLink size={12} /> Live Demo
              </a>
            )}
            {!hasLive && (
              <span className="ml-auto text-xs text-light-dimmed/50 italic">No live link</span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

/**
 * Project detail modal
 */
const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;
  const { title, longDescription, features, tech, github, githubFrontend, githubBackend, live, color, category } = project;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: 'spring', damping: 25 }}
        className="relative w-full max-w-xl bg-dark-card border border-dark-border rounded-3xl overflow-hidden shadow-card max-h-[85vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="relative p-6 pb-4 flex items-start justify-between"
          style={{ background: `linear-gradient(135deg, ${color}15, transparent)` }}
        >
          <div
            className="absolute top-0 left-0 right-0 h-0.5"
            style={{ background: `linear-gradient(90deg, ${color}, transparent)` }}
          />
          <div>
            <span className="tech-tag text-xs mb-2 inline-block">{category}</span>
            <h3 className="text-lg font-black text-light">{title}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl glass border border-dark-border text-light-dimmed hover:text-light transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <p className="text-sm text-light-dimmed leading-relaxed">{longDescription}</p>

          {/* Features */}
          <div>
            <h4 className="text-sm font-bold text-light mb-3">Key Features</h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-xs text-light-dimmed">
                  <CheckCircle size={13} className="text-accent shrink-0 mt-0.5" />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          {/* Tech */}
          <div>
            <h4 className="text-sm font-bold text-light mb-3">Tech Stack</h4>
            <div className="flex flex-wrap gap-1.5">
              {tech.map((t) => <span key={t} className="tech-tag text-xs">{t}</span>)}
            </div>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-3 pt-2 border-t border-dark-border/50">
            {github && (
              <a href={github} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl glass border border-dark-border text-sm font-medium text-light-dimmed hover:text-accent hover:border-accent/40 transition-all">
                <GitBranch size={14} /> GitHub
              </a>
            )}
            {githubFrontend && (
              <a href={githubFrontend} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl glass border border-dark-border text-sm font-medium text-light-dimmed hover:text-accent hover:border-accent/40 transition-all">
                <GitBranch size={14} /> Frontend
              </a>
            )}
            {githubBackend && (
              <a href={githubBackend} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl glass border border-dark-border text-sm font-medium text-light-dimmed hover:text-accent hover:border-accent/40 transition-all">
                <GitBranch size={14} /> Backend
              </a>
            )}
            {live && (
              <a href={live} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-accent text-white text-sm font-semibold hover:bg-accent-dark transition-colors">
                <ExternalLink size={14} /> Live Demo
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

/**
 * Projects section — 4 real projects with modal details.
 */
const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filtered = activeFilter === 'All' ? projects : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="section-padding relative overflow-hidden">
      <div className="absolute right-0 bottom-0 w-96 h-96 bg-accent/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="section-container relative z-10">
        <SectionTitle
          preLabel="My Work"
          title="Featured"
          highlight="Projects"
          subtitle="Real-world MERN stack applications built from scratch — from architecture to deployment."
        />

        {/* Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {projectCategories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all duration-300 ${
                activeFilter === cat
                  ? 'bg-accent text-white shadow-glow'
                  : 'glass border border-dark-border text-light-dimmed hover:border-accent/30 hover:text-light'
              }`}
            >
              {cat}
              {cat !== 'All' && (
                <span className={`ml-2 text-xs ${activeFilter === cat ? 'text-white/70' : 'text-light-dimmed'}`}>
                  ({projects.filter((p) => p.category === cat).length})
                </span>
              )}
            </motion.button>
          ))}
        </div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-6"
          >
            {filtered.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={i}
                onOpenModal={setSelectedProject}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com/Mohd-Arshad77"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass border border-dark-border text-light-dimmed hover:text-accent hover:border-accent/40 text-sm font-medium transition-all"
          >
            <GitBranch size={15} />
            View all projects on GitHub
          </a>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
