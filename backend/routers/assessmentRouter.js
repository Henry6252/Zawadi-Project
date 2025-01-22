//teachers assessment router

import express from 'express';
import {
  createAssessment,
  getAllAssessments,
  getAssessmentById,
  updateAssessment,
  deleteAssessment,
} from '../controllers/assessmentController.js';
import auth from '../middleware/auth.js';

const router = express.Router();


router.post('/',auth, createAssessment);
router.get('/',auth, getAllAssessments); 
router.get('/:id',auth , getAssessmentById);
router.put('/:id',auth , updateAssessment);
router.delete('/:id',auth , deleteAssessment);

export default router;
