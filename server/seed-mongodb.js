// MongoDB seed script
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const connectDB = require('./config/database');

// Import models
const User = require('./models/User');
const Page = require('./models/Page');
const Service = require('./models/Service');
const Bootcamp = require('./models/Bootcamp');
const BlogCategory = require('./models/BlogCategory');
const BlogPost = require('./models/BlogPost');
const TeamMember = require('./models/TeamMember');
const Testimonial = require('./models/Testimonial');

async function main() {
  console.log('🌱 Starting database seed...');
  
  // Connect to MongoDB
  await connectDB();
  
  // Read profile.txt
  const profilePath = path.join(__dirname, '../profile.txt');
  const profileContent = fs.readFileSync(profilePath, 'utf-8');
  
  // Create default admin user
  let adminUser;
  try {
    const hashedPassword = await bcrypt.hash('admin123', 10);
    adminUser = await User.create({
      email: 'admin@elite247.com',
      password: hashedPassword,
      name: 'Admin User',
      role: 'ADMIN'
    });
    console.log('✅ Created admin user: admin@elite247.com / admin123');
  } catch (e) {
    // If user exists, fetch it
    adminUser = await User.findOne({ email: 'admin@elite247.com' });
    console.log('ℹ️  Admin user already exists');
  }
  
  // Create pages
  const pages = [
    {
      slug: 'home',
      title: 'Home',
      content: `Welcome to Elite 247 IT Consultancy Team - Your trusted technology partner for digital transformation and professional development.`,
      metaDescription: 'Leading IT consultancy offering digital transformation, cybersecurity, AI, and cloud solutions.',
      published: true
    },
    {
      slug: 'about',
      title: 'About Us',
      content: `Elite 247 IT Consultancy Team is a technology consulting and training organization focused on helping businesses leverage modern digital infrastructure, secure systems, and intelligent data solutions.`,
      metaDescription: 'Learn about Elite 247 IT Consultancy Team and our mission to empower businesses through technology.',
      published: true
    },
    {
      slug: 'mission',
      title: 'Our Mission & Vision',
      content: `Vision: To become a trusted global technology partner enabling organizations and professionals to thrive in a digital and data driven economy.\n\nMission: To empower businesses with actionable insight and scalable IT governance frameworks for operational excellence.`,
      metaDescription: 'Discover our vision and mission to transform businesses through innovative technology solutions.',
      published: true
    }
  ];
  
  for (const page of pages) {
    try {
      await Page.create(page);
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
      shortDescription: 'Transform raw data into actionable intelligence',
      fullDescription: 'Transform raw data into actionable intelligence through modern analytics and AI-driven solutions. We help organizations leverage machine learning, IoT sensors, and advanced analytics to gain insights and automate decision-making.',
      technologies: ['Machine Learning', 'TensorFlow', 'Azure AI', 'AWS SageMaker', 'IoT Platforms'],
      benefits: ['Data-driven decision making', 'Predictive analytics', 'Operational efficiency', 'Real-time insights'],
      featured: true,
      order: 1
    },
    {
      title: 'Cybersecurity Solutions',
      slug: 'cybersecurity-solutions',
      shortDescription: 'Comprehensive security frameworks for digital protection',
      fullDescription: 'Comprehensive security frameworks designed to protect digital assets and ensure regulatory compliance. Our team provides end-to-end security assessments, implementation, and monitoring.',
      technologies: ['SIEM', 'Firewalls', 'Vulnerability Scanners', 'Security Frameworks', 'Penetration Testing'],
      benefits: ['Protected assets', 'Regulatory compliance', 'Reduced risk', 'Security awareness'],
      featured: true,
      order: 2
    },
    {
      title: 'Software Development',
      slug: 'software-development',
      shortDescription: 'Custom scalable applications for your business',
      fullDescription: 'Design and build scalable applications tailored to your business requirements. From web apps to mobile solutions, we create software that drives business growth.',
      technologies: ['React', 'Node.js', 'Python', '.NET', 'Mobile Development', 'Microservices'],
      benefits: ['Custom solutions', 'Improved efficiency', 'Scalable architecture', 'Modern tech stack'],
      featured: true,
      order: 3
    },
    {
      title: 'Cloud Infrastructure',
      slug: 'cloud-infrastructure',
      shortDescription: 'Secure and scalable cloud environments',
      fullDescription: 'Migrate, deploy, and manage secure cloud environments for improved scalability. We help you leverage cloud computing to reduce costs and increase flexibility.',
      technologies: ['AWS', 'Azure', 'Google Cloud', 'Kubernetes', 'Docker', 'Terraform'],
      benefits: ['Scalability', 'Cost optimization', 'Reliability', 'Global availability'],
      featured: false,
      order: 4
    }
  ];
  
  for (const service of services) {
    try {
      await Service.create(service);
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
      description: 'Comprehensive full-stack development training covering modern web technologies, databases, and deployment practices. Perfect for aspiring developers.',
      duration: '12 weeks',
      level: 'INTERMEDIATE',
      price: 2500,
      curriculum: ['HTML/CSS/JavaScript', 'React & Frontend', 'Node.js & Backend', 'Databases (SQL & NoSQL)', 'Version Control (Git)', 'Deployment & DevOps'],
      prerequisites: ['Basic programming knowledge', 'Computer with internet', 'Commitment to learning'],
      maxStudents: 25,
      active: true
    },
    {
      title: 'Data Science Bootcamp',
      slug: 'data-science-bootcamp',
      description: 'Master data analysis, machine learning, and AI with hands-on projects. Learn Python, statistics, and modern ML frameworks.',
      duration: '10 weeks',
      level: 'ADVANCED',
      price: 3000,
      curriculum: ['Python Programming', 'Data Analysis with Pandas', 'Machine Learning', 'Deep Learning', 'Model Deployment'],
      prerequisites: ['Python basics', 'Statistics fundamentals', 'Math background'],
      maxStudents: 20,
      active: true
    },
    {
      title: 'Cybersecurity Bootcamp',
      slug: 'cybersecurity-bootcamp',
      description: 'Learn security fundamentals and defense strategies. From network security to ethical hacking, become a security professional.',
      duration: '8 weeks',
      level: 'BEGINNER',
      price: 2000,
      curriculum: ['Security Fundamentals', 'Network Security', 'Ethical Hacking', 'Security Tools', 'Compliance & Frameworks'],
      prerequisites: ['Basic IT knowledge', 'Networking fundamentals'],
      maxStudents: 30,
      active: true
    }
  ];
  
  for (const bootcamp of bootcamps) {
    try {
      await Bootcamp.create(bootcamp);
    } catch (e) {
      // Skip if already exists
    }
  }
  console.log('✅ Created bootcamps');
  
  // Create blog categories
  const categoryData = [
    { name: 'Technology', slug: 'technology', description: 'Latest trends in technology' },
    { name: 'AI & ML', slug: 'ai-ml', description: 'Artificial Intelligence and Machine Learning' },
    { name: 'Cloud', slug: 'cloud', description: 'Cloud computing and infrastructure' },
    { name: 'Security', slug: 'security', description: 'Cybersecurity and data protection' },
    { name: 'Careers', slug: 'careers', description: 'IT careers and professional development' }
  ];
  
  const createdCategories = [];
  for (const cat of categoryData) {
    try {
      const category = await BlogCategory.create(cat);
      createdCategories.push(category);
    } catch (e) {
      // If exists, find it
      const existing = await BlogCategory.findOne({ slug: cat.slug });
      if (existing) createdCategories.push(existing);
    }
  }
  console.log('✅ Created blog categories');
  
  // Create a sample blog post
  if (adminUser && createdCategories.length > 0) {
    try {
      await BlogPost.create({
        title: 'Welcome to Elite 247 IT Consultancy Blog',
        slug: 'welcome-to-elite247',
        excerpt: 'Discover insights on technology, AI, cloud computing, and cybersecurity from industry experts.',
        content: `Welcome to the Elite 247 IT Consultancy blog! This is your go-to resource for the latest insights in technology, software development, cybersecurity, and digital transformation.\n\nStay tuned for regular updates covering:\n- Technology trends and best practices\n- AI and Machine Learning innovations\n- Cloud computing strategies\n- Cybersecurity tips and frameworks\n- Career advice for IT professionals\n\nWe're excited to share our knowledge and experience with you!`,
        featuredImage: '',
        author: adminUser._id,
        categories: [createdCategories[0]._id],
        tags: ['welcome', 'introduction', 'technology'],
        published: true,
        publishedAt: new Date()
      });
      console.log('✅ Created sample blog post');
    } catch (e) {
      // Skip if exists
    }
  }
  
  // Create team members
  const teamMembers = [
    {
      name: 'John Smith',
      position: 'Chief Technology Officer',
      bio: '15+ years of experience in enterprise software architecture and cloud solutions.',
      email: 'john@elite247.com',
      linkedin: 'https://linkedin.com/in/johnsmith',
      order: 1
    },
    {
      name: 'Sarah Johnson',
      position: 'Head of Cybersecurity',
      bio: 'Certified security professional with expertise in threat detection and risk management.',
      email: 'sarah@elite247.com',
      linkedin: 'https://linkedin.com/in/sarahjohnson',
      order: 2
    },
    {
      name: 'Michael Chen',
      position: 'Lead Data Scientist',
      bio: 'PhD in Machine Learning, specializing in AI-driven business intelligence solutions.',
      email: 'michael@elite247.com',
      linkedin: 'https://linkedin.com/in/michaelchen',
      order: 3
    }
  ];
  
  for (const member of teamMembers) {
    try {
      await TeamMember.create(member);
    } catch (e) {
      // Skip if exists
    }
  }
  console.log('✅ Created team members');
  
  // Create testimonials
  const testimonials = [
    {
      name: 'David Williams',
      position: 'CTO',
      company: 'TechCorp Solutions',
      content: 'Elite 247 transformed our infrastructure with their cloud migration expertise. Their team is professional, knowledgeable, and delivered exceptional results.',
      rating: 5,
      featured: true
    },
    {
      name: 'Emily Rodriguez',
      position: 'IT Manager',
      company: 'Global Finance Inc',
      content: 'The cybersecurity assessment revealed critical vulnerabilities we were unaware of. Their recommendations and implementation saved us from potential threats.',
      rating: 5,
      featured: true
    }
  ];
  
  for (const testimonial of testimonials) {
    try {
      await Testimonial.create(testimonial);
    } catch (e) {
      // Skip if exists
    }
  }
  console.log('✅ Created testimonials');
  
  console.log('\n🎉 Database seeded successfully!');
  console.log('📝 Admin credentials: admin@elite247.com / admin123');
  console.log('🔗 MongoDB connection: ' + process.env.MONGODB_URI);
}

main()
  .catch(e => {
    console.error('❌ Seed error:', e);
    process.exit(1);
  })
  .finally(() => {
    process.exit(0);
  });
