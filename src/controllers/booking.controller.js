const BookingModel = require('../models/booking.model');
const StudentModel = require('../models/student.model');
const LessonModel = require('../models/lesson.model');

const createBooking = async (req, res, next) => {
  try {
    const { student_id, lesson_id } = req.body;

    if (!student_id || !lesson_id) {
      return res.status(400).json({ error: 'Missing required fields: student_id, lesson_id.' });
    }

    // Verify student belongs to the authenticated parent
    const student = await StudentModel.findById(student_id);
    if (!student) {
      return res.status(404).json({ error: 'Student not found.' });
    }
    if (student.parent_id !== req.user.id) {
      return res.status(403).json({ error: 'You can only book lessons for your own students.' });
    }

    // Verify lesson exists
    const lesson = await LessonModel.findById(lesson_id);
    if (!lesson) {
      return res.status(404).json({ error: 'Lesson not found.' });
    }

    // Prevent duplicate bookings
    const duplicate = await BookingModel.findDuplicate({ studentId: student_id, lessonId: lesson_id });
    if (duplicate) {
      return res.status(409).json({ error: 'This student is already booked for this lesson.' });
    }

    const booking = await BookingModel.create({ studentId: student_id, lessonId: lesson_id });

    return res.status(201).json({ booking });
  } catch (err) {
    next(err);
  }
};

module.exports = { createBooking };
