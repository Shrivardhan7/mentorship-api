const SessionModel = require('../models/session.model');
const LessonModel = require('../models/lesson.model');

const createSession = async (req, res, next) => {
  try {
    const { lesson_id, date, topic, summary } = req.body;

    if (!lesson_id || !date || !topic) {
      return res.status(400).json({ error: 'Missing required fields: lesson_id, date, topic.' });
    }

    // Verify the lesson exists and belongs to the authenticated mentor
    const lesson = await LessonModel.findById(lesson_id);
    if (!lesson) {
      return res.status(404).json({ error: 'Lesson not found.' });
    }
    if (lesson.mentor_id !== req.user.id) {
      return res.status(403).json({ error: 'You can only add sessions to your own lessons.' });
    }

    const session = await SessionModel.create({ lessonId: lesson_id, date, topic, summary });

    return res.status(201).json({ session });
  } catch (err) {
    next(err);
  }
};

const getSessionsByLesson = async (req, res, next) => {
  try {
    const lessonId = parseInt(req.params.id, 10);

    if (isNaN(lessonId)) {
      return res.status(400).json({ error: 'Invalid lesson ID.' });
    }

    const lesson = await LessonModel.findById(lessonId);
    if (!lesson) {
      return res.status(404).json({ error: 'Lesson not found.' });
    }

    const sessions = await SessionModel.findByLessonId(lessonId);

    return res.status(200).json({ sessions });
  } catch (err) {
    next(err);
  }
};

module.exports = { createSession, getSessionsByLesson };
