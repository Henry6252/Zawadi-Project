import { DataTypes } from 'sequelize';
import config from '../config.js';

const { sequelize } = config;

const CBCCurriculumStructure = sequelize.define('cbc_curriculum_structure', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  grade: {
    type: DataTypes.STRING(50),
    allowNull: false,
  },
  subject: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  strand: {
    type: DataTypes.STRING(200),
    allowNull: false,
  },
  sub_strand: {
    type: DataTypes.STRING(200),
    allowNull: true,
  },
  learning_outcomes: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  suggested_activities: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  assessment_rubrics: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  created_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
}, {
  tableName: 'cbc_curriculum_structure',
  timestamps: false,
});

export default CBCCurriculumStructure;