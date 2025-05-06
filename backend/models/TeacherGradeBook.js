// GradeBookReport.js
import { DataTypes } from 'sequelize';
import config from '../config.js';
import School from './schoolModel.js';
import Class from './classModel.js';

const { sequelize } = config;

// Main GradeBook Report model
const GradeBookReport = sequelize.define('gradebook_reports', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  studentId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'student_id'
  },
  classId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'class_id'
  },
  schoolId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'school_id'
  },
  term: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  year: {
    type: DataTypes.STRING(4),
    allowNull: false,
  },
  performanceSummary: {
    type: DataTypes.TEXT,
    allowNull: true,
    field: 'performance_summary'
  },
}, {
  timestamps: true,
  underscored: true,
  tableName: 'gradebook_reports',
});

// Subject model
const GradeBookSubject = sequelize.define('gradebook_subjects', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  reportId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'report_id'
  },
  subjectName: {
    type: DataTypes.STRING(255),
    allowNull: false,
    field: 'subject_name'
  },
}, {
  timestamps: true,
  underscored: true,
  tableName: 'gradebook_subjects',
});

// Competency model
const GradeBookCompetency = sequelize.define('gradebook_competencies', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  subjectId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'subject_id'
  },
  competencyArea: {
    type: DataTypes.STRING(255),
    allowNull: false,
    field: 'competency_area'
  },
  grade: {
    type: DataTypes.STRING(50),
    allowNull: false,
  },
  comment: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
}, {
  timestamps: true,
  underscored: true,
  tableName: 'gradebook_competencies',
});

// Set up relationships
GradeBookReport.belongsTo(School, { foreignKey: 'schoolId' });
GradeBookReport.belongsTo(Class, { foreignKey: 'classId' });

GradeBookReport.hasMany(GradeBookSubject, { foreignKey: 'reportId', as: 'subjects', onDelete: 'CASCADE' });
GradeBookSubject.belongsTo(GradeBookReport, { foreignKey: 'reportId' });

GradeBookSubject.hasMany(GradeBookCompetency, { foreignKey: 'subjectId', as: 'competencies', onDelete: 'CASCADE' });
GradeBookCompetency.belongsTo(GradeBookSubject, { foreignKey: 'subjectId' });

export { GradeBookReport, GradeBookSubject, GradeBookCompetency };