import TeacherAssessment from '../models/teacherSummativeAssessmentModel.js';
import Assessment from '../models/teacherSummativeAssessmentModel.js'
import School from '../models/schoolModel.js';
import Teacher from '../models/teachersModel.js';
import Class from '../models/classModel.js';
import Student from '../models/studentModel.js';

import { Op } from 'sequelize';
export const createAssessment = async (req, res) => {
  const {
    title, description, date, subject, classId, duration, 
    totalMarks, teacherId, studentId,
    assessmentType, learningOutcomes, weightage, rubric
  } = req.body;

  if (
    !title || !description || !subject || !classId || 
    !duration || !totalMarks || 
    !teacherId || !studentId || !assessmentType || 
    !weightage || !learningOutcomes
  ) {
    return res.status(400).json({ error: 'All required fields must be filled' });
  }

  try {
    const school = await School.findByPk(req.school_id);
    if (!school) {
      return res.status(404).json({ error: 'School not found' });
    }

    const newAssessment = await Assessment.create({
      title,
      description,
      dueDate: date,
      subject,
      classId,
      duration,
      totalMarks,
      teacherId,
      schoolId: req.school_id,
      studentId,
      assessmentType,
      learningOutcomes,
      weightage,
      rubric,
    });

    res.status(201).json(newAssessment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// Get all summative assessments
export const getAllSummativeAssessments = async (req, res) => {
  try {
    const { role, school_id, student_id, studentIds } = req.user; // Extract from token or middleware
    const filter = {
      schoolId: school_id,
    };

    if (role === 'parent') {
      if (student_id) {
        filter.studentId = student_id; // Single student ID
      } else if (studentIds) {
        filter.studentId = { [Op.in]: studentIds }; // Multiple student IDs
      }
    }

    // Teachers and admins should fetch all assessments regardless of students linked
    const assessments = await Assessment.findAll({ where: filter });
    res.status(200).json(assessments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get assessment by ID
export const getAssessmentById = async (req, res) => {
  try {
    const { role, studentIds } = req.user;
    const assessmentId = req.params.id;

    let whereCondition = {
      id: assessmentId,
      schoolId: req.school_id,
    };

    if (role === 'parent') {
      whereCondition.studentId = studentIds; // Restrict to their linked students
    }
    // Teachers and admins do not require a studentId condition
    const assessment = await Assessment.findOne({ where: whereCondition });
    if (!assessment) {
      return res.status(404).json({ error: 'Assessment not found' });
    }

    res.status(200).json(assessment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// Update an assessment
export const updateAssessment = async (req, res) => {
  const {
    title, description, dueDate, subject, classId, assessmentType, learningOutcomes, weightage, rubric
  } = req.body;

  try {
    const existingAssessment = await Assessment.findOne({
      where: {
        id: req.params.id,
        schoolId: req.school_id,
      },
    });
    if (!existingAssessment) {
      return res.status(404).json({ error: 'Assessment not found' });
    }

    existingAssessment.title = title || existingAssessment.title;
    existingAssessment.description = description || existingAssessment.description;
    existingAssessment.dueDate = dueDate || existingAssessment.dueDate;
    existingAssessment.subject = subject || existingAssessment.subject;
    existingAssessment.classId = classId || existingAssessment.classId;
    existingAssessment.assessmentType = assessmentType || existingAssessment.assessmentType;
    existingAssessment.learningOutcomes = learningOutcomes || existingAssessment.learningOutcomes;
    existingAssessment.weightage = weightage || existingAssessment.weightage;
    existingAssessment.rubric = rubric || existingAssessment.rubric;

    await existingAssessment.save();

    res.status(200).json(existingAssessment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete an assessment
export const deleteAssessment = async (req, res) => {
  try {
    const assessment = await Assessment.findOne({
      where: {
        id: req.params.id,
        schoolId: req.school_id,
      },
    });
    if (!assessment) {
      return res.status(404).json({ error: 'Assessment not found' });
    }
    await assessment.destroy();
    res.status(204).json({ message: 'Assessment deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
