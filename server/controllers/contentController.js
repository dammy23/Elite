// Team members, testimonials, and forms controller
const prisma = require('../utils/prisma');

// === TEAM MEMBERS ===
const getAllTeamMembers = async (req, res) => {
  try {
    const members = await prisma.teamMember.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.json(members);
  } catch (error) {
    console.error('Get team members error:', error);
    res.status(500).json({ error: 'Failed to fetch team members' });
  }
};

const createTeamMember = async (req, res) => {
  try {
    const { name, role, bio, image } = req.body;
    
    if (!name || !role) {
      return res.status(400).json({ error: 'Name and role are required' });
    }
    
    const member = await prisma.teamMember.create({
      data: { name, role, bio, image }
    });
    
    res.status(201).json(member);
  } catch (error) {
    console.error('Create team member error:', error);
    res.status(500).json({ error: 'Failed to create team member' });
  }
};

const updateTeamMember = async (req, res) => {
  try {
    const member = await prisma.teamMember.update({
      where: { id: parseInt(req.params.id) },
      data: req.body
    });
    
    res.json(member);
  } catch (error) {
    console.error('Update team member error:', error);
    res.status(500).json({ error: 'Failed to update team member' });
  }
};

const deleteTeamMember = async (req, res) => {
  try {
    await prisma.teamMember.delete({
      where: { id: parseInt(req.params.id) }
    });
    
    res.json({ message: 'Team member deleted successfully' });
  } catch (error) {
    console.error('Delete team member error:', error);
    res.status(500).json({ error: 'Failed to delete team member' });
  }
};

// === TESTIMONIALS ===
const getAllTestimonials = async (req, res) => {
  try {
    const testimonials = await prisma.testimonial.findMany({
      where: req.user ? {} : { published: true },
      orderBy: { createdAt: 'desc' }
    });
    res.json(testimonials);
  } catch (error) {
    console.error('Get testimonials error:', error);
    res.status(500).json({ error: 'Failed to fetch testimonials' });
  }
};

const createTestimonial = async (req, res) => {
  try {
    const { author, content, image, published } = req.body;
    
    if (!author || !content) {
      return res.status(400).json({ error: 'Author and content are required' });
    }
    
    const testimonial = await prisma.testimonial.create({
      data: { author, content, image, published: published ?? true }
    });
    
    res.status(201).json(testimonial);
  } catch (error) {
    console.error('Create testimonial error:', error);
    res.status(500).json({ error: 'Failed to create testimonial' });
  }
};

const updateTestimonial = async (req, res) => {
  try {
    const testimonial = await prisma.testimonial.update({
      where: { id: parseInt(req.params.id) },
      data: req.body
    });
    
    res.json(testimonial);
  } catch (error) {
    console.error('Update testimonial error:', error);
    res.status(500).json({ error: 'Failed to update testimonial' });
  }
};

const deleteTestimonial = async (req, res) => {
  try {
    await prisma.testimonial.delete({
      where: { id: parseInt(req.params.id) }
    });
    
    res.json({ message: 'Testimonial deleted successfully' });
  } catch (error) {
    console.error('Delete testimonial error:', error);
    res.status(500).json({ error: 'Failed to delete testimonial' });
  }
};

// === CONTACT SUBMISSIONS ===
const getAllContactSubmissions = async (req, res) => {
  try {
    const submissions = await prisma.contactSubmission.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.json(submissions);
  } catch (error) {
    console.error('Get submissions error:', error);
    res.status(500).json({ error: 'Failed to fetch submissions' });
  }
};

const createContactSubmission = async (req, res) => {
  try {
    const { name, email, message, type } = req.body;
    
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required' });
    }
    
    const submission = await prisma.contactSubmission.create({
      data: { name, email, message, type }
    });
    
    // TODO: Send email notification
    
    res.status(201).json(submission);
  } catch (error) {
    console.error('Create submission error:', error);
    res.status(500).json({ error: 'Failed to create submission' });
  }
};

// === BOOTCAMP APPLICATIONS ===
const createBootcampApplication = async (req, res) => {
  try {
    const { name, email, phone, bootcampId, message } = req.body;
    
    if (!name || !email || !bootcampId) {
      return res.status(400).json({ error: 'Name, email, and bootcamp are required' });
    }
    
    const application = await prisma.bootcampApplication.create({
      data: { name, email, phone, bootcampId: parseInt(bootcampId), message }
    });
    
    // TODO: Send email notification
    
    res.status(201).json(application);
  } catch (error) {
    console.error('Create application error:', error);
    res.status(500).json({ error: 'Failed to create application' });
  }
};

module.exports = {
  getAllTeamMembers,
  createTeamMember,
  updateTeamMember,
  deleteTeamMember,
  getAllTestimonials,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
  getAllContactSubmissions,
  createContactSubmission,
  createBootcampApplication
};
