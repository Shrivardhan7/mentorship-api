const LessonModel = require('../models/lesson.model');

const createLesson = async (req, res, next) => {
  try {
    const { title, description } = req.body;
    const mentorId = req.user.id;

    const lesson = await LessonModel.create({ title, description, mentorId });

    return res.status(201).json({ lesson });
  } catch (err) {
    next(err);
  }
};

const getLessons = async (req, res, next) => {
  try {
    const lessons = await LessonModel.findAll();
    return res.status(200).json({ lessons });
  } catch (err) {
    next(err);
  }
};

module.exports = { createLesson, getLessons };
