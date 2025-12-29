import { DataTypes } from 'sequelize';
import config from '../config.js';

const { sequelize } = config;

const CBCSchemeWeek = sequelize.define('cbc_scheme_week', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  scheme_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  week_number: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  strand: {
    type: DataTypes.STRING(200),
    allowNull: true,
  },
  sub_strand: {
    type: DataTypes.STRING(200),
    allowNull: true,
  },
  learning_outcomes: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  learning_activities: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  assessment_methods: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  teacher_notes: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  resources: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  created_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  updated_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
}, {
  tableName: 'cbc_scheme_weeks',
  timestamps: false,
});

export default CBCSchemeWeek;
