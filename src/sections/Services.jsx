import { motion } from 'framer-motion';
import { Layers, Zap, Smartphone, LayoutDashboard, Shield, Rocket, CheckCircle } from 'lucide-react';
import SectionTitle from '@components/ui/SectionTitle';
import { SERVICES } from '@utils/constants';

const iconMap = { Layers, Zap, Smartphone, LayoutDashboard, Shield, Rocket };

/**
 * Services section — 6 service cards with icons, features list, and hover glow.
 */
const Services = () => {
  return (
    <section id="services" className="section-padding relative overflow-hidden">
      <div className="absolute left-0 top-1/2 w-96 h-96 bg-violet-600/5 rounded-full filter blur-3xl pointer-events-none -translate-y-1/2" />
      <div className="absolute right-0 top-1/4 w-80 h-80 bg-accent/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="section-container relative z-10">
        <SectionTitle
          preLabel="What I Do"
          title="Services I"
          highlight="Offer"
          subtitle="End-to-end development services for startups, businesses, and entrepreneurs."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, i) => {
            const Icon = iconMap[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className="group relative p-6 rounded-2xl glass border border-dark-border hover:border-accent/30 transition-all duration-500 overflow-hidden"
              >
                {/* Background glow on hover */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `radial-gradient(circle at 30% 30%, ${service.color}10, transparent 70%)` }}
                />

                {/* Top accent line */}
                <div
                  className="absolute top-0 left-0 w-0 group-hover:w-full h-0.5 transition-all duration-500 ease-out"
                  style={{ background: `linear-gradient(90deg, ${service.color}, transparent)` }}
                />

                <div className="relative z-10">
                  {/* Icon */}
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                    style={{ background: `${service.color}15`, border: `1px solid ${service.color}30` }}
                  >
                    {Icon && <Icon size={22} style={{ color: service.color }} />}
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-bold text-light mb-2 group-hover:text-accent transition-colors">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-light-dimmed leading-relaxed mb-5">
                    {service.description}
                  </p>

                  {/* Features list */}
                  <ul className="space-y-2">
                    {service.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2 text-xs text-light-dimmed">
                        <CheckCircle size={13} style={{ color: service.color }} className="shrink-0" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
