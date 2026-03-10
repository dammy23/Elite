// Team members, testimonials, and forms controller
const TeamMember = require('../models/TeamMember');
const Testimonial = require('../models/Testimonial');
const ContactSubmission = require('../models/ContactSubmission');
const BootcampApplication = require('../models/BootcampApplication');

// === TEAM MEMBERS ===
const getAllTeamMembers = async (req, res) => {
  try {
    const members = await TeamMember.find().sort({ order: 1, createdAt: -1 });
    res.json(members);
  } catch (error) {
    console.error('Get team members error:', error);
    res.status(500).json({ error: 'Failed to fetch team members' });
  }
};

const createTeamMember = async (req, res) => {
  try {
    const { name, position, bio, image, email, linkedin, twitter, github } = req.body;
    
    if (!name || !position) {
      return res.status(400).json({ error: 'Name and position are required' });
    }
    
    const member = await TeamMember.create({ 
      name, 
      position, 
      bio, 
      image, 
      email, 
      linkedin, 
      twitter, 
      github 
    });
    
    res.status(201).json(member);
  } catch (error) {
    console.error('Create team member error:', error);
    res.status(500).json({ error: 'Failed to create team member' });
  }
};

const updateTeamMember = async (req, res) => {
  try {
    const member = await TeamMember.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!member) {
      return res.status(404).json({ error: 'Team member not found' });
    }
    
    res.json(member);
  } catch (error) {
    console.error('Update team member error:', error);
    res.status(500).json({ error: 'Failed to update team member' });
  }
};

const deleteTeamMember = async (req, res) => {
  try {
    const member = await TeamMember.findByIdAndDelete(req.params.id);
    
    if (!member) {
      return res.status(404).json({ error: 'Team member not found' });
    }
    
    res.json({ message: 'Team member deleted successfully' });
  } catch (error) {
    console.error('Delete team member error:', error);
    res.status(500).json({ error: 'Failed to delete team member' });
  }
};

// === TESTIMONIALS ===
const getAllTestimonials = async (req, res) => {
  try {
    const filter = req.user ? {} : { featured: true };
    const testimonials = await Testimonial.find(filter).sort({ createdAt: -1 });
    res.json(testimonials);
  } catch (error) {
    console.error('Get testimonials error:', error);
    res.status(500).json({ error: 'Failed to fetch testimonials' });
  }
};

const createTestimonial = async (req, res) => {
  try {
    const { name, position, company, content, rating, image, featured } = req.body;
    
    if (!name || !content) {
      return res.status(400).json({ error: 'Name and content are required' });
    }
    
    const testimonial = await Testimonial.create({ 
      name, 
      position, 
      company, 
      content, 
      rating, 
      image, 
      featured: featured ?? false 
    });
    
    res.status(201).json(testimonial);
  } catch (error) {
    console.error('Create testimonial error:', error);
    res.status(500).json({ error: 'Failed to create testimonial' });
  }
};

const updateTestimonial = async (req, res) => {
  try {
    const testimonial = await Testimonial.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!testimonial) {
      return res.status(404).json({ error: 'Testimonial not found' });
    }
    
    res.json(testimonial);
  } catch (error) {
    console.error('Update testimonial error:', error);
    res.status(500).json({ error: 'Failed to update testimonial' });
  }
};

const deleteTestimonial = async (req, res) => {
  try {
    const testimonial = await Testimonial.findByIdAndDelete(req.params.id);
    
    if (!testimonial) {
      return res.status(404).json({ error: 'Testimonial not found' });
    }
    
    res.json({ message: 'Testimonial deleted successfully' });
  } catch (error) {
    console.error('Delete testimonial error:', error);
    res.status(500).json({ error: 'Failed to delete testimonial' });
  }
};

// === CONTACT SUBMISSIONS ===
const getAllContactSubmissions = async (req, res) => {
  try {
    const submissions = await ContactSubmission.find().sort({ createdAt: -1 });
    res.json(submissions);
  } catch (error) {
    console.error('Get submissions error:', error);
    res.status(500).json({ error: 'Failed to fetch submissions' });
  }
};

const createContactSubmission = async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;
    
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required' });
    }
    
    const submission = await ContactSubmission.create({ 
      name, 
      email, 
      phone, 
      subject, 
      message,
      ipAddress: req.ip 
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
    const { name, email, phone, bootcamp, education, experience, motivation } = req.body;
    
    if (!name || !email || !bootcamp) {
      return res.status(400).json({ error: 'Name, email, and bootcamp are required' });
    }
    
    const application = await BootcampApplication.create({ 
      name, 
      email, 
      phone, 
      bootcamp, 
      education, 
      experience, 
      motivation 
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
