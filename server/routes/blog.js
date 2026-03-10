// Blog routes
const express = require('express');
const router = express.Router();
const {
  getAllPosts,
  getPostBySlug,
  createPost,
  updatePost,
  deletePost,
  getAllCategories,
  createCategory
} = require('../controllers/blogController');
const { auth } = require('../middleware/auth');

// Posts
router.get('/', getAllPosts);
router.get('/:slug', getPostBySlug);
router.post('/', auth, createPost);
router.put('/:id', auth, updatePost);
router.delete('/:id', auth, deletePost);

// Categories
router.get('/categories/all', getAllCategories);
router.post('/categories', auth, createCategory);

module.exports = router;
