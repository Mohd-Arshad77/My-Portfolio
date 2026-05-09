import { motion } from 'framer-motion';
import { Code2, Server, Globe, GitBranch, BookOpen, Download, MapPin } from 'lucide-react';
import SectionTitle from '@components/ui/SectionTitle';
import FadeIn from '@components/animations/FadeIn';
import Button from '@components/ui/Button';
import { PERSONAL_INFO } from '@utils/constants';

const highlights = [
  {
    icon: Code2,
    label: 'Full Stack Focus',
    desc: 'MERN stack — React, Node.js, Express, MongoDB',
    color: '#3B82F6',
  },
  {
    icon: Server,
    label: 'Backend & APIs',
    desc: 'REST APIs, JWT auth, RBAC, Socket.IO, Nodemailer',
    color: '#8B5CF6',
  },
  {
    icon: Globe,
    label: 'Real-Time Systems',
    desc: 'Live notifications, chat, and event-driven features',
    color: '#10B981',
  },
  {
    icon: GitBranch,
    label: 'Deployment',
    desc: 'Vercel, Render, Cloudinary, Git workflows',
    color: '#F59E0B',
  },
];

/**
 * About section — genuine bio for Mohammed Arshad.
 */
const About = () => {
  return (
    <section id="about" className="section-padding relative overflow-hidden">
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-accent/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="section-container relative z-10">
        <SectionTitle
          preLabel="About Me"
          title="Who I"
          highlight="Am"
          subtitle="A self-driven MERN stack developer focused on building real, production-grade web applications."
        />

        <div className="grid lg:grid-cols-2 gap-14 items-start mb-16">
          {/* Left — Photo + info below */}
          <FadeIn direction="left" delay={0.1}>
            <div className="relative flex flex-col items-center gap-4">
              {/* Background glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-violet-500/10 rounded-3xl blur-2xl pointer-events-none" />

              {/* Photo — clean, no overlay */}
              <div className="relative rounded-3xl overflow-hidden border border-dark-border shadow-card w-full max-w-sm aspect-[4/5]">
                <img
                  src={PERSONAL_INFO.photo}
                  alt={PERSONAL_INFO.name}
                  className="w-full h-full object-cover object-top"
                  onError={(e) => {
                    e.target.parentElement.style.background = 'linear-gradient(135deg, #3B82F6, #8B5CF6)';
                    e.target.style.display = 'none';
                  }}
                />
              </div>

              {/* Name / role / location — below photo */}
              <div className="w-full max-w-sm px-4 py-3 rounded-2xl glass border border-dark-border text-center">
                <p className="text-sm font-bold text-light">{PERSONAL_INFO.name}</p>
                <p className="text-xs text-accent font-medium mt-0.5">{PERSONAL_INFO.title}</p>
                <div className="flex items-center justify-center gap-1.5 mt-1.5">
                  <MapPin size={11} className="text-light-dimmed" />
                  <span className="text-xs text-light-dimmed">{PERSONAL_INFO.location}</span>
                </div>
              </div>
            </div>
          </FadeIn>


          {/* Right — Bio */}
          <FadeIn direction="right" delay={0.2}>
            <div className="space-y-6">
              <div className="space-y-4 text-light-dimmed leading-relaxed text-sm sm:text-base">
                <p>
                  I'm <span className="text-light font-semibold">{PERSONAL_INFO.name}</span>, a Full Stack Engineer specializing in the{' '}
                  <span className="text-accent font-semibold">MERN stack</span> — MongoDB, Express.js, React, and Node.js. My journey has been self-learning driven, building real-world projects that solve actual problems.
                </p>
                <p>
                  Over the past year, I've focused on developing{' '}
                  <span className="text-violet-400 font-semibold">production-ready applications</span> with features like AI-powered job matching, secure authentication systems, real-time notifications, file handling, and role-based access control.
                </p>
                <p>
                  I approach every project with a <span className="text-light font-medium">backend-first mindset</span> — designing scalable API architectures, secure auth flows, and efficient database schemas before wiring up the frontend. I care about code quality, performance, and maintainability.
                </p>
                <p>
                  Currently interning at <span className="text-accent font-semibold">Bridgeon Solutions, Kerala</span>, working in a structured daily scrum workflow with weekly expert reviews. I'm continuously improving my technical depth and communication skills through real project work and mentor feedback.
                </p>
              </div>

              {/* Workflow tags */}
              <div className="flex flex-wrap gap-2 pt-2">
                {[
                  'Daily Scrum Workflow',
                  'Weekly Expert Reviews',
                  'Git-Based Collaboration',
                  'Self-Learning Driven',
                  'Performance Focused',
                ].map((tag) => (
                  <span key={tag} className="tech-tag text-xs">{tag}</span>
                ))}
              </div>

              {/* CTA */}
              <div className="flex flex-wrap gap-3 pt-4">
                <Button variant="primary" icon={Download} iconPosition="left" href={PERSONAL_INFO.resume} external>
                  Download Resume
                </Button>
                <Button variant="secondary" onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}>
                  Get In Touch
                </Button>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Highlights grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {highlights.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                whileHover={{ y: -4 }}
                className="relative p-5 rounded-2xl glass border border-dark-border group card-glow"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 transition-all group-hover:scale-110"
                  style={{ background: `${item.color}15`, border: `1px solid ${item.color}30` }}
                >
                  <Icon size={18} style={{ color: item.color }} />
                </div>
                <p className="text-sm font-bold text-light mb-1">{item.label}</p>
                <p className="text-xs text-light-dimmed leading-relaxed">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
