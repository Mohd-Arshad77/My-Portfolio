import { motion } from 'framer-motion';
import { ArrowDown, Download, MapPin } from 'lucide-react';
import { useEffect, useRef } from 'react';
import Button from '@components/ui/Button';
import SocialLinks from '@components/ui/SocialLinks';
import MagneticButton from '@components/animations/MagneticButton';
import { PERSONAL_INFO } from '@utils/constants';
import { scrollToSection } from '@utils/helpers';

/**
 * Hero section — Mohammed Arshad's real hero with profile photo.
 */
const Hero = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 50 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.2 + 0.3,
      dx: (Math.random() - 0.5) * 0.3,
      dy: (Math.random() - 0.5) * 0.3,
      opacity: Math.random() * 0.4 + 0.1,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(59,130,246,${p.opacity})`;
        ctx.fill();
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
      });

      particles.forEach((a, i) => {
        particles.slice(i + 1).forEach((b) => {
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(59,130,246,${0.08 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-dark"
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true" />

      {/* Gradient blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/8 rounded-full filter blur-3xl animate-blob" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-violet-600/8 rounded-full filter blur-3xl animate-blob animation-delay-200" />
      <div className="absolute inset-0 bg-grid opacity-100" aria-hidden="true" />

      <div className="section-container relative z-10 flex flex-col lg:flex-row items-center justify-between gap-14 pt-28 pb-20">

        {/* Left — Text content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex-1 max-w-2xl"
        >

          <motion.p variants={itemVariants} className="text-base text-light-dimmed font-medium mb-2 tracking-wide">
            Hello, I'm
          </motion.p>

          {/* Name */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl sm:text-6xl lg:text-7xl font-black text-light leading-none tracking-tight mb-3"
          >
            {PERSONAL_INFO.name}
          </motion.h1>

          {/* Title */}
          <motion.div variants={itemVariants} className="mb-5">
            <span className="text-xl sm:text-2xl lg:text-3xl font-bold gradient-text">
              {PERSONAL_INFO.title}
            </span>
          </motion.div>

          {/* Tagline */}
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg text-light-dimmed max-w-xl leading-relaxed mb-8"
          >
            {PERSONAL_INFO.tagline}.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-10"
          >
            <MagneticButton>
              <Button
                variant="primary"
                size="lg"
                onClick={() => scrollToSection('#projects')}
              >
                View My Projects
              </Button>
            </MagneticButton>

            <MagneticButton>
              <Button
                variant="secondary"
                size="lg"
                icon={Download}
                href={PERSONAL_INFO.resume}
                external
              >
                Download CV
              </Button>
            </MagneticButton>
          </motion.div>

          {/* Social links */}
          <motion.div variants={itemVariants}>
            <SocialLinks size="md" />
          </motion.div>
        </motion.div>

        {/* Right — Profile photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="flex-shrink-0 flex justify-center"
        >
          <div className="relative">
            {/* Glow blob behind photo */}
            <div className="absolute -inset-4 bg-gradient-to-br from-blue-500/20 to-violet-500/20 rounded-3xl blur-2xl" />

            {/* Decorative corner accents */}
            <div className="absolute -top-2 -left-2 w-8 h-8 border-t-2 border-l-2 border-accent/60 rounded-tl-2xl" />
            <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-2 border-r-2 border-violet-500/60 rounded-br-2xl" />

            {/* Floating dots */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-3 -right-3 w-3 h-3 rounded-full bg-accent/60"
            />
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute -bottom-3 -left-3 w-2 h-2 rounded-full bg-violet-500/60"
            />

            {/* Photo container — tall portrait card */}
            <div className="relative w-56 sm:w-64 lg:w-72 rounded-3xl overflow-hidden border border-accent/30 shadow-glow-lg"
              style={{ height: 'clamp(260px, 36vw, 340px)' }}
            >
              <img
                src={PERSONAL_INFO.heroPhoto}
                alt={PERSONAL_INFO.name}
                className="w-full h-full object-cover object-center"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.parentElement.classList.add('bg-gradient-to-br', 'from-blue-600', 'to-violet-600', 'flex', 'items-center', 'justify-center');
                  const initials = document.createElement('span');
                  initials.textContent = 'MA';
                  initials.className = 'text-5xl font-black text-white';
                  e.target.parentElement.appendChild(initials);
                }}
              />
              {/* Bottom gradient overlay */}
              <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-dark/40 to-transparent" />
            </div>
          </div>
        </motion.div>

      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-light-dimmed tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={16} className="text-accent" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
