import { motion } from 'framer-motion';
import { ExternalLink, GitBranch, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

/**
 * ProjectCard — bento-style project card with hover reveal overlay,
 * tech tags, category badge, and action links.
 */
const ProjectCard = ({ project, index = 0 }) => {
  const { slug, title, category, description, tech, github, live, color, featured } = project;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
      className="group relative flex flex-col h-full"
    >
      <div className="relative flex flex-col h-full overflow-hidden rounded-2xl glass border border-dark-border hover:border-accent/40 transition-all duration-500 card-glow">
        
        {/* Colored top accent line */}
        <div
          className="absolute top-0 left-0 right-0 h-0.5 opacity-80 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: `linear-gradient(90deg, ${color}, transparent)` }}
        />

        {/* Header area (image placeholder + overlay) */}
        <div
          className="relative h-44 overflow-hidden flex items-center justify-center"
          style={{ background: `linear-gradient(135deg, ${color}15, ${color}05)` }}
        >
          {/* Decorative grid background */}
          <div className="absolute inset-0 bg-grid opacity-30" />

          {/* Project initial / icon */}
          <div
            className="relative z-10 w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-black text-white shadow-lg"
            style={{ background: `linear-gradient(135deg, ${color}, ${color}aa)` }}
          >
            {title.charAt(0)}
          </div>

          {/* Featured badge */}
          {featured && (
            <div className="absolute top-3 right-3 text-xs font-semibold px-2.5 py-1 rounded-full bg-accent/20 text-accent border border-accent/30">
              ⭐ Featured
            </div>
          )}

          {/* Category badge */}
          <div className="absolute bottom-3 left-3 tech-tag">
            {category}
          </div>

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-dark/80 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center gap-4">
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 text-white text-sm font-medium border border-white/20 hover:bg-white/20 transition-colors"
              onClick={(e) => e.stopPropagation()}
            >
              <GitBranch size={16} /> GitHub
            </a>
            <a
              href={live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-accent text-white text-sm font-medium hover:bg-accent-dark transition-colors"
              onClick={(e) => e.stopPropagation()}
            >
              <ExternalLink size={16} /> Live Demo
            </a>
          </div>
        </div>

        {/* Body */}
        <div className="flex flex-col flex-1 p-5">
          {/* Title + link */}
          <div className="flex items-start justify-between gap-3 mb-2">
            <h3 className="text-base font-bold text-light group-hover:text-accent transition-colors leading-snug">
              {title}
            </h3>
            <Link
              to={`/projects/${slug}`}
              className="shrink-0 p-1.5 rounded-lg text-light-dimmed hover:text-accent hover:bg-accent/10 transition-all"
            >
              <ArrowUpRight size={16} />
            </Link>
          </div>

          {/* Description */}
          <p className="text-sm text-light-dimmed leading-relaxed line-clamp-2 mb-4 flex-1">
            {description}
          </p>

          {/* Tech stack tags */}
          <div className="flex flex-wrap gap-1.5">
            {tech.slice(0, 4).map((t) => (
              <span key={t} className="tech-tag text-xs">
                {t}
              </span>
            ))}
            {tech.length > 4 && (
              <span className="tech-tag text-xs">+{tech.length - 4} more</span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
