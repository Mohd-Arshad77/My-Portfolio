import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Monitor, Server, Database, Cloud, Wrench, BookOpen } from 'lucide-react';
import SectionTitle from '@components/ui/SectionTitle';
import { skillCategories } from '@data/skills';

const categoryIcons = { Monitor, Server, Database, Cloud, Wrench, BookOpen };

/**
 * Skills section — categorized tech stacks only, no percentage bars.
 */
const Skills = () => {
  const [activeTab, setActiveTab] = useState('frontend');
  const activeCategory = skillCategories.find((c) => c.id === activeTab);

  return (
    <section id="skills" className="section-padding bg-dark-card/30 relative overflow-hidden">
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-80 h-80 bg-violet-600/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="section-container relative z-10">
        <SectionTitle
          preLabel="Tech Stack"
          title="Skills &"
          highlight="Technologies"
          subtitle="The tools and technologies I use to build scalable, production-ready applications."
        />

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {skillCategories.map(({ id, label, icon, color }) => {
            const Icon = categoryIcons[icon];
            const isActive = activeTab === id;
            return (
              <motion.button
                key={id}
                onClick={() => setActiveTab(id)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                  isActive
                    ? 'text-white shadow-glow'
                    : 'glass border border-dark-border text-light-dimmed hover:text-light'
                }`}
                style={isActive ? { background: `linear-gradient(135deg, ${color}, ${color}cc)` } : {}}
              >
                {Icon && <Icon size={14} />}
                {label}
              </motion.button>
            );
          })}
        </div>

        {/* Skill chips grid — no progress bars */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35 }}
          >
            {/* Category description header */}
            <div className="text-center mb-8">
              <div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-2"
                style={{
                  background: `${activeCategory?.color}15`,
                  color: activeCategory?.color,
                  border: `1px solid ${activeCategory?.color}30`,
                }}
              >
                {activeCategory && categoryIcons[activeCategory.icon] && (() => {
                  const Icon = categoryIcons[activeCategory.icon];
                  return <Icon size={14} />;
                })()}
                {activeCategory?.label}
              </div>
              <p className="text-xs text-light-dimmed">{activeCategory?.skills.length} technologies</p>
            </div>

            {/* Chips */}
            <motion.div
              className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto"
              variants={{
                visible: { transition: { staggerChildren: 0.05 } },
                hidden: {},
              }}
              initial="hidden"
              animate="visible"
            >
              {activeCategory?.skills.map((skill, i) => (
                <motion.div
                  key={skill.name}
                  variants={{
                    hidden: { opacity: 0, scale: 0.85 },
                    visible: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
                  }}
                  whileHover={{ scale: 1.06, y: -3 }}
                  className="group flex items-center gap-2.5 px-4 py-2.5 rounded-xl glass border border-dark-border hover:border-accent/40 transition-all duration-300 cursor-default"
                  style={{ '--cat-color': activeCategory?.color }}
                >
                  <span className="text-lg leading-none">{skill.icon}</span>
                  <span className="text-sm font-medium text-light group-hover:text-accent transition-colors">
                    {skill.name}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* All tech quick view */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-16 p-6 rounded-2xl glass border border-dark-border"
        >
          <p className="text-sm font-bold text-light mb-4 text-center">Complete Tech Stack at a Glance</p>
          <div className="flex flex-wrap justify-center gap-2">
            {skillCategories.flatMap(cat => cat.skills).map((skill) => (
              <span key={skill.name} className="tech-tag text-xs">
                {skill.icon} {skill.name}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
