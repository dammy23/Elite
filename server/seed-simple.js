// Simple seed script for SQLite compatibility
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const fs = require('fs');
const path = require('path');
const prisma = require('./utils/prisma');
const bcrypt = require('bcryptjs');

async function main() {
  console.log('🌱 Starting database seed...');
  
  // Read profile.txt
  const profilePath = path.join(__dirname, '../profile.txt');
  const profileContent = fs.readFileSync(profilePath, 'utf-8');
  
  // Create default admin user
  try {
    const hashedPassword = await bcrypt.hash('admin123', 10);
    await prisma.user.create({
      data: {
        email: 'admin@elite247.com',
        password: hashedPassword,
        name: 'Admin User'
      }
    });
    console.log('✅ Created admin user: admin@elite247.com / admin123');
  } catch (e) {
    console.log('ℹ️  Admin user already exists');
  }
  
  // Create pages individually
  const pages = [
    {
      slug: 'home',
      title: 'Home',
      content: `Welcome to Elite 247 IT Consultancy Team - Your trusted technology partner for digital transformation and professional development.`,
      published: true
    },
    {
      slug: 'about',
      title: 'About Us',
      content: `Elite 247 IT Consultancy Team is a technology consulting and training organization focused on helping businesses leverage modern digital infrastructure, secure systems, and intelligent data solutions.`,
      published: true
    },
    {
      slug: 'mission',
      title: 'Our Mission & Vision',
      content: `Vision: To become a trusted global technology partner enabling organizations and professionals to thrive in a digital and data driven economy.\n\nMission: To empower businesses with actionable insight and scalable IT governance frameworks for operational excellence.`,
      published: true
    }
  ];
  
  for (const page of pages) {
    try {
      await prisma.page.create({ data: page });
    } catch (e) {
      // Skip if already exists
    }
  }
  console.log('✅ Created initial pages');
  
  // Create services
  const services = [
    {
      title: 'AI, IoT & Data Analytics',
      slug: 'ai-iot-data-analytics',
      description: 'Transform raw data into actionable intelligence through modern analytics and AI-driven solutions.',
      problems: 'Organizations struggle with data silos and lack of insights.',
      technologies: 'Machine Learning, TensorFlow, Azure AI, AWS SageMaker',
      benefits: 'Data-driven decision making, predictive analytics, operational efficiency',
      cta: 'Schedule a consultation',
      published: true
    },
    {
      title: 'Cybersecurity Solutions',
      slug: 'cybersecurity-solutions',
      description: 'Comprehensive security frameworks designed to protect digital assets and ensure regulatory compliance.',
      problems: 'Rising cyber threats and regulatory compliance requirements.',
      technologies: 'SIEM, Firewalls, Vulnerability scanners, Security frameworks',
      benefits: 'Protected assets, regulatory compliance, reduced risk',
      cta: 'Get a free security assessment',
      published: true
    },
    {
      title: 'Software Development',
      slug: 'software-development',
      description: 'Design and build scalable applications tailored to your business requirements.',
      problems: 'Legacy systems and inefficient processes.',
      technologies: 'React, Node.js, Python, .NET, Mobile development',
      benefits: 'Custom solutions, improved efficiency, scalable architecture',
      cta: 'Discuss your project',
      published: true
    },
    {
      title: 'Cloud Infrastructure',
      slug: 'cloud-infrastructure',
      description: 'Migrate, deploy, and manage secure cloud environments for improved scalability.',
      problems: 'On-premise limitations and scalability challenges.',
      technologies: 'AWS, Azure, Google Cloud, Kubernetes, Docker',
      benefits: 'Scalability, cost optimization, reliability',
      cta: 'Start your cloud journey',
      published: true
    }
  ];
  
  for (const service of services) {
    try {
      await prisma.service.create({ data: service });
    } catch (e) {
      // Skip if already exists
    }
  }
  console.log('✅ Created services');
  
  // Create bootcamps
  const bootcamps = [
    {
      title: 'Software Engineering Bootcamp',
      slug: 'software-engineering-bootcamp',
      description: 'Comprehensive full-stack development training covering modern web technologies.',
      curriculum: 'Frontend, Backend, Databases, Version control, Deployment',
      duration: '12 weeks',
      instructor: 'Senior Software Engineers',
      pricing: 'Contact for pricing',
      published: true
    },
    {
      title: 'Data Science Bootcamp',
      slug: 'data-science-bootcamp',
      description: 'Master data analysis, machine learning, and AI with hands-on projects.',
      curriculum: 'Python, Data analysis, Machine Learning, Deep Learning',
      duration: '10 weeks',
      instructor: 'Data Science Experts',
      pricing: 'Contact for pricing',
      published: true
    },
    {
      title: 'Cybersecurity Bootcamp',
      slug: 'cybersecurity-bootcamp',
      description: 'Learn security fundamentals and defense strategies.',
      curriculum: 'Security fundamentals, Network security, Ethical hacking',
      duration: '8 weeks',
      instructor: 'Certified Security Professionals',
      pricing: 'Contact for pricing',
      published: true
    }
  ];
  
  for (const bootcamp of bootcamps) {
    try {
      await prisma.bootcamp.create({ data: bootcamp });
    } catch (e) {
      // Skip if already exists
    }
  }
  console.log('✅ Created bootcamps');
  
  // Create blog categories
  const categories = ['Technology', 'AI & ML', 'Cloud', 'Security', 'Careers'];
  for (const catName of categories) {
    try {
      await prisma.blogCategory.create({ data: { name: catName } });
    } catch (e) {
      // Skip if already exists
    }
  }
  console.log('✅ Created blog categories');
  
  console.log('\n🎉 Database seeded successfully!');
  console.log('📝 Admin credentials: admin@elite247.com / admin123');
}

main()
  .catch(e => {
    console.error('❌ Seed error:', e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
