import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FaEdit, FaTrash, FaSearch, FaFilter, FaAngleDown, FaAngleRight, FaArrowLeft } from 'react-icons/fa';
import { fetchClasses, fetchStudents } from '../TermlyGradeBook/apiUtils.js';

const YearlyReportList = () => {
  const [loading, setLoading] = useState(true);
  const [reports, setReports] = useState([]);
  const [classes, setClasses] = useState([]);
  const [students, setStudents] = useState({});
  const [selectedClass, setSelectedClass] = useState(null);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [selectedReport, setSelectedReport] = useState(null);
  const [expandedClass, setExpandedClass] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [yearFilter, setYearFilter] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [viewMode, setViewMode] = useState('classList'); // classList, studentList, reportDetail

  // Fetch classes on component mount
  useEffect(() => {
    const getClasses = async () => {
      try {
        const classesData = await fetchClasses();
        setClasses(classesData);
      } catch (error) {
        console.error('Error fetching classes:', error);
        toast.error('Failed to load classes');
      }
    };
    getClasses();
  }, []);

  // Fetch reports on component mount
  useEffect(() => {
    const fetchReports = async () => {
      setLoading(true);
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_REACT_APP_API_URL}/api/gradebook`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem('token')}`,
            },
            params: yearFilter ? { year: yearFilter } : {},
          }
        );
        setReports(response.data);
      } catch (error) {
        console.error('Error fetching reports:', error);
        toast.error('Failed to load reports');
      } finally {
        setLoading(false);
      }
    };
    fetchReports();
  }, [yearFilter]);

  // Fetch students for a class when it's expanded
  useEffect(() => {
    const getStudentsForClass = async (classId) => {
      if (!classId || students[classId]) return;
      
      try {
        const studentsData = await fetchStudents(classId);
        setStudents(prev => ({
          ...prev,
          [classId]: studentsData
        }));
      } catch (error) {
        console.error('Error fetching students for class:', error);
        toast.error('Failed to load students');
      }
    };
    
    if (expandedClass) {
      getStudentsForClass(expandedClass);
    }
  }, [expandedClass, students]);

  // Group reports by class
  const reportsByClass = reports.reduce((acc, report) => {
    if (!acc[report.classId]) {
      acc[report.classId] = [];
    }
    acc[report.classId].push(report);
    return acc;
  }, {});

  // Group reports by student within a class
  const getStudentsInClass = (classId) => {
    const classReports = reportsByClass[classId] || [];
    const studentMap = classReports.reduce((acc, report) => {
      if (!acc[report.studentId]) {
        acc[report.studentId] = {
          id: report.studentId,
          reports: []
        };
      }
      acc[report.studentId].reports.push(report);
      return acc;
    }, {});
    
    return Object.values(studentMap);
  };

  // Find the class name from class ID - FIXED to handle type conversion
  const getClassName = (classId) => {
    // Convert classId to number for comparison if it's a string
    const numericClassId = typeof classId === 'string' ? parseInt(classId, 10) : classId;
    
    // Try to find class by ID with proper type handling
    const classObj = classes.find(c => {
      const cId = typeof c.id === 'string' ? parseInt(c.id, 10) : c.id;
      return cId === numericClassId;
    });
    
    // Return formatted class name if found, otherwise fallback to class ID
    if (classObj) {
      return `${classObj.grade}`;
    } else {
      console.log(`Class with ID ${classId} not found in classes array:`, classes);
      return `Class ${classId}`;
    }
  };

  // Find student name from student ID
  const getStudentName = (studentId) => {
    // Check all class student lists for this student ID
    for (const classId in students) {
      const student = students[classId]?.find(s => s.id === studentId);
      if (student) {
        return student.name;
      }
    }
    return `Student ${studentId}`;
  };

  // Handle class click to expand/collapse
  const handleClassClick = (classId) => {
    if (expandedClass === classId) {
      setExpandedClass(null);
    } else {
      setExpandedClass(classId);
    }
  };

  // Handle student selection
  const handleStudentClick = (classId, student) => {
    setSelectedClass(classId);
    setSelectedStudent(student);
    setViewMode('studentList');
  };

  // Handle report selection
  const handleReportClick = (report) => {
    setSelectedReport(report);
    setViewMode('reportDetail');
  };

  // Delete a report
  const handleDeleteReport = async (reportId) => {
    try {
      await axios.delete(
        `${import.meta.env.VITE_REACT_APP_API_URL}/api/gradebook/${reportId}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );
      
      // Remove the deleted report from state
      setReports(reports.filter(report => report.id !== reportId));
      
      // If we're viewing the deleted report, go back to the student list
      if (selectedReport && selectedReport.id === reportId) {
        setViewMode('studentList');
        setSelectedReport(null);
      }
      
      setConfirmDelete(null);
      toast.success('Report deleted successfully');
    } catch (error) {
      console.error('Error deleting report:', error);
      toast.error('Failed to delete report');
    }
  };

  // Handle edit click - redirect to edit page
  const handleEditReport = (reportId) => {
    // In a real app, you would navigate to an edit page
    // For now, we'll just show a toast
    toast.info(`Editing report ${reportId}`);
    // Navigate to edit page with the report ID
    // window.location.href = `/edit-yearly-report/${reportId}`;
  };

  // Go back to previous view or navigate back to dashboard
  const handleBackClick = () => {
    if (viewMode === 'reportDetail') {
      setViewMode('studentList');
      setSelectedReport(null);
    } else if (viewMode === 'studentList') {
      setViewMode('classList');
      setSelectedStudent(null);
    } else {
      // Navigate back to dashboard or previous page
      window.history.back();
    }
  };

  // Filter classes by search term
  const filteredClassIds = Object.keys(reportsByClass).filter(classId => {
    const className = getClassName(classId);
    return className.toLowerCase().includes(searchTerm.toLowerCase());
  });

  // Render student report list view
  const renderStudentReportList = () => {
    if (!selectedStudent) return null;
    
    const studentReports = selectedStudent.reports || [];
    
    return (
      <div>
        <div className="mb-4 flex items-center">
          <button 
            onClick={handleBackClick}
            className="mr-2 p-2 bg-gray-100 rounded-full hover:bg-gray-200"
          >
            <FaArrowLeft />
          </button>
          <h2 className="text-xl font-semibold">
            {getStudentName(selectedStudent.id)}'s Reports
          </h2>
        </div>
        
        {studentReports.length === 0 ? (
          <p className="text-gray-500 p-4">No reports found for this student.</p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {studentReports.map(report => (
              <div 
                key={report.id}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-4 cursor-pointer"
                onClick={() => handleReportClick(report)}
              >
                <h3 className="font-medium mb-2">{report.term}, {report.year}</h3>
                <div className="text-sm text-gray-600">
                  <p>Class: {getClassName(report.classId)}</p>
                  <p>Created: {new Date(report.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  // Render detailed report view
  const renderReportDetail = () => {
    if (!selectedReport) return null;
    
    const attendance = selectedReport.attendance || {};
    const subjects = selectedReport.subjects || [];
    const behaviorAndGrowth = selectedReport.behaviorAndGrowth || {};
    const extracurricularActivities = selectedReport.extracurricularActivities || {};
    const grade = selectedReport.grade || {};
    
    return (
      <div className="bg-white rounded-lg shadow-md p-4">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center">
            <button 
              onClick={handleBackClick}
              className="mr-2 p-2 bg-gray-100 rounded-full hover:bg-gray-200"
            >
              <FaArrowLeft />
            </button>
            <h2 className="text-xl font-semibold">
              Yearly Report: {selectedReport.year}
            </h2>
          </div>
          
          <div className="flex space-x-2">
            <button 
              onClick={() => handleEditReport(selectedReport.id)}
              className="p-2 bg-blue-100 text-blue-600 rounded-md hover:bg-blue-200"
            >
              <FaEdit />
            </button>
            <button 
              onClick={() => setConfirmDelete(selectedReport.id)}
              className="p-2 bg-red-100 text-red-600 rounded-md hover:bg-red-200"
            >
              <FaTrash />
            </button>
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div className="p-3 bg-gray-50 rounded-md">
            <h3 className="font-medium mb-2">Student Information</h3>
            <p>Name: {getStudentName(selectedReport.studentId)}</p>
            <p>Class: {getClassName(selectedReport.classId)}</p>
          </div>
          
          <div className="p-3 bg-gray-50 rounded-md">
            <h3 className="font-medium mb-2">Attendance</h3>
            <p>Present Days: {attendance.presentDays || 0}</p>
            <p>Total Days: {attendance.totalDays || 0}</p>
            <p>Percentage: {attendance.totalDays ? 
              ((attendance.presentDays / attendance.totalDays) * 100).toFixed(1) + '%' : 'N/A'}</p>
          </div>
        </div>
        
        <div className="mb-4">
          <h3 className="font-medium mb-2">Subjects</h3>
          <div className="bg-gray-50 rounded-md p-3">
            {subjects && subjects.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {subjects.map((subject, index) => (
                  <div key={index} className="border-l-4 border-blue-400 pl-2">
                    <p className="font-medium">{subject.subjectName}</p>
                    {subject.competencies && subject.competencies.map((competency, cIndex) => (
                      <div key={cIndex} className="mt-1">
                        <p className="text-sm">{competency.competencyArea}: <span className="font-medium">{competency.grade}</span></p>
                        {competency.comment && <p className="text-xs text-gray-600">{competency.comment}</p>}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500">No subject data available</p>
            )}
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div>
            <h3 className="font-medium mb-2">Behavior & Social Development</h3>
            <div className="bg-gray-50 rounded-md p-3">
              <p>Social Skills: {behaviorAndGrowth.socialSkills || 'Not specified'}</p>
              <p>Emotional Growth: {behaviorAndGrowth.emotionalGrowth || 'Not specified'}</p>
            </div>
          </div>
          
          <div>
            <h3 className="font-medium mb-2">Performance Summary</h3>
            <div className="bg-gray-50 rounded-md p-3">
              <p>{selectedReport.performanceSummary || 'No performance summary available'}</p>
            </div>
          </div>
        </div>
        
        <div className="mb-4">
          <h3 className="font-medium mb-2">Extracurricular Activities</h3>
          <div className="bg-gray-50 rounded-md p-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <h4 className="text-sm font-medium">Sports</h4>
                {extracurricularActivities.sports && extracurricularActivities.sports.length > 0 ? (
                  <ul className="list-disc list-inside">
                    {extracurricularActivities.sports.map((sport, index) => (
                      <li key={index} className="text-sm">{sport}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-gray-500">No sports activities</p>
                )}
              </div>
              
              <div>
                <h4 className="text-sm font-medium">Clubs</h4>
                {extracurricularActivities.clubs && extracurricularActivities.clubs.length > 0 ? (
                  <ul className="list-disc list-inside">
                    {extracurricularActivities.clubs.map((club, index) => (
                      <li key={index} className="text-sm">{club}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-gray-500">No club activities</p>
                )}
              </div>
            </div>
          </div>
        </div>
        
        {confirmDelete === selectedReport.id && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full">
              <h3 className="text-lg font-medium mb-4">Confirm Deletion</h3>
              <p>Are you sure you want to delete this yearly report? This action cannot be undone.</p>
              <div className="flex justify-end space-x-3 mt-6">
                <button 
                  onClick={() => setConfirmDelete(null)}
                  className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => handleDeleteReport(selectedReport.id)}
                  className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  // Render class list view
  const renderClassList = () => {
    return (
      <div>
        {/* Search and filter controls */}
        <div className="mb-4 flex flex-col md:flex-row gap-3">
          <div className="relative flex-grow">
            <input
              type="text"
              placeholder="Search by class..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-full"
            />
            <div className="absolute left-3 top-2.5 text-gray-400">
              <FaSearch size={16} />
            </div>
          </div>
          
          <div className="relative w-full md:w-48">
            <select
              value={yearFilter}
              onChange={(e) => setYearFilter(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-full appearance-none"
            >
              <option value="">All Years</option>
              <option value="2025">2025</option>
              <option value="2024">2024</option>
              <option value="2023">2023</option>
            </select>
            <div className="absolute left-3 top-2.5 text-gray-400">
              <FaFilter size={16} />
            </div>
          </div>
        </div>
        
        {loading ? (
          <div className="text-center py-10">
            <p>Loading reports...</p>
          </div>
        ) : filteredClassIds.length === 0 ? (
          <div className="text-center py-10 bg-white rounded-lg shadow-md">
            <p className="text-gray-500">No reports found.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredClassIds.map(classId => (
              <div key={classId} className="bg-white rounded-lg shadow-md overflow-hidden">
                <div 
                  className="p-4 flex justify-between items-center cursor-pointer bg-gray-50 hover:bg-gray-100"
                  onClick={() => handleClassClick(classId)}
                >
                  <h3 className="font-medium">
                    {getClassName(classId)} ({getStudentsInClass(classId).length} students)
                  </h3>
                  <div>
                    {expandedClass === classId ? <FaAngleDown /> : <FaAngleRight />}
                  </div>
                </div>
                
                {expandedClass === classId && (
                  <div className="p-4">
                    {getStudentsInClass(classId).map(student => (
                      <div 
                        key={student.id}
                        className="p-2 hover:bg-gray-50 cursor-pointer flex justify-between items-center border-b border-gray-100"
                        onClick={() => handleStudentClick(classId, student)}
                      >
                        <span>{getStudentName(student.id)}</span>
                        <span className="text-sm text-gray-500">{student.reports.length} reports</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6 lg:pl-36 transition-all duration-300">
      <div className="max-w-5xl mx-auto">
        <ToastContainer
          position="top-center"
          autoClose={2000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          style={{ width: "auto", maxWidth: "90%" }}
        />
        
        {/* Header with Back Button */}
        <div className="mb-6">
          <div className="text-sm text-gray-500 mb-2">
            Dashboard / Grade Book / Yearly Report List
          </div>
          <div className="flex items-center">
            <button 
              onClick={handleBackClick}
              className="mr-3 p-2 bg-gray-200 rounded-full hover:bg-gray-300 text-gray-700 transition-colors"
              aria-label="Go back"
            >
              <FaArrowLeft size={16} />
            </button>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Yearly Grade Reports</h1>
              <p className="text-gray-600 mt-1">View and manage student yearly grade reports</p>
            </div>
          </div>
        </div>
        
        {/* Main content */}
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-6">
          {viewMode === 'classList' && renderClassList()}
          {viewMode === 'studentList' && renderStudentReportList()}
          {viewMode === 'reportDetail' && renderReportDetail()}
        </div>
      </div>
    </div>
  );
};

export default YearlyReportList;
