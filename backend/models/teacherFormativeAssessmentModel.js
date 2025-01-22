// fomative assessmentModel.js
import { DataTypes } from 'sequelize';
import config from '../config.js';
import School from './schoolModel.js';
import Teacher from './teachersModel.js';
import Class from './classModel.js';
import Student from './studentModel.js';

const { sequelize } = config;
const Assessment = sequelize.define('Teacher-Formative-Assessment', {
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    dueDate: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    subject: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    classId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Class,
        key: 'id',
      },
    },
    teacherId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Teacher,
        key: 'id',
      },
    },
    schoolId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: School,
        key: 'id',
      },
    },
    duration: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    totalMarks: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    studentId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Student,
        key: 'id',
      },
    },
    assessmentType: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    learningOutcomes: {
      type: DataTypes.TEXT,
      allowNull: true,
      comment: 'Comma-separated learning outcomes',
    },
    weightage: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    rubric: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  });
  
  Assessment.belongsTo(Class, { foreignKey: 'classId' });
  Assessment.belongsTo(Teacher, { foreignKey: 'teacherId' });
  Assessment.belongsTo(School, { foreignKey: 'schoolId' });
  Assessment.belongsTo(Student, { foreignKey: 'studentId' });
  
  export default Assessment;
  