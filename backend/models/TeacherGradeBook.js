import { DataTypes } from 'sequelize';
import config from '../config.js';
import School from './schoolModel.js';
import Class from './classModel.js';

const { sequelize } = config;

const TeacherGradeBook = sequelize.define('teachergradebooks', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  studentId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  classId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  schoolId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  term: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  year: {
    type: DataTypes.STRING(4),
    allowNull: false,
  },
  subjectName: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  competencyArea: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  grade: {
    type: DataTypes.STRING(50),
    allowNull: false,                    
  },
  comment: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  performanceSummary: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
}, {
  timestamps: true,
  tableName: 'teachergradebooks',
});

TeacherGradeBook.belongsTo(School, { foreignKey: 'schoolId' });
TeacherGradeBook.belongsTo(Class, { foreignKey: 'classId' });

export default TeacherGradeBook;
