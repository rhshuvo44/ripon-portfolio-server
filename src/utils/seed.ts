import User from '../models/User';
import Profile from '../models/Profile';
import Skill from '../models/Skill';
import Service from '../models/Service';
import Project from '../models/Project';
import Experience from '../models/Experience';
import Education from '../models/Education';
import { logger } from './logger';
import bcrypt from 'bcryptjs';

export const seedAdmin = async () => {
  try {
    const adminExists = await User.findOne({ email: process.env.ADMIN_EMAIL });
    if (!adminExists) {
      await User.create({
        name: 'Admin',
        email: process.env.ADMIN_EMAIL,
        password: process.env.ADMIN_PASSWORD,
        role: 'admin',
      });
      logger.info('Admin user created successfully');
    }
  } catch (error) {
    logger.error('Error seeding admin:', error);
  }
};

export const seedAllData = async () => {
  try {
    // Seed Profile
    const profileExists = await Profile.findOne();
    if (!profileExists) {
      await Profile.create({
        name: 'Furqan Ahmad',
        designation: 'Fullstack & Backend Engineer',
        bio: 'I build robust, scalable systems at the intersection of clean architecture and real-world performance requirements.',
        email: 'contact@furqan.dev',
        phone: '+92 300 1234567',
        address: 'Remote, Worldwide',
        socialLinks: {
          github: 'https://github.com/furqanahmad',
          linkedin: 'https://linkedin.com/in/furqanahmad',
          twitter: 'https://twitter.com/furqanahmad',
        },
        about: {
          description:
            "I'm Furqan Ahmad, a Fullstack & Backend Developer with a focus on building robust, scalable systems. My work lives at the intersection of clean architecture and real-world performance requirements.",
          experience: '5+ years of professional experience',
          education: 'B.S. in Computer Science',
          personalInfo: {
            location: 'Remote, Worldwide',
            email: 'contact@furqan.dev',
            phone: '+92 300 1234567',
          },
        },
      });
      logger.info('Profile seeded successfully');
    }

    // Seed Skills
    const skillCount = await Skill.countDocuments();
    if (skillCount === 0) {
      const skills = [
        { name: 'TypeScript', icon: 'SiTypescript', category: 'frontend', percentage: 95, isFeatured: true },
        { name: 'React', icon: 'SiReact', category: 'frontend', percentage: 92, isFeatured: true },
        { name: 'Next.js', icon: 'SiNextdotjs', category: 'frontend', percentage: 90, isFeatured: true },
        { name: 'Node.js', icon: 'SiNodedotjs', category: 'backend', percentage: 88, isFeatured: true },
        { name: 'Express', icon: 'SiExpress', category: 'backend', percentage: 85, isFeatured: false },
        { name: 'MongoDB', icon: 'SiMongodb', category: 'database', percentage: 80, isFeatured: true },
        { name: 'PostgreSQL', icon: 'SiPostgresql', category: 'database', percentage: 78, isFeatured: false },
        { name: 'Docker', icon: 'SiDocker', category: 'devops', percentage: 75, isFeatured: false },
        { name: 'Redis', icon: 'SiRedis', category: 'devops', percentage: 70, isFeatured: false },
        { name: 'Prisma', icon: 'SiPrisma', category: 'database', percentage: 82, isFeatured: false },
        { name: 'Tailwind CSS', icon: 'SiTailwindcss', category: 'frontend', percentage: 94, isFeatured: true },
        { name: 'GraphQL', icon: 'SiGraphql', category: 'backend', percentage: 68, isFeatured: false },
      ];
      await Skill.insertMany(skills);
      logger.info('Skills seeded successfully');
    }

    // Seed Experience
    const expCount = await Experience.countDocuments();
    if (expCount === 0) {
      await Experience.create({
        company: 'SpandSPS',
        position: 'Backend Developer',
        location: 'Wolverhampton, UK',
        duration: 'August 2024 — May 2025',
        startDate: new Date('2024-08-01'),
        endDate: new Date('2025-05-31'),
        isCurrent: false,
        type: 'full-time',
        description: [
          'Developed scalable and RESTful backend APIs using Node.js, Express.js, and PostgreSQL, ensuring high performance and reliability.',
          'Integrated Prisma ORM for efficient data modeling, schema management, and complex database queries.',
          'Collaborated closely with the frontend team to deliver end-to-end features and resolve integration issues efficiently.',
          'Worked in an agile environment, contributing to the development of multiple client projects.',
        ],
        technologies: ['Node.js', 'Express', 'Prisma', 'TypeScript', 'Redis', 'PostgreSQL'],
      });
      logger.info('Experience seeded successfully');
    }

    // Seed Projects
    const projectCount = await Project.countDocuments();
    if (projectCount === 0) {
      const projects = [
        {
          title: 'TaskFlow',
          slug: 'taskflow',
          description:
            'A bounty and quest management platform handling authentication, submissions, and wallet transactions.',
          longDescription:
            'TaskFlow is a full-stack quest and bounty management platform. It handles authentication, bounty browsing and posting, submission review, and wallet transactions.',
          thumbnail: '/project-taskflow.svg',
          galleryImages: ['/project-taskflow-1.jpg', '/project-taskflow-2.jpg'],
          technologies: ['Next.js', 'NestJS', 'MongoDB', 'Stripe', 'Shadcn'],
          category: 'Full Stack',
          githubUrl: 'https://github.com/example/taskflow',
          liveUrl: 'https://taskflow.example.com',
          isFeatured: true,
          status: 'completed',
          year: '2026',
        },
        {
          title: 'Assessly',
          slug: 'assessly',
          description:
            'A React-based assessment platform where learners progress through graded levels and earn certificates.',
          longDescription:
            'Assessly is a modern assessment platform where students participate in graded levels (A1–C2) and earn certificates on completion.',
          thumbnail: '/project-assessly.svg',
          galleryImages: ['/project-assessly-1.jpg'],
          technologies: ['React', 'Redux', 'TypeScript', 'Tailwind', 'Node.js'],
          category: 'React',
          githubUrl: 'https://github.com/example/assessly',
          liveUrl: 'https://assessly.example.com',
          isFeatured: true,
          status: 'active',
          year: '2026',
        },
        {
          title: 'StoreHub',
          slug: 'storehub',
          description:
            'A modern e-commerce control panel for product, inventory, and order management with role-based access.',
          longDescription:
            'StoreHub is an e-commerce admin frontend built with Next.js and shadcn/ui for product catalog management.',
          thumbnail: '/project-storehub.svg',
          galleryImages: [],
          technologies: ['Next.js', 'Shadcn', 'NestJS', 'MongoDB', 'Tailwind'],
          category: 'Next.js',
          githubUrl: 'https://github.com/example/storehub',
          liveUrl: 'https://storehub.example.com',
          isFeatured: false,
          status: 'completed',
          year: '2026',
        },
      ];
      await Project.insertMany(projects);
      logger.info('Projects seeded successfully');
    }

    // Seed Education
    const eduCount = await Education.countDocuments();
    if (eduCount === 0) {
      await Education.create([
        {
          degree: 'B.Tech in Computer Science & Engineering',
          institution: 'Indian Institute of Information Technology',
          location: 'Dhaka, Bangladesh',
          year: '2019 — 2023',
          description:
            'Focused on data structures, distributed systems, and database design. Graduated with honors.',
        },
        {
          degree: 'Higher Secondary Education (Science)',
          institution: 'Chandpur Polytechnic Institute',
          location: 'Chandpur, Bangladesh',
          year: '2017 — 2019',
          description: 'Specialized in Physics, Chemistry, and Mathematics.',
        },
      ]);
      logger.info('Education seeded successfully');
    }

    logger.info('All seed data completed successfully');
  } catch (error) {
    logger.error('Error seeding data:', error);
  }
};

// Run this function directly for seeding
if (require.main === module) {
  seedAllData().then(() => process.exit());
}