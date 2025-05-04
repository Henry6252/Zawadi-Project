import ReportingTime from '../models/reportingTimeModel.js';
import Teacher from '../models/teachersModel.js';

// Create a new report
export const createReport = async (req, res) => {
  try {
    console.log('Request Body:', req.body); // Log the request body for debugging
    
    const { teacherName, arrivalTime, departureTime, session, status, teacherId } = req.body;
    const schoolId = req.user.school_id;  // Extract from token
    
    // Validate required fields
    if (!teacherName || !arrivalTime || !session || !status) {
      return res.status(400).json({ 
        error: 'Missing required fields',
        received: { teacherName, arrivalTime, session, status }
      });
    }
    
    // Create the report
    const report = await ReportingTime.create({
      teacherName,
      arrivalTime,
      departureTime: departureTime || null, // Make departure time optional
      session,
      status,
      teacherId: teacherId || null, // Make teacher ID optional
      schoolId,
    });
    
    res.status(201).json(report);
  } catch (error) {
    console.error('Error creating report:', error);
    res.status(500).json({ error: error.message });
  }
};

// Get all reports
export const getReports = async (req, res) => {
  try {
    const schoolId = req.user.school_id;
    
    const reports = await ReportingTime.findAll({
      where: { schoolId },
      include: [
        {
          model: Teacher,
          attributes: ['id', 'name', 'email']
        }
      ],
      order: [['createdAt', 'DESC']]
    });
    
    res.status(200).json(reports);
  } catch (error) {
    console.error('Error getting reports:', error);
    res.status(500).json({ error: error.message });
  }
};

// Update (edit) a report by ID
export const updateReport = async (req, res) => {
  try {
    const { id } = req.params;
    const { teacherName, arrivalTime, departureTime, session, status, teacherId } = req.body;
    const schoolId = req.user.school_id;
    
    const report = await ReportingTime.findOne({ 
      where: { 
        id, 
        schoolId // Ensure the report belongs to the user's school
      }
    });
    
    if (!report) {
      return res.status(404).json({ error: 'Report not found' });
    }
    
    report.teacherName = teacherName || report.teacherName;
    report.arrivalTime = arrivalTime || report.arrivalTime;
    report.departureTime = departureTime || report.departureTime;
    report.session = session || report.session;
    report.status = status || report.status;
    report.teacherId = teacherId || report.teacherId;
    
    await report.save();
    res.status(200).json(report);
  } catch (error) {
    console.error('Error updating report:', error);
    res.status(500).json({ error: error.message });
  }
};

// Delete a report by ID
export const deleteReport = async (req, res) => {
  try {
    const { id } = req.params;
    const schoolId = req.user.school_id;
    
    const report = await ReportingTime.findOne({ 
      where: { 
        id, 
        schoolId // Ensure the report belongs to the user's school
      }
    });
    
    if (!report) {
      return res.status(404).json({ error: 'Report not found' });
    }
    
    await report.destroy();
    res.status(200).json({ message: 'Report deleted successfully' });
  } catch (error) {
    console.error('Error deleting report:', error);
    res.status(500).json({ error: error.message });
  }
};