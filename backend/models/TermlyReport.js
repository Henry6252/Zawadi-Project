import { DataTypes } from 'sequelize';
import config from '../config.js';
import School from './schoolModel.js';
import Class from './classModel.js';

const { sequelize } = config;

const TermlyReport = sequelize.define('TermlyReport', {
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
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  attendance: {
    type: DataTypes.JSON,
    allowNull: true,
  },
  extracurricularActivities: {
    type: DataTypes.JSON, 
    allowNull: true,
  },
  behaviorAndGrowth: {
    type: DataTypes.JSON,
    allowNull: true,
  },
  subjects: {
    type: DataTypes.JSON,
    allowNull: true,
  },
  competencyArea: {
    type: DataTypes.JSON,
    allowNull: true, // Set to true if this field is optional
  },
  grade: {
    type: DataTypes.JSON,
    allowNull: true, // Set to true if this field is optional
  },
}, {
  tableName: 'termly_reports',
  timestamps: true,
});


TermlyReport.belongsTo(School, { foreignKey: 'schoolId' });
TermlyReport.belongsTo(Class, { foreignKey: 'classId' });

export default TermlyReport;
