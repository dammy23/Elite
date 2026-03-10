// Content routes (team, testimonials, forms)
const express = require('express');
const router = express.Router();
const {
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
} = require('../controllers/contentController');
const { auth } = require('../middleware/auth');
const { formLimiter } = require('../middleware/validation');

// Team members
router.get('/team', getAllTeamMembers);
router.post('/team', auth, createTeamMember);
router.put('/team/:id', auth, updateTeamMember);
router.delete('/team/:id', auth, deleteTeamMember);

// Testimonials
router.get('/testimonials', getAllTestimonials);
router.post('/testimonials', auth, createTestimonial);
router.put('/testimonials/:id', auth, updateTestimonial);
router.delete('/testimonials/:id', auth, deleteTestimonial);

// Contact submissions
router.get('/contact-submissions', auth, getAllContactSubmissions);
router.post('/contact', formLimiter, createContactSubmission);

// Bootcamp applications
router.post('/bootcamp-applications', formLimiter, createBootcampApplication);

module.exports = router;
