const express = require('express');
const router = express.Router();

const { createStudent, getStudents } = require('../controllers/student.controller');
const { authenticate, authorize } = require('../middleware/auth.middleware');
const { validate } = require('../middleware/validate.middleware');

router.use(authenticate, authorize('parent'));

router.post('/', validate('name'), createStudent);
router.get('/',               getStudents);

module.exports = router;
