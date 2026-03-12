const StudentModel = require('../models/student.model');

const createStudent = async (req, res, next) => {
  try {
    const { name } = req.body;
    const parentId = req.user.id;

    const student = await StudentModel.create({ name, parentId });

    return res.status(201).json({ student });
  } catch (err) {
    next(err);
  }
};

const getStudents = async (req, res, next) => {
  try {
    const parentId = req.user.id;
    const students = await StudentModel.findByParentId(parentId);

    return res.status(200).json({ students });
  } catch (err) {
    next(err);
  }
};

module.exports = { createStudent, getStudents };
