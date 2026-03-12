const express = require('express');
const router = express.Router();

const { createBooking } = require('../controllers/booking.controller');
const { authenticate, authorize } = require('../middleware/auth.middleware');

router.post('/', authenticate, authorize('parent'), createBooking);

module.exports = router;
