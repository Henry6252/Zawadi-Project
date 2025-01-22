import express from 'express';
import {
  createAssessment,
  getAllSummativeAssessments,
  getAssessmentById,
  updateAssessment,
  deleteAssessment,
} from '../controllers/teacherSummativeAssessmentController.js';
import auth, { ensureParentAccessToStudent } from '../middleware/auth.js';

const router = express.Router();

router.post('/', auth, createAssessment);
router.get('/', auth, getAllSummativeAssessments); // Teachers, super-admin, and parents access
router.get('/:id', auth, ensureParentAccessToStudent, getAssessmentById); // Parent-specific access check
router.put('/:id', auth, updateAssessment);
router.delete('/:id', auth, deleteAssessment);

// router.get('/teacher-fetch-summative', auth, getTeacherAllSummativeAssessments);

export default router;
