/** App-wide constants — Mohammed Arshad Portfolio */

export const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const SOCIAL_LINKS = {
  github: 'https://github.com/Mohd-Arshad77',
  linkedin: 'https://www.linkedin.com/in/mohammed-arshad-6a7537365/',
  email: 'mailto:Arshadimb786@gmail.com',
};

export const SERVICES = [
  {
    id: 1,
    icon: 'Layers',
    title: 'Full Stack Development',
    description: 'End-to-end MERN stack applications — from MongoDB schemas and Express APIs to React interfaces.',
    color: '#3B82F6',
    features: ['React frontend', 'Node.js + Express backend', 'MongoDB database', 'REST API design'],
  },
  {
    id: 2,
    icon: 'Zap',
    title: 'REST API Development',
    description: 'Secure, scalable REST APIs with JWT authentication, RBAC, and proper validation.',
    color: '#8B5CF6',
    features: ['JWT & RBAC auth', 'Input validation', 'Error handling', 'API documentation'],
  },
  {
    id: 3,
    icon: 'Smartphone',
    title: 'Responsive UI Design',
    description: 'Mobile-first, accessible interfaces built with React and Tailwind CSS.',
    color: '#10B981',
    features: ['Mobile-first', 'Tailwind CSS', 'Framer Motion', 'Dark themes'],
  },
  {
    id: 4,
    icon: 'LayoutDashboard',
    title: 'Admin Dashboard Dev',
    description: 'Role-based admin panels with analytics, user management, and real-time data.',
    color: '#F59E0B',
    features: ['Role-based access', 'Analytics views', 'User management', 'Real-time updates'],
  },
  {
    id: 5,
    icon: 'Shield',
    title: 'Auth & Security',
    description: 'Secure authentication with JWT, Google OAuth, OTP email verification, and RBAC.',
    color: '#EF4444',
    features: ['JWT auth', 'Google OAuth', 'OTP verification', 'RBAC systems'],
  },
  {
    id: 6,
    icon: 'Rocket',
    title: 'Deployment',
    description: 'Production deployment on Vercel and Render with Cloudinary for media.',
    color: '#06B6D4',
    features: ['Vercel frontend', 'Render backend', 'Cloudinary CDN', 'Environment management'],
  },
];

export const PERSONAL_INFO = {
  name: 'Mohammed Arshad',
  title: 'MERN Stack Developer',
  tagline: 'Building scalable full-stack web applications with modern MERN technologies',
  bio: 'Full Stack Engineer specializing in the MERN stack with strong expertise in scalable web applications, authentication systems, REST APIs, and real-time architectures.',
  email: 'Arshadimb786@gmail.com',
  phone: '7356748182',
  location: 'Malappuram, Kerala, India',
  available: true,
  resume: '/resume.pdf',
  photo: '/assets/profile.jpg',      // About section photo
  heroPhoto: '/assets/hero-photo.jpg', // Hero section photo
};
