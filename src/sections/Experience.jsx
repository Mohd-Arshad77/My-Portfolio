import { motion } from 'framer-motion';
import { Briefcase, CheckCircle2, MapPin, Calendar } from 'lucide-react';
import SectionTitle from '@components/ui/SectionTitle';
import { experiences } from '@data/experience';

/**
 * Experience section — shows only real Bridgeon Solutions internship.
 */
const Experience = () => {
  return (
    <section id="experience" className="section-padding bg-dark-card/30 relative overflow-hidden">
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-accent/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="section-container relative z-10">
        <SectionTitle
          preLabel="Experience"
          title="Work"
          highlight="Experience"
          subtitle="Real-world professional development experience in a structured team environment."
        />

        <div className="max-w-3xl mx-auto">
          {experiences.map((exp, i) => {
            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7 }}
                className="relative"
              >
                {/* Main card */}
                <div className="relative p-8 rounded-3xl glass border border-dark-border overflow-hidden">
                  {/* Accent line */}
                  <div
                    className="absolute top-0 left-0 w-1 h-full rounded-l-3xl"
                    style={{ background: `linear-gradient(180deg, ${exp.color}, ${exp.color}44)` }}
                  />

                  {/* Background glow */}
                  <div
                    className="absolute top-0 right-0 w-64 h-64 rounded-full filter blur-3xl opacity-5"
                    style={{ background: exp.color }}
                  />

                  <div className="relative z-10 pl-2">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                      <div className="flex items-start gap-4">
                        {/* Icon */}
                        <div
                          className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-glow"
                          style={{ background: `linear-gradient(135deg, ${exp.color}, ${exp.color}99)` }}
                        >
                          <Briefcase size={20} className="text-white" />
                        </div>

                        <div>
                          <h3 className="text-lg font-black text-light leading-tight">{exp.role}</h3>
                          <p className="text-base font-semibold mt-0.5" style={{ color: exp.color }}>
                            {exp.company}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-col items-start sm:items-end gap-1.5 shrink-0">
                        <span
                          className="text-xs font-semibold px-3 py-1 rounded-full"
                          style={{ background: `${exp.color}15`, color: exp.color, border: `1px solid ${exp.color}30` }}
                        >
                          {exp.type}
                        </span>
                        <div className="flex items-center gap-1.5 text-xs text-light-dimmed">
                          <Calendar size={11} />
                          {exp.duration}
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-light-dimmed">
                          <MapPin size={11} />
                          {exp.location}
                        </div>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-light-dimmed leading-relaxed mb-6 border-l-2 border-dark-border pl-4">
                      {exp.description}
                    </p>

                    {/* Responsibilities */}
                    <div>
                      <p className="text-xs font-bold text-light uppercase tracking-wider mb-4">
                        Responsibilities & Learnings
                      </p>
                      <div className="grid sm:grid-cols-2 gap-2.5">
                        {exp.achievements.map((ach, j) => (
                          <motion.div
                            key={j}
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: j * 0.05 }}
                            className="flex items-start gap-2 text-xs text-light-dimmed p-2.5 rounded-xl bg-dark/30 border border-dark-border/40"
                          >
                            <CheckCircle2 size={13} className="text-accent shrink-0 mt-0.5" />
                            {ach}
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}

          {/* Learning note */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-8 p-5 rounded-2xl border border-accent/20 bg-accent/5 text-center"
          >
            <p className="text-sm text-light-dimmed leading-relaxed">
              <span className="text-accent font-semibold">Self-learning driven</span> — I follow a structured daily scrum workflow, participate in weekly expert reviews, and continuously improve through real project work, mentor feedback, and hands-on problem solving.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
