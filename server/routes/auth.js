// Authentication routes
const express = require('express');
const router = express.Router();
const { login, register, getMe } = require('../controllers/authController');
const { auth } = require('../middleware/auth');

router.post('/login', login);
router.post('/register', auth, register); // Protected - only admins can create users
router.get('/me', auth, getMe);

module.exports = router;
