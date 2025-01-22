import express from 'express';
import { 
  createAssessment, 
  getAllAssessments, 
  updateAssessment, 
  deleteAssessment 
} from '../controllers/allassessmentController.js';
import auth, { ensureParentAccessToStudent } from '../middleware/auth.js';

const router = express.Router();

// Create a new assessment with rubric details (POST)
router.post('/',auth, createAssessment);

// Get all assessments (GET)
router.get('/',auth , getAllAssessments);

// Update an assessment by ID (PUT)
router.put('/:id',auth , ensureParentAccessToStudent, updateAssessment);

// Delete an assessment by ID (DELETE)
router.delete('/:id',auth , deleteAssessment);

export default router;

