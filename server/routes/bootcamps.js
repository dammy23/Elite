// Bootcamps routes
const express = require('express');
const router = express.Router();
const {
  getAllBootcamps,
  getBootcampBySlug,
  createBootcamp,
  updateBootcamp,
  deleteBootcamp,
  getBootcampApplications
} = require('../controllers/bootcampController');
const { auth } = require('../middleware/auth');

router.get('/', getAllBootcamps);
router.get('/:slug', getBootcampBySlug);
router.get('/:id/applications', auth, getBootcampApplications);
router.post('/', auth, createBootcamp);
router.put('/:id', auth, updateBootcamp);
router.delete('/:id', auth, deleteBootcamp);

module.exports = router;
