// formative teachers assessment router

import express from 'express';
import {
  createAssessment,
  getAllFormativeAssessments,
  getAssessmentById,
  updateAssessment,
  deleteAssessment,
} from '../controllers/teacherFormativeAssessmentController.js';
import auth, { ensureParentAccessToStudent } from '../middleware/auth.js';

const router = express.Router();

router.post('/',auth, createAssessment);
router.get('/',auth, getAllFormativeAssessments); 
router.get('/:id',auth , ensureParentAccessToStudent, getAssessmentById);
router.put('/:id',auth , updateAssessment);
router.delete('/:id',auth , deleteAssessment);

export default router;
