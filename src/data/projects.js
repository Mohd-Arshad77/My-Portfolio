/**
 * Real projects data — Mohammed Arshad
 */

export const projects = [
  {
    id: 1,
    slug: 'job-flow-ai-portal',
    title: 'Job Flow — AI-Based Job Portal',
    category: 'Full Stack',
    description:
      'An AI-powered job portal with resume parsing, intelligent job matching, real-time notifications, and full role-based access for candidates, recruiters, and admins.',
    longDescription:
      'Job Flow is a production-ready AI-powered job portal built on the MERN stack. It features Google Gemini-powered resume parsing and job matching, JWT + Google OAuth 2.0 authentication, role-based access control (Admin / Recruiter / Candidate), real-time notifications via Socket.IO, OTP email verification with Nodemailer, Multer file uploads, and a comprehensive admin dashboard.',
    image: null,
    color: '#3B82F6',
    features: [
      'AI-powered resume parsing & job matching (Gemini)',
      'JWT authentication + Google OAuth 2.0',
      'Role-based access control (Admin / Recruiter / Candidate)',
      'Real-time notifications via Socket.IO',
      'OTP email verification with Nodemailer',
      'Multer file upload system',
      'Admin dashboard with analytics',
      'Protected routes & secure backend APIs',
    ],
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.IO', 'JWT', 'Google OAuth', 'Gemini AI', 'Multer', 'Nodemailer', 'Tailwind CSS'],
    github: 'https://github.com/Mohd-Arshad77/AI-Based-Job-Portal-System',
    live: 'https://ai-based-job-portal-system.vercel.app/',
    featured: true,
  },
  {
    id: 2,
    slug: 'playtopia-ecommerce',
    title: 'Playtopia — Full Stack E-Commerce',
    category: 'Full Stack',
    description:
      'A complete e-commerce platform for gaming products with JWT auth, Stripe payments, cart & wishlist, Cloudinary media, and a full admin dashboard.',
    longDescription:
      'Playtopia is a full-stack e-commerce platform with secure JWT authentication, Stripe payment gateway integration, shopping cart and wishlist management, Cloudinary image hosting, order management, product CRUD, and a responsive React UI powered by a Node.js/Express/MongoDB backend.',
    image: null,
    color: '#8B5CF6',
    features: [
      'JWT-based authentication',
      'Stripe payment gateway integration',
      'Cart & wishlist management',
      'Admin dashboard (products & orders)',
      'Cloudinary image management',
      'Order tracking & management',
      'Product management system',
      'Fully responsive UI',
    ],
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Stripe', 'Cloudinary', 'Tailwind CSS'],
    githubFrontend: 'https://github.com/Mohd-Arshad77/Playtopia-frontend',
    githubBackend: 'https://github.com/Mohd-Arshad77/Playtopia-backend',
    github: 'https://github.com/Mohd-Arshad77/Playtopia-frontend',
    live: 'https://playtopia-one.vercel.app/login',
    featured: true,
  },
  {
    id: 3,
    slug: 'emr-appointment-system',
    title: 'EMR Appointment System',
    category: 'Full Stack',
    description:
      'A medical appointment management system with doctor/patient workflows, booking management, authentication, and a responsive dashboard.',
    longDescription:
      'The EMR Appointment System is a full-stack healthcare platform that streamlines appointment booking between patients and doctors. It includes separate role-based dashboards for doctors and patients, appointment scheduling and management, secure authentication, and a clean responsive UI.',
    image: null,
    color: '#10B981',
    features: [
      'Role-based doctor & patient dashboards',
      'Appointment booking & management',
      'Secure authentication system',
      'Doctor availability management',
      'Patient appointment history',
      'Responsive mobile-first design',
    ],
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Tailwind CSS'],
    github: 'https://github.com/Mohd-Arshad77/EMR-Appointment-System',
    live: 'https://emr-appointment-system-delta.vercel.app/',
    featured: false,
  },
  {
    id: 4,
    slug: 'mern-portfolio',
    title: 'Developer Portfolio',
    category: 'Frontend',
    description:
      'A modern MERN Stack developer portfolio with React + Vite, Tailwind CSS, Framer Motion animations, and a premium dark UI design.',
    longDescription:
      'A production-quality personal portfolio website built with React + Vite, Tailwind CSS, and Framer Motion. Features a custom animated cursor, scroll progress bar, smooth section reveal animations, dark/light theme toggle, glassmorphism cards, a Swiper testimonial carousel, EmailJS contact form, and React Router v6 routing.',
    image: null,
    color: '#F59E0B',
    features: [
      'React + Vite with path aliases',
      'Framer Motion animations & transitions',
      'Custom animated cursor',
      'Glassmorphism card design',
      'Dark/light theme toggle',
      'EmailJS contact form with validation',
      'Fully responsive mobile design',
    ],
    tech: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'React Router', 'EmailJS'],
    github: 'https://github.com/Mohd-Arshad77/My-Portfolio',
    live: null,
    featured: false,
  },
];

export const projectCategories = ['All', 'Full Stack', 'Frontend'];
