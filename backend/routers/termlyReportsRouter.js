import express from 'express';
import {
  createTermlyReport,
  getAllTermlyReports,
  updateTermlyReport,
  deleteTermlyReport,
} from '../controllers/termlyReportController.js';
import auth from '../middleware/auth.js';

const router = express.Router();

router.post('/',auth , createTermlyReport);
router.get('/',auth , getAllTermlyReports);
router.put('/:id',auth , updateTermlyReport);
router.delete('/:id',auth , deleteTermlyReport);

export default router;

