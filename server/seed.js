// Seed script to populate initial content from profile.txt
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
  const hashedPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@elite247.com' },
    update: {},
    create: {
      email: 'admin@elite247.com',
      password: hashedPassword,
      name: 'Admin User'
    }
  });
  console.log('✅ Created admin user: admin@elite247.com / admin123');
  
  // Create pages
  await prisma.page.createMany({
    data: [
      {
        slug: 'home',
        title: 'Home',
        content: `Welcome to Elite 247 IT Consultancy Team\n\n${profileContent}`,
        published: true
      },
      {
        slug: 'about',
        title: 'About Us',
        content: `Elite 247 IT Consultancy Team is a technology consulting and training organization focused on helping businesses leverage modern digital infrastructure, secure systems, and intelligent data solutions. The company combines professional consulting services with industry focused training programs to equip organizations and individuals with the skills required in a rapidly evolving technology landscape.`,
        published: true
      },
      {
        slug: 'mission',
        title: 'Our Mission & Vision',
        content: `Vision: To become a trusted global technology partner enabling organizations and professionals to thrive in a digital and data driven economy.\n\nMission: To empower businesses with actionable insight and scalable IT governance frameworks for operational excellence, delivering innovative IT solutions, strategic consulting, and industry relevant training for individuals and businesses.`,
        published: true
      }
    ],
    skipDuplicates: true
  });
  console.log('✅ Created initial pages');
  
  // Create services
  const services = [
    {
      title: 'AI, IoT & Data Analytics',
      slug: 'ai-iot-data-analytics',
      description: 'Transform raw data into actionable intelligence through modern analytics and AI-driven solutions.',
      problems: 'Organizations struggle with data silos, lack of insights, and difficulty scaling analytics capabilities.',
      technologies: 'Machine Learning, TensorFlow, PyTorch, Azure AI, AWS SageMaker, IoT platforms',
      benefits: 'Data-driven decision making, predictive analytics, improved operational efficiency, competitive advantage',
      cta: 'Schedule a consultation to discuss your data strategy',
      published: true
    },
    {
      title: 'Cybersecurity Solutions',
      slug: 'cybersecurity-solutions',
      description: 'Comprehensive security frameworks designed to protect digital assets and ensure regulatory compliance.',
      problems: 'Rising cyber threats, regulatory compliance requirements, security vulnerabilities',
      technologies: 'SIEM, Firewall systems, Vulnerability scanners, Encryption tools, Security frameworks',
      benefits: 'Protected assets, regulatory compliance, reduced risk, improved security posture',
      cta: 'Get a free security assessment',
      published: true
    },
    {
      title: 'Software Development',
      slug: 'software-development',
      description: 'Design and build scalable applications tailored to your business requirements.',
      problems: 'Legacy systems, inefficient processes, need for custom solutions',
      technologies: 'React, Node.js, Python, .NET, Mobile development, API design',
      benefits: 'Custom solutions, improved efficiency, scalable architecture, modern tech stack',
      cta: 'Discuss your project requirements',
      published: true
    },
    {
      title: 'Cloud Infrastructure',
      slug: 'cloud-infrastructure',
      description: 'Migrate, deploy, and manage secure cloud environments for improved scalability.',
      problems: 'On-premise limitations, scalability challenges, high infrastructure costs',
      technologies: 'AWS, Azure, Google Cloud, Kubernetes, Docker, Terraform',
      benefits: 'Scalability, cost optimization, reliability, disaster recovery',
      cta: 'Start your cloud journey',
      published: true
    },
    {
      title: 'Enterprise IT Solutions',
      slug: 'enterprise-it-solutions',
      description: 'Implement and optimize enterprise technology systems for better business outcomes.',
      problems: 'Disconnected systems, inefficient workflows, technology debt',
      technologies: 'ERP systems, CRM platforms, Enterprise architecture, IT governance frameworks',
      benefits: 'Streamlined operations, better integration, improved governance, modernized infrastructure',
      cta: 'Transform your enterprise systems',
      published: true
    }
  ];
  
  for (const service of services) {
    await prisma.service.upsert({
      where: { slug: service.slug },
      update: service,
      create: service
    });
  }
  console.log('✅ Created services');
  
  // Create bootcamps
  const bootcamps = [
    {
      title: 'Software Engineering Bootcamp',
      slug: 'software-engineering-bootcamp',
      description: 'Comprehensive full-stack development training covering modern web technologies, best practices, and real-world projects.',
      curriculum: 'Frontend (HTML, CSS, JavaScript, React), Backend (Node.js, Express, APIs), Databases (SQL, NoSQL), Version control (Git), Deployment, Testing',
      duration: '12 weeks',
      instructor: 'Senior Software Engineers',
      pricing: 'Contact for pricing',
      published: true
    },
    {
      title: 'Data Science Bootcamp',
      slug: 'data-science-bootcamp',
      description: 'Master data analysis, machine learning, and AI with hands-on projects and real datasets.',
      curriculum: 'Python programming, Data analysis (Pandas, NumPy), Visualization, Machine Learning, Deep Learning, SQL, Statistics',
      duration: '10 weeks',
      instructor: 'Data Science Experts',
      pricing: 'Contact for pricing',
      published: true
    },
    {
      title: 'Cybersecurity Bootcamp',
      slug: 'cybersecurity-bootcamp',
      description: 'Learn security fundamentals, threat detection, and defense strategies to protect digital assets.',
      curriculum: 'Security fundamentals, Network security, Ethical hacking, Vulnerability assessment, Incident response, Compliance',
      duration: '8 weeks',
      instructor: 'Certified Security Professionals',
      pricing: 'Contact for pricing',
      published: true
    },
    {
      title: 'FinTech Development Bootcamp',
      slug: 'fintech-development-bootcamp',
      description: 'Financial technology development including payment systems, blockchain, and digital banking solutions.',
      curriculum: 'Financial systems, Payment APIs, Blockchain, Smart contracts, Security in FinTech, Regulatory compliance',
      duration: '10 weeks',
      instructor: 'FinTech Specialists',
      pricing: 'Contact for pricing',
      published: true
    }
  ];
  
  for (const bootcamp of bootcamps) {
    await prisma.bootcamp.upsert({
      where: { slug: bootcamp.slug },
      update: bootcamp,
      create: bootcamp
    });
  }
  console.log('✅ Created bootcamps');
  
  // Create blog categories
  const categories = ['Technology', 'AI & ML', 'Cloud', 'Security', 'Careers', 'Industry Trends'];
  for (const catName of categories) {
    await prisma.blogCategory.upsert({
      where: { name: catName },
      update: {},
      create: { name: catName }
    });
  }
  console.log('✅ Created blog categories');
  
  // Create a sample blog post
  const techCategory = await prisma.blogCategory.findUnique({ where: { name: 'Technology' } });
  await prisma.blogPost.upsert({
    where: { slug: 'welcome-to-elite247' },
    update: {},
    create: {
      title: 'Welcome to Elite 247 IT Consultancy',
      slug: 'welcome-to-elite247',
      content: 'Welcome to Elite 247 IT Consultancy Team! We are excited to share our expertise in technology consulting, training, and digital transformation. Stay tuned for insights on AI, cybersecurity, cloud computing, and more.',
      published: true,
      draft: false,
      seoTitle: 'Welcome to Elite 247 IT Consultancy',
      seoDescription: 'Technology consulting and training for modern businesses',
      categories: {
        connect: [{ id: techCategory.id }]
      }
    }
  });
  console.log('✅ Created sample blog post');
  
  // Create team members
  const teamMembers = [
    {
      name: 'John Doe',
      role: 'CEO & Founder',
      bio: 'Technology leader with 15+ years of experience in IT consulting and digital transformation.'
    },
    {
      name: 'Jane Smith',
      role: 'CTO',
      bio: 'Expert in cloud architecture and enterprise systems with a passion for innovation.'
    },
    {
      name: 'Michael Chen',
      role: 'Head of Cybersecurity',
      bio: 'Certified security professional specializing in threat detection and compliance.'
    }
  ];
  
  for (const member of teamMembers) {
    await prisma.teamMember.create({ data: member });
  }
  console.log('✅ Created team members');
  
  // Create testimonials
  await prisma.testimonial.createMany({
    data: [
      {
        author: 'Sarah Johnson, CTO at TechCorp',
        content: 'Elite 247 helped us modernize our infrastructure and migrate to the cloud. Their expertise and professionalism were outstanding.',
        published: true
      },
      {
        author: 'David Martinez, Bootcamp Graduate',
        content: 'The software engineering bootcamp changed my career. The instructors were knowledgeable and the curriculum was practical and relevant.',
        published: true
      }
    ]
  });
  console.log('✅ Created testimonials');
  
  console.log('\n🎉 Database seeded successfully!');
  console.log('📝 Admin credentials: admin@elite247.com / admin123');
}

main()
  .catch(e => {
    console.error('❌ Seed error:', e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
