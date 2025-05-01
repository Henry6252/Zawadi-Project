// controllers/userController.js
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import config from '../config.js';
import User from '../models/userModel.js';
import School from '../models/schoolModel.js';
import Student from '../models/studentModel.js';
import ParentStudent from '../models/parentStudentModel.js';


const { jwtSecret } = config;

 
// Register Super-admin
export const registerSuperAdmin = async (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      username,
      email,
      password: hashedPassword,
      role: 'super-admin',
    });
    res.status(201).json({ message: 'Super-admin registered successfully', userId: user.id });
  } catch (error) {
    res.status(500).json({ error: 'Super-admin registration failed', details: error.message });
  }
};


//login
export const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  try {
    const user = await User.findOne({ where: { email } });

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Invalid password' });
    }

    let studentIds = [];
    if (user.role === 'parent') {
      const students = await Student.findAll({ where: { parentId: user.id } });
      studentIds = students.map(student => student.id);
    }

    const tokenPayload = { 
      userId: user.id, 
      role: user.role, 
      school_id: user.school_id,
      studentIds
    };

    //explains expiry of token

    const token = jwt.sign(tokenPayload, jwtSecret, { expiresIn: '30d' });

    res.status(200).json({ message: 'Login successful', token, role: user.role });
  } catch (error) {
    res.status(500).json({ error: 'Login failed', details: error.message });
  }
};


// Create Admin by Super-admin
export const createAdmin = async (req, res) => {
  const { username, email, password, school_id } = req.body;

  if (!username || !email || !password || !school_id) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  try {
    // Ensure the school exists
    const school = await School.findByPk(school_id);
    if (!school) {
      return res.status(404).json({ error: 'School not found' });
    }

    // Hash the password before saving
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create the admin user
    const admin = await User.create({
      username,
      email,
      password: hashedPassword,
      school_id,
      role: 'admin',
    });

    res.status(201).json({
      message: 'Admin created successfully',
      admin: {
        id: admin.id,
        username: admin.username,
        email: admin.email,
        school_id: admin.school_id,
        role: admin.role,
      },
    });
  } catch (error) {
    res.status(500).json({ error: 'Error creating admin', details: error.message });
  }
};



// Create Teacher by Admin
export const createTeacher = async (req, res) => {
  const { username, email, password, school_id } = req.body;

  if (!username || !email || !password || !school_id) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      username,
      email,
      password: hashedPassword,
      role: 'teacher',
      school_id,
    });
    res.status(201).json({ message: 'Teacher created successfully', userId: user.id });
  } catch (error) {
    res.status(500).json({ error: 'Teacher creation failed', details: error.message });
  }
};



//Parents Linked to students
// Fetch Linked Students for a Parent
export const getParentStudents = async (req, res) => {
  const parentId = req.user.id; // Assuming the parent ID is available from the token

  try {
    const students = await Student.findAll({ where: { parentId } });
    res.status(200).json(students);
  } catch (error) {
    console.error('Error Details:', error);
    res.status(500).json({ error: 'Failed to retrieve students', details: error.message });
  }
};


// Update the createParent function in userController.js

// Create Parent by Admin
export const createParent = async (req, res) => {
  const { username, email, password, school_id, children } = req.body;

  if (!username || !email || !password || !school_id || !children || !Array.isArray(children) || children.length === 0) {
    return res.status(400).json({ error: 'All fields are required, and children must be a non-empty array of student IDs' });
  }

  try {
    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create the parent user
    const user = await User.create({
      username,
      email,
      password: hashedPassword,
      role: 'parent',
      school_id,
    });

    // Validate that the students exist and are not already linked to a parent
    const studentIds = children.map(child => child.student_id);
    const students = await Student.findAll({
      where: {
        id: studentIds,
        parentId: null // Only get students that don't have a parent assigned
      },
    });

    // Check if all provided students exist and are unassigned
    if (students.length !== studentIds.length) {
      await user.destroy(); // Clean up by deleting the created parent user
      return res.status(404).json({
        error: 'One or more students do not exist or are already assigned to another parent',
      });
    }

    // Link the students to the parent by updating their parentId field
    const updatePromises = students.map(student => 
      student.update({ parentId: user.id })
    );
    
    await Promise.all(updatePromises);

    // Also create entries in the ParentStudent table
    const parentStudentLinks = children.map(child => ({
      parentId: user.id,
      studentId: child.student_id,
    }));

    await ParentStudent.bulkCreate(parentStudentLinks);

    res.status(201).json({ message: 'Parent created successfully', userId: user.id });
  } catch (error) {
    console.error('Error Details:', error);
    res.status(500).json({ error: 'Parent creation failed', details: error.message });
  }
};



// controllers/userController.js

export const getAdminProfile = async (req, res) => {
  const { userId } = req.user;

  try {
    const user = await User.findByPk(userId, {
      include: [{ model: School, attributes: ['name'] }]
    });

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.status(200).json({
      username: user.username,
      email: user.email,
      role: user.role,
      schoolName: user.School ? user.School.name : 'No School Assigned'
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch profile details', details: error.message });
  }
};

// Add these functions
export const getTeacherProfile = async (req, res) => {
  const { userId } = req.user;

  try {
    const user = await User.findByPk(userId, {
      include: [{ model: School, attributes: ['name'] }]
    });

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.status(200).json({
      username: user.username,
      email: user.email,
      role: user.role,
      schoolName: user.School ? user.School.name : 'No School Assigned'
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch profile details', details: error.message });
  }
};

// Fetch Parent Profile
export const getParentProfile = async (req, res) => {
  const { userId } = req.user;

  try {
    const user = await User.findByPk(userId, {
      include: [{ model: School, attributes: ['name'] }]
    });

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.status(200).json({
      username: user.username,
      email: user.email,
      role: user.role,
      schoolName: user.School ? user.School.name : 'No School Assigned'
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch profile details', details: error.message });
  }
};

