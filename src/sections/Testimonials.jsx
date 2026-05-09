import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/pagination';
import SectionTitle from '@components/ui/SectionTitle';
import { testimonials } from '@data/testimonials';

/**
 * Testimonials section — Swiper carousel with glassmorphism cards.
 */
const Testimonials = () => {
  return (
    <section id="testimonials" className="section-padding bg-dark-card/30 relative overflow-hidden">
      <div className="absolute right-1/4 top-1/2 -translate-y-1/2 w-96 h-96 bg-accent/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="section-container relative z-10">
        <SectionTitle
          preLabel="Testimonials"
          title="What Clients"
          highlight="Say"
          subtitle="Real feedback from people I've had the pleasure of working with."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            pagination={{ clickable: true }}
            autoplay={{ delay: 4500, disableOnInteraction: false, pauseOnMouseEnter: true }}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 2 },
            }}
            className="pb-12"
          >
            {testimonials.map((t) => (
              <SwiperSlide key={t.id}>
                <div className="relative p-6 rounded-2xl glass border border-dark-border h-full">
                  {/* Quote icon */}
                  <div className="absolute top-5 right-5 opacity-10">
                    <Quote size={48} className="text-accent" />
                  </div>

                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} size={15} className="text-amber-400 fill-amber-400" />
                    ))}
                  </div>

                  {/* Text */}
                  <blockquote className="text-sm text-light-dimmed leading-relaxed mb-6 relative z-10">
                    "{t.text}"
                  </blockquote>

                  {/* Project tag */}
                  <p className="text-xs text-accent mb-4 font-medium">📌 {t.project}</p>

                  {/* Author */}
                  <div className="flex items-center gap-3 pt-4 border-t border-dark-border/50">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="w-10 h-10 rounded-full border border-dark-border bg-dark-card"
                      loading="lazy"
                    />
                    <div>
                      <p className="text-sm font-bold text-light">{t.name}</p>
                      <p className="text-xs text-light-dimmed">{t.role}</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
