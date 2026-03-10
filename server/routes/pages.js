// Pages routes
const express = require('express');
const router = express.Router();
const {
  getAllPages,
  getPageBySlug,
  createPage,
  updatePage,
  deletePage
} = require('../controllers/pageController');
const { auth } = require('../middleware/auth');

router.get('/', getAllPages);
router.get('/:slug', getPageBySlug);
router.post('/', auth, createPage);
router.put('/:id', auth, updatePage);
router.delete('/:id', auth, deletePage);

module.exports = router;
