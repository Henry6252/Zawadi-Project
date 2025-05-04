import FormativeAssessment from '../models/formativeAssessmentModel.js';
import SummativeAssessment from '../models/summativeAssessmentModel.js';
import School from '../models/schoolModel.js';
import Class from '../models/classModel.js';

// Create Formative Assessment
export const createFormativeAssessment = async (req, res) => {
  const { student_id, class_level, admission_number, subject, topic, subtopic, correct_answers, total_answers } = req.body;

  if (!student_id || !class_level || !admission_number || !subject || !topic || !subtopic || correct_answers === undefined || total_answers === undefined) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  try {
    const school = await School.findByPk(req.school_id);
    if (!school) {
      return res.status(404).json({ error: 'School not found' });
    }

    const selectedClass = await Class.findOne({ where: { id: class_level, school_id: req.school_id } });
    if (!selectedClass) {
      return res.status(404).json({ error: 'Class not found in the school' });
    }

    const newFormativeAssessment = await FormativeAssessment.create({
      student_id,
      class_level: selectedClass.id,
      admission_number,
      subject,
      topic,
      subtopic,
      correct_answers,
      total_answers,
      school_id: req.school_id,
      performance_level: getPerformanceLevel(correct_answers, total_answers),
    });
    res.status(201).json(newFormativeAssessment);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create formative assessment', details: error.message });
  }
};

// Create Summative Assessment
export const createSummativeAssessment = async (req, res) => {
  const { student_id, class_level, admission_number, subject, topic, subtopic, correct_answers, total_answers } = req.body;

  if (!student_id || !class_level || !admission_number || !subject || !topic || !subtopic || correct_answers === undefined || total_answers === undefined) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  try {
    const school = await School.findByPk(req.school_id);
    if (!school) {
      return res.status(404).json({ error: 'School not found' });
    }

    const selectedClass = await Class.findOne({ where: { id: class_level, school_id: req.school_id } });
    if (!selectedClass) {
      return res.status(404).json({ error: 'Class not found in the school' });
    }

    const newSummativeAssessment = await SummativeAssessment.create({
      student_id,
      class_level: selectedClass.id,
      admission_number,
      subject,
      topic,
      subtopic,
      correct_answers,
      total_answers,
      school_id: req.school_id,
      performance_level: getPerformanceLevel(correct_answers, total_answers),
    });
    res.status(201).json(newSummativeAssessment);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create summative assessment', details: error.message });
  }
};

// Get All Formative Assessments
export const getAllFormativeAssessments = async (req, res) => {
  try {
    const formativeAssessments = await FormativeAssessment.findAll({ where: { school_id: req.school_id } });
    res.json(formativeAssessments);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve formative assessments', details: error.message });
  }
};

// Get All Summative Assessments
export const getAllSummativeAssessments = async (req, res) => {
  try {
    const summativeAssessments = await SummativeAssessment.findAll({ where: { school_id: req.school_id } });
    res.json(summativeAssessments);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve summative assessments', details: error.message });
  }
};

// UPDATE ASSESSMENT (generic handler for both types)
export const updateAssessment = async (req, res) => {
  const { id } = req.params;
  const { 
    student_id, 
    class_level, 
    admission_number, 
    subject, 
    topic, 
    subtopic, 
    correct_answers, 
    total_answers,
    assessment_type 
  } = req.body;

  if (!student_id || !class_level || !admission_number || !subject || !topic || !subtopic || 
      correct_answers === undefined || total_answers === undefined) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  try {
    const school = await School.findByPk(req.school_id);
    if (!school) {
      return res.status(404).json({ error: 'School not found' });
    }

    const selectedClass = await Class.findOne({ where: { id: class_level, school_id: req.school_id } });
    if (!selectedClass) {
      return res.status(404).json({ error: 'Class not found in the school' });
    }

    // Determine which model to use based on assessment type
    const AssessmentModel = assessment_type === 'Formative' ? FormativeAssessment : SummativeAssessment;
    
    // Find the assessment
    const assessment = await AssessmentModel.findOne({ 
      where: { 
        id, 
        school_id: req.school_id 
      } 
    });

    if (!assessment) {
      return res.status(404).json({ error: 'Assessment not found' });
    }

    // Update the assessment
    const updatedData = {
      student_id,
      class_level: selectedClass.id,
      admission_number,
      subject,
      topic,
      subtopic,
      correct_answers,
      total_answers,
      performance_level: getPerformanceLevel(correct_answers, total_answers)
    };

    await assessment.update(updatedData);
    
    res.json({ message: 'Assessment updated successfully', assessment });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update assessment', details: error.message });
  }
};

// DELETE ASSESSMENT
export const deleteAssessment = async (req, res) => {
  const { id } = req.params;

  try {
    // Try to find and delete from Formative assessments first
    let deleted = await FormativeAssessment.destroy({ 
      where: { 
        id, 
        school_id: req.school_id 
      } 
    });

    // If not found in Formative, try Summative assessments
    if (deleted === 0) {
      deleted = await SummativeAssessment.destroy({ 
        where: { 
          id, 
          school_id: req.school_id 
        } 
      });
    }

    if (deleted === 0) {
      return res.status(404).json({ error: 'Assessment not found' });
    }

    res.json({ message: 'Assessment deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete assessment', details: error.message });
  }
};

// GET ASSESSMENT BY ID
export const getAssessmentById = async (req, res) => {
  const { id } = req.params;

  try {
    // Try to find in Formative assessments first
    let assessment = await FormativeAssessment.findOne({ 
      where: { 
        id, 
        school_id: req.school_id 
      } 
    });

    // If not found in Formative, try Summative assessments
    if (!assessment) {
      assessment = await SummativeAssessment.findOne({ 
        where: { 
          id, 
          school_id: req.school_id 
        } 
      });
    }

    if (!assessment) {
      return res.status(404).json({ error: 'Assessment not found' });
    }

    res.json(assessment);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve assessment', details: error.message });
  }
};

// Utility function to determine performance level
const getPerformanceLevel = (correct_answers, total_answers) => {
  const percentage = (correct_answers / total_answers) * 100;
  if (percentage >= 90) return 'Excellent';
  if (percentage >= 75) return 'Meets Expectation';
  if (percentage >= 50) return 'Average';
  return 'Below Average';
};