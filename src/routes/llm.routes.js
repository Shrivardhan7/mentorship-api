const express = require('express');
const router = express.Router();

const { summarize } = require('../controllers/llm.controller');
const { authenticate } = require('../middleware/auth.middleware');

router.post('/summarize', authenticate, summarize);

module.exports = router;
