import dotenv from 'dotenv';
dotenv.config();

import mongoose from 'mongoose';
import Admin from '../models/Admin.js';
import Profile from '../models/Profile.js';
import Project from '../models/Project.js';
import Skill from '../models/Skill.js';
import Settings from '../models/Settings.js';

const profile = {
  photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80',
  name: 'Rahul A B',
  title: 'Full Stack Developer',
  degree: 'Bachelor of Engineering',
  college: 'Your College Name',
  department: 'Electrical Engineering',
  cgpa: '8.7',
  shortIntro: 'I build dependable web products, intelligent dashboards, and engineering-first digital experiences.',
  about:
    'A curious engineering student and full-stack developer focused on clean product design, practical automation, and systems that turn data into decisions.',
  careerObjective:
    'To contribute to high-impact software teams by combining full-stack engineering, UI craft, and analytical problem solving.',
  education: [
    { institution: 'Your College Name', degree: 'B.E. Electrical Engineering', period: '2022 - 2026', score: 'CGPA 8.7' }
  ],
  experience: [
    {
      role: 'Full Stack Project Lead',
      organization: 'Academic and Hackathon Projects',
      period: '2024 - Present',
      description: 'Designed and shipped MERN applications with dashboards, authentication, data visualization, and polished responsive interfaces.'
    }
  ],
  achievements: ['Hackathon finalist', 'Built production-style MERN apps', 'Created data-driven dashboards'],
  languages: ['English', 'Hindi', 'Kannada'],
  interests: ['Web Engineering', 'AI/ML', 'Road Safety', 'Power Systems'],
  github: 'https://github.com/yourusername',
  linkedin: 'https://linkedin.com/in/yourusername',
  email: 'rahul@example.com',
  phone: '+91 98765 43210',
  address: 'India',
  portfolioUrl: 'https://your-portfolio.vercel.app'
};

const projects = [
  {
    title: 'Road Safety Intelligence Dashboard',
    description: 'A MERN dashboard for visualizing incident patterns, emergency response signals, and public safety trends.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Tailwind CSS'],
    category: 'Safety Tech',
    featured: true,
    date: new Date('2026-04-12'),
    githubUrl: 'https://github.com/yourusername/road-safety',
    liveUrl: 'https://example.com',
    image: 'https://images.unsplash.com/photo-1494522855154-9297ac14b55f?auto=format&fit=crop&w=1200&q=80'
  },
  {
    title: 'Dynamic Portfolio CMS',
    description: 'A database-backed portfolio and resume generator with admin-controlled content and JWT security.',
    technologies: ['React', 'Express', 'Mongoose', 'JWT'],
    category: 'Web App',
    featured: true,
    date: new Date('2026-05-20'),
    githubUrl: 'https://github.com/yourusername/dynamic-portfolio',
    liveUrl: 'https://example.com',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80'
  }
];

const skills = [
  ['JavaScript', 'Programming Languages', 90, 'Braces'],
  ['React', 'Frontend', 88, 'Atom'],
  ['Node.js', 'Backend', 84, 'Server'],
  ['MongoDB', 'Database', 82, 'Database'],
  ['Git', 'Tools', 86, 'GitBranch'],
  ['Machine Learning', 'AI/ML', 72, 'Brain'],
  ['Power Systems', 'Electrical Engineering', 78, 'Zap'],
  ['Leadership', 'Soft Skills', 85, 'Users']
].map(([name, category, percentage, icon]) => ({ name, category, percentage, icon }));

const run = async () => {
  if (!process.env.MONGO_URI) throw new Error('MONGO_URI is required to seed data');
  await mongoose.connect(process.env.MONGO_URI);

  await Promise.all([Profile.deleteMany(), Project.deleteMany(), Skill.deleteMany(), Settings.deleteMany()]);
  await Profile.create(profile);
  await Project.insertMany(projects);
  await Skill.insertMany(skills);
  await Settings.create({
    siteTitle: 'Rahul A B Portfolio',
    seoDescription: 'Dynamic full-stack portfolio and resume powered by MongoDB.'
  });

  const email = process.env.ADMIN_EMAIL || 'admin@example.com';
  const password = process.env.ADMIN_PASSWORD || 'ChangeMe123!';
  await Admin.deleteMany({});
  await Admin.create({ name: 'Portfolio Admin', email, password });

  console.log(`Seed complete. Admin login: ${email}`);
  await mongoose.disconnect();
};

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
