// controllers/parentAnnouncementController.js
import ParentAnnouncement from '../models/parentAnnouncementModel.js';
import Student from '../models/studentModel.js';
import Class from '../models/classModel.js';
import School from '../models/schoolModel.js';
import Teacher from '../models/teachersModel.js';
import { Op } from 'sequelize';

// Create a new parent announcement
export const createParentAnnouncement = async (req, res) => {
  const { class_id, student_id, announcement } = req.body;

  if (!class_id || !student_id || !announcement) {
    return res.status(400).json({ error: 'Class, student, and announcement message are required' });
  }

  try {
    // Verify the school exists
    const school = await School.findByPk(req.school_id);
    if (!school) {
      return res.status(404).json({ error: 'School not found' });
    }

    // Verify the class exists and belongs to the school
    const classRecord = await Class.findOne({
      where: {
        id: class_id,
        school_id: req.school_id
      }
    });
    if (!classRecord) {
      return res.status(404).json({ error: 'Class not found or does not belong to this school' });
    }

    // Verify the student exists, belongs to the school, and is in the specified class
    const student = await Student.findOne({
      where: {
        id: student_id,
        school_id: req.school_id,
        class_id: class_id
      }
    });
    if (!student) {
      return res.status(404).json({ error: 'Student not found, does not belong to this school, or is not in the specified class' });
    }

    // Get parent_id if available
    const parent_id = student.parent_id || null;

    // Get teacher_id from authenticated user (assuming teacher's ID is stored in req.teacher_id)
    const teacher_id = req.teacher_id || req.user_id; // Use appropriate field based on your auth middleware

    // Create the announcement
    const newAnnouncement = await ParentAnnouncement.create({
      announcement,
      class_id,
      student_id,
      parent_id,
      teacher_id,
      school_id: req.school_id,
      read_status: false
    });

    res.status(201).json(newAnnouncement);
  } catch (error) {
    console.error('Error creating parent announcement:', error);
    res.status(500).json({ error: error.message });
  }
};

// Get all parent announcements for a teacher
export const getTeacherParentAnnouncements = async (req, res) => {
  try {
    // Get teacher_id from authenticated user
    const teacher_id = req.teacher_id || req.user_id; // Use appropriate field

    const announcements = await ParentAnnouncement.findAll({
      where: {
        teacher_id,
        school_id: req.school_id
      },
      include: [
        {
          model: Student,
          attributes: ['id', 'name']
        },
        {
          model: Class,
          attributes: ['id', 'grade']
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    res.status(200).json(announcements);
  } catch (error) {
    console.error('Error retrieving parent announcements:', error);
    res.status(500).json({ error: error.message });
  }
};

// Get all parent announcements for a specific parent
export const getParentAnnouncements = async (req, res) => {
  try {
    // Get parent_id from authenticated user or from request query
    const parent_id = req.parent_id || req.query.parent_id;

    if (!parent_id) {
      return res.status(400).json({ error: 'Parent ID is required' });
    }

    const announcements = await ParentAnnouncement.findAll({
      where: {
        parent_id,
        school_id: req.school_id
      },
      include: [
        {
          model: Student,
          attributes: ['id', 'name']
        },
        {
          model: Teacher,
          attributes: ['id', 'name']
        },
        {
          model: Class,
          attributes: ['id', 'grade']
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    res.status(200).json(announcements);
  } catch (error) {
    console.error('Error retrieving parent announcements:', error);
    res.status(500).json({ error: error.message });
  }
};

// Get announcement by ID
export const getParentAnnouncementById = async (req, res) => {
  try {
    const announcement = await ParentAnnouncement.findOne({
      where: {
        id: req.params.id,
        school_id: req.school_id
      },
      include: [
        {
          model: Student,
          attributes: ['id', 'name']
        },
        {
          model: Teacher,
          attributes: ['id', 'name']
        },
        {
          model: Class,
          attributes: ['id', 'grade']
        }
      ]
    });

    if (!announcement) {
      return res.status(404).json({ error: 'Announcement not found' });
    }

    res.status(200).json(announcement);
  } catch (error) {
    console.error('Error retrieving parent announcement:', error);
    res.status(500).json({ error: error.message });
  }
};

// Update announcement
export const updateParentAnnouncement = async (req, res) => {
  const { announcement } = req.body;

  try {
    const existingAnnouncement = await ParentAnnouncement.findOne({
      where: {
        id: req.params.id,
        teacher_id: req.teacher_id || req.user_id,
        school_id: req.school_id
      }
    });

    if (!existingAnnouncement) {
      return res.status(404).json({ error: 'Announcement not found or you do not have permission to edit it' });
    }

    // Update the announcement
    existingAnnouncement.announcement = announcement || existingAnnouncement.announcement;
    await existingAnnouncement.save();

    res.status(200).json(existingAnnouncement);
  } catch (error) {
    console.error('Error updating parent announcement:', error);
    res.status(500).json({ error: error.message });
  }
};

// Delete announcement
export const deleteParentAnnouncement = async (req, res) => {
  try {
    const announcement = await ParentAnnouncement.findOne({
      where: {
        id: req.params.id,
        teacher_id: req.teacher_id || req.user_id,
        school_id: req.school_id
      }
    });

    if (!announcement) {
      return res.status(404).json({ error: 'Announcement not found or you do not have permission to delete it' });
    }

    await announcement.destroy();
    res.status(204).json({ message: 'Announcement deleted successfully' });
  } catch (error) {
    console.error('Error deleting parent announcement:', error);
    res.status(500).json({ error: error.message });
  }
};

// Mark announcement as read
export const markAnnouncementAsRead = async (req, res) => {
  try {
    const announcement = await ParentAnnouncement.findOne({
      where: {
        id: req.params.id,
        parent_id: req.parent_id || req.user_id,
        school_id: req.school_id
      }
    });

    if (!announcement) {
      return res.status(404).json({ error: 'Announcement not found or you do not have permission to mark it as read' });
    }

    announcement.read_status = true;
    await announcement.save();

    res.status(200).json(announcement);
  } catch (error) {
    console.error('Error marking announcement as read:', error);
    res.status(500).json({ error: error.message });
  }
};