// routers/parentAnnouncementRouter.js
import express from 'express';
import {
  createParentAnnouncement,
  getTeacherParentAnnouncements,
  getParentAnnouncements,
  getParentAnnouncementById,
  updateParentAnnouncement,
  deleteParentAnnouncement,
  markAnnouncementAsRead
} from '../controllers/parentAnnouncementController.js';
import auth from '../middleware/auth.js';

const router = express.Router();

// Routes for teachers
router.post('/', auth, createParentAnnouncement);
router.get('/teacher', auth, getTeacherParentAnnouncements);
router.put('/:id', auth, updateParentAnnouncement);
router.delete('/:id', auth, deleteParentAnnouncement);

// Routes for parents
router.get('/parent', auth, getParentAnnouncements);
router.put('/:id/read', auth, markAnnouncementAsRead);

// Common routes
router.get('/:id', auth, getParentAnnouncementById);

export default router;