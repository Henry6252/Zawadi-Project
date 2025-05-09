// models/parentAnnouncementModel.js
import { DataTypes } from 'sequelize';
import config from '../config.js';
import School from './schoolModel.js';
import Student from './studentModel.js';
import Class from './classModel.js';
import Teacher from './teachersModel.js';

const { sequelize } = config;

const ParentAnnouncement = sequelize.define('ParentAnnouncement', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  announcement: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  class_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'Classes',
      key: 'id',
    },
  },
  student_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'students',
      key: 'id',
    },
  },
  parent_id: {
    type: DataTypes.INTEGER,
    allowNull: true, // Can be null if parent not yet linked
    references: {
      model: 'parents',
      key: 'id',
    },
  },
  teacher_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'teachers',
      key: 'id',
    },
  },
  read_status: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  school_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: School,
      key: 'id',
    },
  },
}, {
  timestamps: true,
  tableName: 'parent_announcements',
});

// Define associations
ParentAnnouncement.belongsTo(School, { foreignKey: 'school_id' });
ParentAnnouncement.belongsTo(Student, { foreignKey: 'student_id' });
ParentAnnouncement.belongsTo(Class, { foreignKey: 'class_id' });
ParentAnnouncement.belongsTo(Teacher, { foreignKey: 'teacher_id' });

export default ParentAnnouncement;