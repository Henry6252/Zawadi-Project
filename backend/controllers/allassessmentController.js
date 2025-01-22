
import Assessment from '../models/allassessmentModel.js';

export const createAssessment = async (req, res) => {
  try {
    const { date, type, competency, student_id, teacher_id, rubric_level, rubric_comments } = req.body;

    // Create the assessment with rubric details
    const assessment = await Assessment.create({
      date,
      type,
      competency,
      student_id,
      teacher_id,
      rubric_level,
      rubric_comments,
    });

    res.status(201).json({ message: 'Assessment created successfully', assessment });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to create assessment' });
  }
};


export const getAllAssessments = async (req, res) => {
  try {
    const whereClause = { school_id: req.school_id };

    if (req.user.role === 'parent') {
      // Check if `student_id` is provided in the query
      if (req.query.student_id) {
        const studentId = parseInt(req.query.student_id, 10);

        // Ensure parent has access to the student
        if (!req.user.studentIds.includes(studentId)) {
          return res.status(403).json({ error: 'Access denied. You are not linked to this student.' });
        }

        whereClause.student_id = studentId; // Filter by the specific student
      } else {
        // If no student_id is provided, filter by all linked student IDs
        whereClause.student_id = req.user.studentIds;
      }
    } else if (req.query.student_id) {
      whereClause.student_id = req.query.student_id; // General case for filtering by student_id
    }

    // Fetch assessments with the applied filter
    const assessments = await Assessment.findAll({ where: whereClause });

    res.status(200).json(assessments);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch assessments' });
  }
};


//update

export const updateAssessment = async (req, res) => {
  try {
    const { id } = req.params;
    const { date, type, competency, student_id, teacher_id, rubric_level, rubric_comments } = req.body;

    const assessment = await Assessment.findByPk(id);

    if (!assessment) {
      return res.status(404).json({ error: 'Assessment not found' });
    }

    // Update the assessment
    await assessment.update({
      date,
      type,
      competency,
      student_id,
      teacher_id,
      rubric_level,
      rubric_comments,
    });

    res.status(200).json({ message: 'Assessment updated successfully', assessment });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to update assessment' });
  }
};


//delete
export const deleteAssessment = async (req, res) => {
  try {
    const { id } = req.params;

    const assessment = await Assessment.findByPk(id);

    if (!assessment) {
      return res.status(404).json({ error: 'Assessment not found' });
    }

    // Delete the assessment
    await assessment.destroy();

    res.status(200).json({ message: 'Assessment deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to delete assessment' });
  }
};


