const express = require('express');
const router = express.Router();

const { createSession, getSessionsByLesson } = require('../controllers/session.controller');
const { authenticate, authorize } = require('../middleware/auth.middleware');

// POST /sessions — mentor only
router.post('/', authenticate, authorize('mentor'), createSession);

// GET /lessons/:id/sessions — any authenticated user
// NOTE: This route is mounted in app.js under /lessons to match the spec path
router.get('/:id/sessions', authenticate, getSessionsByLesson);

module.exports = router;
