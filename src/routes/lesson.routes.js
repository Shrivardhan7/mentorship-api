const express = require('express');
const router = express.Router();

const { createLesson, getLessons } = require('../controllers/lesson.controller');
const { authenticate, authorize } = require('../middleware/auth.middleware');
const { validate } = require('../middleware/validate.middleware');

// POST /lessons — mentor only
router.post('/', authenticate, authorize('mentor'), validate('title'), createLesson);

// GET /lessons — any authenticated user
router.get('/', authenticate, getLessons);

module.exports = router;
