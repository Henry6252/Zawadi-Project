import School from '../models/schoolModel.js';
import TeacherGradeBook from '../models/TeacherGradeBook.js';
import jwt from 'jsonwebtoken';

export const createGradeBookEntries = async (req, res) => {
  try {
    const { details, subjects, performanceSummary } = req.body;

    if (!details || !Array.isArray(subjects) || subjects.length === 0) {
      return res.status(400).json({ message: 'Invalid or empty data' });
    }

    const { classId, studentId, term, year } = details;

    if (!classId || !studentId || !term || !year) {
      return res.status(400).json({ message: 'Missing required fields in details' });
    }

    const school = await School.findByPk(req.school_id);
    if (!school) {
      return res.status(404).json({ error: 'School not found' });
    }

    const formattedEntries = [];
    for (const subject of subjects) {
      const { name: subjectName, competencies } = subject;

      if (!subjectName || !Array.isArray(competencies) || competencies.length === 0) {
        return res.status(400).json({ message: 'Invalid subject data' });
      }

      for (const competency of competencies) {
        const { area: competencyArea, grade, comment } = competency;

        if (!competencyArea || !grade) {
          return res.status(400).json({ message: 'Invalid competency data' });
        }

        formattedEntries.push({
          classId,
          studentId,
          term,
          year,
          subjectName,
          competencyArea,
          grade,
          comment,
          schoolId: req.school_id,
          performanceSummary: performanceSummary || null, // Optional field
        });
      }
    }

    const newEntries = await TeacherGradeBook.bulkCreate(formattedEntries);
    return res.status(201).json(newEntries);
  } catch (error) {
    return res.status(500).json({ error: 'Internal Server Error', details: error.message });
  }
};


export const getGradeBookEntries = async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ message: 'Unauthorized access' });
    }
  
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const { role, studentIds, school_id } = decoded;

    let entries;
    if (role === 'teacher') {
      entries = await TeacherGradeBook.findAll({ where: { schoolId: school_id } });
    } else if (role === 'parent') {
      if (!studentIds || studentIds.length === 0) {
        return res.status(400).json({ message: 'No linked students found in token' });
      }
      entries = await TeacherGradeBook.findAll({
        where: {                     
          studentId: studentIds, // Use array to filter for all linked students
          schoolId: school_id,  // Ensure the school ID matches
        },
      });
    } else {
      return res.status(403).json({ message: 'Access denied' });
    }

    return res.status(200).json(entries);
  } catch (error) {
    return res.status(500).json({ message: 'Server Error', error: error.message });
  }
};


export const deleteGradeBookEntry = async (req, res) => {
  try {
    const { id } = req.params;

    const entry = await TeacherGradeBook.findByPk(id);
    if (!entry) {
      return res.status(404).json({ message: 'Entry not found' });
    }

    await entry.destroy();
    return res.status(200).json({ message: 'Entry deleted successfully' });
  } catch (error) {
    return res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

