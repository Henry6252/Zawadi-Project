import express from 'express';
import {
  createGradeBookEntries,
  getGradeBookEntries,
  deleteGradeBookEntry,
} from '../controllers/teacherGradeBookController.js';
import auth from '../middleware/auth.js';

const router = express.Router();

router.post('/',auth , createGradeBookEntries);
router.get('/',auth , getGradeBookEntries);
router.delete('/:id',auth , deleteGradeBookEntry);

export default router;

