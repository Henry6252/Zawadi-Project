import express from 'express';
import {
  createFormativeAssessment,
  createSummativeAssessment,
  getAllFormativeAssessments,
  getAllSummativeAssessments,
  updateAssessment,
  deleteAssessment,
  getAssessmentById
} from '../controllers/enteredMarksControllers.js';
import auth from '../middleware/auth.js';

const router = express.Router();

// Formative Assessments
router.post('/formative', auth, createFormativeAssessment);
router.get('/formative', auth, getAllFormativeAssessments);

// Summative Assessments
router.post('/summative', auth, createSummativeAssessment);
router.get('/summative', auth, getAllSummativeAssessments);

// Generic Assessment operations (works for both types)
router.get('/:id', auth, getAssessmentById);
router.put('/:id', auth, updateAssessment);
router.delete('/:id', auth, deleteAssessment);

export default router;