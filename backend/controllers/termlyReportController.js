// controllers/termlyReportController.js
import TermlyReport from '../models/TermlyReport.js';
import jwt from 'jsonwebtoken';
import { Op } from 'sequelize';
import School from '../models/schoolModel.js';

export const createTermlyReport = async (req, res) => {
  const {
    studentId,
    classId,
    term,
    year,
    attendance,
    extracurricularActivities,
    behaviorAndGrowth,
    subjects,
    competencyArea, // Add these fields
    grade,
  } = req.body;

  if (!studentId || !classId || !term || !year) {
    return res.status(400).json({ error: 'Student ID, Class ID, Term, and Year are required.' });
  }

  try {
    const school = await School.findByPk(req.school_id);
    if (!school) {
      return res.status(404).json({ error: 'School not found' });
    }

    const newReport = await TermlyReport.create({
      studentId,
      classId,
      schoolId: req.school_id,
      term,
      year,
      attendance,
      extracurricularActivities,
      behaviorAndGrowth,
      subjects,
      competencyArea, // Pass these fields
      grade,
    });

    res.status(201).json(newReport);
  } catch (error) {
    console.error('Error creating termly report:', error);
    res.status(500).json({ error: 'Failed to create termly report.' });
  }
};

export const getAllTermlyReports = async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ message: 'Unauthorized access' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const { role, studentIds, school_id } = decoded;

    const { term } = req.query; // Get the term filter from query parameters

    let reports;

    const whereClause = { schoolId: school_id };

    if (term) {
      whereClause.term = term; // Add term filter if provided
    }

    if (role === 'teacher') {
      // Fetch all termly reports for the teacher's school
      reports = await TermlyReport.findAll({ where: whereClause });
    } else if (role === 'parent') {
      if (!studentIds || studentIds.length === 0) {
        return res.status(400).json({ message: 'No linked students found in token' });
      }

      // Fetch reports only for the parent's linked students
      reports = await TermlyReport.findAll({
        where: {
          ...whereClause,
          studentId: { [Op.in]: studentIds },
        },
      });
    } else {
      return res.status(403).json({ message: 'Access denied' });
    }

    return res.status(200).json(reports);
  } catch (error) {
    console.error('Error fetching termly reports:', error);
    return res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update a termly report
export const updateTermlyReport = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedReport = await TermlyReport.update(req.body, { where: { id }, returning: true });
    if (!updatedReport[0]) return res.status(404).json({ message: 'Report not found' });
    res.status(200).json(updatedReport[1][0]);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update report', error: error.message });
  }
};

// Delete a termly report
export const deleteTermlyReport = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await TermlyReport.destroy({ where: { id } });
    if (!deleted) return res.status(404).json({ message: 'Report not found' });
    res.status(200).json({ message: 'Report deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete report', error: error.message });
  }
};

