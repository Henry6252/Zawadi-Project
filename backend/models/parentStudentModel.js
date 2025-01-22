// models/parentStudentModel.js
import { Sequelize, DataTypes } from 'sequelize';
import config from '../config.js';
import User from './userModel.js';
import Student from './studentModel.js';

const sequelize = config.sequelize;

const ParentStudent = sequelize.define('ParentStudent', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  parentId: {
    type: DataTypes.INTEGER,
    references: {
      model: User,
      key: 'id',
    },
  },
  studentId: {
    type: DataTypes.INTEGER,
    references: {
      model: Student,
      key: 'id',
    },
  },
}, {
  timestamps: true,
});

User.belongsToMany(Student, { through: ParentStudent, foreignKey: 'parentId' });
Student.belongsToMany(User, { through: ParentStudent, foreignKey: 'studentId' });

export default ParentStudent;
