import { GradeBookReport, GradeBookSubject, GradeBookCompetency } from '../models/TeacherGradeBook.js';
import School from '../models/schoolModel.js';
import jwt from 'jsonwebtoken';
import config from '../config.js';

// Create a new grade book report
export const createGradeBookEntries = async (req, res) => {
  const transaction = await config.sequelize.transaction();
  
  try {
    const { details, subjects, performanceSummary } = req.body;

    if (!details || !Array.isArray(subjects) || subjects.length === 0) {
      return res.status(400).json({ message: 'Invalid or empty data' });
    }

    const { classId, studentId, term, year } = details;

    if (!classId || !studentId || !term || !year) {
      return res.status(400).json({ message: 'Missing required fields in details' });
    }

    // Extract school_id from the token instead of using req.body.details.schoolId
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ message: 'Unauthorized access' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const schoolId = decoded.school_id;

    // Verify the school exists
    const school = await School.findByPk(schoolId);
    if (!school) {
      return res.status(404).json({ error: 'School not found' });
    }

    // Create the main report record with the school_id from the token
    const report = await GradeBookReport.create({
      studentId,
      classId,
      schoolId: schoolId, // Use the school_id from token
      term,
      year,
      performanceSummary: performanceSummary || null,
    }, { transaction });

    // Add subjects and their competencies
    for (const subject of subjects) {
      const { name: subjectName, competencies } = subject;

      if (!subjectName || !Array.isArray(competencies) || competencies.length === 0) {
        await transaction.rollback();
        return res.status(400).json({ message: 'Invalid subject data' });
      }

      // Create subject
      const newSubject = await GradeBookSubject.create({
        reportId: report.id,
        subjectName,
      }, { transaction });

      // Create competencies for this subject
      for (const competency of competencies) {
        const { area: competencyArea, grade, comment } = competency;

        if (!competencyArea || !grade) {
          await transaction.rollback();
          return res.status(400).json({ message: 'Invalid competency data' });
        }

        await GradeBookCompetency.create({
          subjectId: newSubject.id,
          competencyArea,
          grade,
          comment: comment || null,
        }, { transaction });
      }
    }

    await transaction.commit();

    // Retrieve the full report with nested data
    const fullReport = await GradeBookReport.findByPk(report.id, {
      include: [
        {
          model: GradeBookSubject,
          as: 'subjects',
          include: [
            {
              model: GradeBookCompetency,
              as: 'competencies'
            }
          ]
        }
      ]
    });

    return res.status(201).json(fullReport);
  } catch (error) {
    await transaction.rollback();
    return res.status(500).json({ error: 'Internal Server Error', details: error.message });
  }
};


// Get all grade book reports (with filtering based on role)
export const getGradeBookEntries = async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ message: 'Unauthorized access' });
    }
  
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const { role, studentIds, school_id } = decoded;

    let whereClause = { schoolId: school_id };
    
    // Add student filter if role is parent
    if (role === 'parent') {
      if (!studentIds || studentIds.length === 0) {
        return res.status(400).json({ message: 'No linked students found in token' });
      }
      whereClause.studentId = studentIds;
    } else if (role !== 'teacher') {
      return res.status(403).json({ message: 'Access denied' });
    }

    // Fetch reports with nested data
    const reports = await GradeBookReport.findAll({
      where: whereClause,
      include: [
        {
          model: GradeBookSubject,
          as: 'subjects',
          include: [
            {
              model: GradeBookCompetency,
              as: 'competencies'
            }
          ]
        }
      ],
      order: [
        ['year', 'DESC'],
        ['term', 'DESC'],
        ['id', 'DESC'],
        [{ model: GradeBookSubject, as: 'subjects' }, 'subjectName', 'ASC'],
        [{ model: GradeBookSubject, as: 'subjects' }, { model: GradeBookCompetency, as: 'competencies' }, 'competencyArea', 'ASC']
      ]
    });

    return res.status(200).json(reports);
  } catch (error) {
    return res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// Delete a grade book report
export const deleteGradeBookEntry = async (req, res) => {
  const transaction = await config.sequelize.transaction();
  
  try {
    const { id } = req.params;

    const report = await GradeBookReport.findByPk(id);
    if (!report) {
      return res.status(404).json({ message: 'Report not found' });
    }

    // Delete the report (cascade will handle subjects and competencies)
    await report.destroy({ transaction });
    
    await transaction.commit();
    return res.status(200).json({ message: 'Report deleted successfully' });
  } catch (error) {
    await transaction.rollback();
    return res.status(500).json({ message: 'Server Error', error: error.message });
  }
};