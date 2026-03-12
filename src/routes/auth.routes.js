const express = require('express');
const router = express.Router();

const { signup, login, getMe } = require('../controllers/auth.controller');
const { authenticate } = require('../middleware/auth.middleware');
const { validate, validateEmail } = require('../middleware/validate.middleware');

router.post('/signup', validate('name', 'email', 'password', 'role'), validateEmail, signup);
router.post('/login',  validate('email', 'password'), validateEmail, login);
router.get('/me',      authenticate, getMe);

module.exports = router;
