import jwt from 'jsonwebtoken';
import config from '../config.js';

const { jwtSecret } = config;

const auth = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');

  if (!token) {
    return res.status(401).json({ message: 'No token, authorization denied' });
  }

  try {
    console.log('Token received:', token); // Debugging line
    const decoded = jwt.verify(token, jwtSecret);
    console.log('Decoded payload:', decoded); // Debugging line

    req.user = decoded;
    req.school_id = decoded.school_id;
    req.studentIds = decoded.studentIds;
    next();
  } catch (error) {
    console.error('Token verification failed:', error.message); // Debugging line
    res.status(401).json({ message: 'Token is not valid', details: error.message });
  }
};


export const ensureParentAccessToStudent = async (req, res, next) => {
  const parentId = req.user.userId;
  const studentId = parseInt(req.query.student_id || req.params.studentId, 10);

  if (req.user.role === 'parent') {
    if (!req.user.studentIds.includes(studentId)) {
      return res.status(403).json({ error: 'Access denied. You are not linked to this student.' });
    }
  }

  // Proceed if the parent has access or role is not 'parent'
  next();
};


export default auth;

