import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, GitBranch, Link2, Send, CheckCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';
import toast, { Toaster } from 'react-hot-toast';
import SectionTitle from '@components/ui/SectionTitle';
import Button from '@components/ui/Button';
import FadeIn from '@components/animations/FadeIn';
import { PERSONAL_INFO, SOCIAL_LINKS } from '@utils/constants';
import { isValidEmail } from '@utils/helpers';

const contactInfo = [
  { icon: Mail, label: 'Email', value: PERSONAL_INFO.email, href: `mailto:${PERSONAL_INFO.email}` },
  { icon: Phone, label: 'Phone', value: `+91 ${PERSONAL_INFO.phone}`, href: null },
  { icon: MapPin, label: 'Location', value: PERSONAL_INFO.location, href: null },
  { icon: GitBranch, label: 'GitHub', value: 'Mohd-Arshad77', href: SOCIAL_LINKS.github },
  { icon: Link2, label: 'LinkedIn', value: 'mohammed-arshad', href: SOCIAL_LINKS.linkedin },
];

/**
 * Contact section — form + contact info. No fake CTAs.
 */
const Contact = () => {
  const formRef = useRef();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!isValidEmail(form.email)) e.email = 'Invalid email address';
    if (!form.subject.trim()) e.subject = 'Subject is required';
    if (!form.message.trim()) e.message = 'Message is required';
    else if (form.message.trim().length < 20) e.message = 'Message must be at least 20 characters';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validation = validate();
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      toast.error('Please fix the errors before submitting.', { className: 'toast-custom' });
      return;
    }

    setLoading(true);
    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID || 'demo_service',
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'demo_template',
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'demo_key'
      );
      setSent(true);
      setForm({ name: '', email: '', subject: '', message: '' });
      toast.success("Message sent! I'll get back to you soon.", { className: 'toast-custom' });
    } catch {
      toast.error('Failed to send. Please email me directly.', { className: 'toast-custom' });
    } finally {
      setLoading(false);
    }
  };

  const inputClass = (field) =>
    `w-full px-4 py-3 rounded-xl bg-dark border text-light text-sm placeholder-light-dimmed focus:outline-none focus:ring-2 focus:ring-accent/40 transition-all ${
      errors[field]
        ? 'border-red-500/50 focus:ring-red-500/30'
        : 'border-dark-border focus:border-accent/50'
    }`;

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      <Toaster position="top-right" />
      <div className="absolute left-0 bottom-0 w-96 h-96 bg-accent/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="section-container relative z-10">
        <SectionTitle
          preLabel="Get In Touch"
          title="Contact"
          highlight="Me"
          subtitle="Have a project idea or want to connect? Feel free to reach out."
        />

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Left — Contact info */}
          <FadeIn direction="left" delay={0.1} className="lg:col-span-2">
            <div className="space-y-5">
              {/* Info card */}
              <div className="p-6 rounded-2xl glass border border-dark-border">
                <h3 className="text-sm font-bold text-light mb-5">Contact Details</h3>
                <div className="space-y-4">
                  {contactInfo.map(({ icon: Icon, label, value, href }) => (
                    <div key={label} className="flex items-center gap-3 group">
                      <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center shrink-0 group-hover:bg-accent/20 transition-colors">
                        <Icon size={15} className="text-accent" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs text-light-dimmed">{label}</p>
                        {href ? (
                          <a
                            href={href}
                            target={href.startsWith('http') ? '_blank' : '_self'}
                            rel="noopener noreferrer"
                            className="text-sm text-light hover:text-accent transition-colors truncate block"
                          >
                            {value}
                          </a>
                        ) : (
                          <p className="text-sm text-light">{value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Note */}
              <div className="p-4 rounded-2xl border border-dark-border bg-dark-card/40 text-sm text-light-dimmed leading-relaxed">
                I'm currently open to internship opportunities, junior developer roles, and freelance collaborations. If you have something in mind, feel free to reach out.
              </div>
            </div>
          </FadeIn>

          {/* Right — Form */}
          <FadeIn direction="right" delay={0.2} className="lg:col-span-3">
            {sent ? (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="h-full flex flex-col items-center justify-center p-10 rounded-2xl glass border border-green-500/20 text-center"
              >
                <CheckCircle size={52} className="text-green-400 mb-4" />
                <h3 className="text-xl font-bold text-light mb-2">Message Sent!</h3>
                <p className="text-sm text-light-dimmed mb-6">
                  Thanks for reaching out. I'll get back to you as soon as possible.
                </p>
                <Button variant="secondary" size="sm" onClick={() => setSent(false)}>
                  Send Another
                </Button>
              </motion.div>
            ) : (
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                className="p-6 rounded-2xl glass border border-dark-border space-y-5"
                noValidate
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs text-light-dimmed mb-1.5" htmlFor="contact-name">Full Name *</label>
                    <input id="contact-name" name="name" type="text" value={form.name} onChange={handleChange} placeholder="John Doe" className={inputClass('name')} />
                    {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-xs text-light-dimmed mb-1.5" htmlFor="contact-email">Email Address *</label>
                    <input id="contact-email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="john@example.com" className={inputClass('email')} />
                    {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-light-dimmed mb-1.5" htmlFor="contact-subject">Subject *</label>
                  <input id="contact-subject" name="subject" type="text" value={form.subject} onChange={handleChange} placeholder="Project inquiry / Job opportunity" className={inputClass('subject')} />
                  {errors.subject && <p className="text-xs text-red-400 mt-1">{errors.subject}</p>}
                </div>

                <div>
                  <label className="block text-xs text-light-dimmed mb-1.5" htmlFor="contact-message">Message *</label>
                  <textarea
                    id="contact-message" name="message" rows={5}
                    value={form.message} onChange={handleChange}
                    placeholder="Tell me about your project or opportunity..."
                    className={`${inputClass('message')} resize-none`}
                  />
                  {errors.message && <p className="text-xs text-red-400 mt-1">{errors.message}</p>}
                  <p className="text-xs text-light-dimmed mt-1 text-right">{form.message.length} chars</p>
                </div>

                <Button type="submit" variant="primary" size="lg" icon={Send} iconPosition="right" loading={loading} fullWidth>
                  {loading ? 'Sending...' : 'Send Message'}
                </Button>
              </form>
            )}
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default Contact;
