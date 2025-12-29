import express from 'express';
import CBCScheme from '../models/cbcSchemeModel.js';
import CBCSchemeWeek from '../models/cbcSchemeWeekModel.js';
import CBCCurriculumStructure from '../models/cbcCurriculumStructureModel.js';
import auth from '../middleware/auth.js';

const router = express.Router();

// Define associations
CBCScheme.hasMany(CBCSchemeWeek, { foreignKey: 'scheme_id', as: 'weeks' });
CBCSchemeWeek.belongsTo(CBCScheme, { foreignKey: 'scheme_id' });

// Get all schemes for a teacher
router.get('/teacher/:teacherId', auth, async (req, res) => {
  try {
    const { teacherId } = req.params;
    
    const schemes = await CBCScheme.findAll({
      where: { 
        teacher_id: teacherId,
        school_id: req.school_id 
      },
      include: [{
        model: CBCSchemeWeek,
        as: 'weeks'
      }],
      order: [['created_at', 'DESC']]
    });

    res.json(schemes);
  } catch (error) {
    console.error('Error fetching schemes:', error);
    res.status(500).json({ error: 'Failed to fetch schemes' });
  }
});

// Get a single scheme by ID
router.get('/:id', auth, async (req, res) => {
  try {
    const { id } = req.params;
    
    const scheme = await CBCScheme.findOne({
      where: { 
        id,
        school_id: req.school_id 
      },
      include: [{
        model: CBCSchemeWeek,
        as: 'weeks',
        order: [['week_number', 'ASC']]
      }]
    });

    if (!scheme) {
      return res.status(404).json({ error: 'Scheme not found' });
    }

    res.json(scheme);
  } catch (error) {
    console.error('Error fetching scheme:', error);
    res.status(500).json({ error: 'Failed to fetch scheme' });
  }
});

// Create a new scheme
router.post('/', auth, async (req, res) => {
  try {
    const { teacher_id, grade, subject, term, academic_year, weeks } = req.body;

    // Create the scheme
    const scheme = await CBCScheme.create({
      school_id: req.school_id,
      teacher_id,
      grade,
      subject,
      term,
      academic_year,
      status: 'Draft'
    });

    // Create weeks if provided
    if (weeks && weeks.length > 0) {
      const weekData = weeks.map(week => ({
        scheme_id: scheme.id,
        week_number: week.week,
        strand: week.strand,
        sub_strand: week.subStrand,
        learning_outcomes: week.learningOutcomes,
        learning_activities: week.activities,
        assessment_methods: week.assessment,
        teacher_notes: week.notes,
        resources: week.resources || ''
      }));

      await CBCSchemeWeek.bulkCreate(weekData);
    }

    // Fetch the complete scheme with weeks
    const completeScheme = await CBCScheme.findOne({
      where: { id: scheme.id },
      include: [{
        model: CBCSchemeWeek,
        as: 'weeks',
        order: [['week_number', 'ASC']]
      }]
    });

    res.status(201).json(completeScheme);
  } catch (error) {
    console.error('Error creating scheme:', error);
    res.status(500).json({ error: 'Failed to create scheme' });
  }
});

// Update a scheme
router.put('/:id', auth, async (req, res) => {
  try {
    const { id } = req.params;
    const { grade, subject, term, academic_year, weeks } = req.body;

    // Find the scheme
    const scheme = await CBCScheme.findOne({
      where: { 
        id,
        school_id: req.school_id 
      }
    });

    if (!scheme) {
      return res.status(404).json({ error: 'Scheme not found' });
    }

    // Update scheme details
    await scheme.update({
      grade,
      subject,
      term,
      academic_year,
      updated_at: new Date()
    });

    // Delete existing weeks
    await CBCSchemeWeek.destroy({ where: { scheme_id: id } });

    // Create new weeks
    if (weeks && weeks.length > 0) {
      const weekData = weeks.map(week => ({
        scheme_id: id,
        week_number: week.week,
        strand: week.strand,
        sub_strand: week.subStrand,
        learning_outcomes: week.learningOutcomes,
        learning_activities: week.activities,
        assessment_methods: week.assessment,
        teacher_notes: week.notes,
        resources: week.resources || ''
      }));

      await CBCSchemeWeek.bulkCreate(weekData);
    }

    // Fetch the updated scheme
    const updatedScheme = await CBCScheme.findOne({
      where: { id },
      include: [{
        model: CBCSchemeWeek,
        as: 'weeks',
        order: [['week_number', 'ASC']]
      }]
    });

    res.json(updatedScheme);
  } catch (error) {
    console.error('Error updating scheme:', error);
    res.status(500).json({ error: 'Failed to update scheme' });
  }
});

// Submit scheme for approval
router.put('/:id/submit', auth, async (req, res) => {
  try {
    const { id } = req.params;

    const scheme = await CBCScheme.findOne({
      where: { 
        id,
        school_id: req.school_id 
      }
    });

    if (!scheme) {
      return res.status(404).json({ error: 'Scheme not found' });
    }

    await scheme.update({
      status: 'Submitted',
      submitted_at: new Date(),
      updated_at: new Date()
    });

    res.json({ message: 'Scheme submitted successfully', scheme });
  } catch (error) {
    console.error('Error submitting scheme:', error);
    res.status(500).json({ error: 'Failed to submit scheme' });
  }
});

// Approve scheme (admin only)
router.put('/:id/approve', auth, async (req, res) => {
  try {
    const { id } = req.params;

    const scheme = await CBCScheme.findOne({
      where: { 
        id,
        school_id: req.school_id 
      }
    });

    if (!scheme) {
      return res.status(404).json({ error: 'Scheme not found' });
    }

    await scheme.update({
      status: 'Approved',
      approved_at: new Date(),
      approved_by: req.user.userId,
      updated_at: new Date()
    });

    res.json({ message: 'Scheme approved successfully', scheme });
  } catch (error) {
    console.error('Error approving scheme:', error);
    res.status(500).json({ error: 'Failed to approve scheme' });
  }
});

// Reject scheme (admin only)
router.put('/:id/reject', auth, async (req, res) => {
  try {
    const { id } = req.params;
    const { reason } = req.body;

    const scheme = await CBCScheme.findOne({
      where: { 
        id,
        school_id: req.school_id 
      }
    });

    if (!scheme) {
      return res.status(404).json({ error: 'Scheme not found' });
    }

    await scheme.update({
      status: 'Rejected',
      rejection_reason: reason,
      updated_at: new Date()
    });

    res.json({ message: 'Scheme rejected', scheme });
  } catch (error) {
    console.error('Error rejecting scheme:', error);
    res.status(500).json({ error: 'Failed to reject scheme' });
  }
});

// Delete a scheme
router.delete('/:id', auth, async (req, res) => {
  try {
    const { id } = req.params;

    const scheme = await CBCScheme.findOne({
      where: { 
        id,
        school_id: req.school_id 
      }
    });

    if (!scheme) {
      return res.status(404).json({ error: 'Scheme not found' });
    }

    // Delete weeks (cascade will handle this, but being explicit)
    await CBCSchemeWeek.destroy({ where: { scheme_id: id } });
    
    // Delete scheme
    await scheme.destroy();

    res.json({ message: 'Scheme deleted successfully' });
  } catch (error) {
    console.error('Error deleting scheme:', error);
    res.status(500).json({ error: 'Failed to delete scheme' });
  }
});

// Get curriculum structure (reference data)
router.get('/curriculum-structure/:grade/:subject', auth, async (req, res) => {
  try {
    const { grade, subject } = req.params;

    const structure = await CBCCurriculumStructure.findAll({
      where: { grade, subject },
      order: [['strand', 'ASC'], ['sub_strand', 'ASC']]
    });

    res.json(structure);
  } catch (error) {
    console.error('Error fetching curriculum structure:', error);
    res.status(500).json({ error: 'Failed to fetch curriculum structure' });
  }
});

// Auto-generate scheme based on curriculum structure
router.post('/auto-generate', auth, async (req, res) => {
  try {
    const { teacher_id, grade, subject, term, academic_year } = req.body;

    // Fetch curriculum structure
    const structure = await CBCCurriculumStructure.findAll({
      where: { grade, subject },
      order: [['strand', 'ASC'], ['sub_strand', 'ASC']]
    });

    if (structure.length === 0) {
      return res.status(404).json({ error: 'No curriculum structure found for this grade and subject' });
    }

    // Generate weeks from structure (distribute across 14 weeks)
    const weeks = structure.slice(0, 14).map((item, index) => ({
      week: index + 1,
      strand: item.strand,
      subStrand: item.sub_strand,
      learningOutcomes: item.learning_outcomes || '',
      activities: item.suggested_activities || '',
      assessment: item.assessment_rubrics || 'Observation, Oral questions, Written exercises',
      notes: '',
      resources: ''
    }));

    res.json({ weeks });
  } catch (error) {
    console.error('Error auto-generating scheme:', error);
    res.status(500).json({ error: 'Failed to auto-generate scheme' });
  }
});

export default router;