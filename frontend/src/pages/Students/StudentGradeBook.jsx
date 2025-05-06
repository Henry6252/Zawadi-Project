import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const StudentGradeBook = () => {
  const [selectedTerm, setSelectedTerm] = useState('');
  const [reports, setReports] = useState([]);
  const [selectedReport, setSelectedReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [students, setStudents] = useState({});
  const [schools, setSchools] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch all termly reports when component mounts
    const fetchReports = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_REACT_APP_API_URL}/api/termly-gradebook-reports`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem('token')}`,
            },
          }
        );
        
        // Make sure we have an array of reports
        const reportsData = Array.isArray(response.data) ? response.data : [];
        setReports(reportsData);
        
        // Extract unique student IDs and school IDs
        const studentIds = [...new Set(reportsData.map(report => report.studentId))];
        const schoolIds = [...new Set(reportsData.map(report => report.schoolId))];
        
        // Fetch student data if we have student IDs
        if (studentIds.length > 0) {
          try {
            const studentResponse = await axios.get(
              `${import.meta.env.VITE_REACT_APP_API_URL}/api/students`,
              {
                params: { ids: studentIds.join(',') },
                headers: {
                  Authorization: `Bearer ${localStorage.getItem('token')}`,
                },
              }
            );
            
            // Create a map of student ID to student name
            const studentMap = {};
            if (Array.isArray(studentResponse.data)) {
              studentResponse.data.forEach(student => {
                studentMap[student.id] = student.name;
              });
            }
            setStudents(studentMap);
          } catch (studentError) {
            console.error('Error fetching students:', studentError);
            // Continue without student data
          }
        }
        
        // Fetch school data if we have school IDs
        if (schoolIds.length > 0) {
          try {
            const schoolResponse = await axios.get(
              `${import.meta.env.VITE_REACT_APP_API_URL}/api/schools`,
              {
                params: { ids: schoolIds.join(',') },
                headers: {
                  Authorization: `Bearer ${localStorage.getItem('token')}`,
                },
              }
            );
            
            // Create a map of school ID to school name
            const schoolMap = {};
            if (Array.isArray(schoolResponse.data)) {
              schoolResponse.data.forEach(school => {
                schoolMap[school.id] = school.name;
              });
            }
            setSchools(schoolMap);
          } catch (schoolError) {
            console.error('Error fetching schools:', schoolError);
            // Continue without school data
          }
        }
      } catch (error) {
        console.error('Error fetching reports:', error);
        setError('Failed to load grade data. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, []);

  const handleSelectTerm = (e) => {
    const term = e.target.value;
    setSelectedTerm(term);
    setSelectedReport(null); // Reset selected report when term changes

    // Navigate to yearly gradebook if "Yearly" is selected
    if (term === 'Yearly') {
      navigate('/student/yearly-gradebook');
      return;
    }

    // Find reports for the selected term
    const termReports = reports.filter(report => report.term === term);
    
    // Set the first report as selected if available
    if (termReports.length > 0) {
      setSelectedReport(termReports[0]);
    }
  };

  // Handle selecting a specific report when multiple reports are available for the same term
  const handleReportSelect = (report) => {
    setSelectedReport(report);
  };

  // Helper function to get student name from ID
  const getStudentName = (studentId) => {
    return students[studentId] || `Student ID: ${studentId}`;
  };
  
  // Helper function to get school name from ID
  const getSchoolName = (schoolId) => {
    return schools[schoolId] || `School ID: ${schoolId}`;
  };

  // Helper function to determine grade color
  const getGradeColor = (grade) => {
    if (!grade) return 'bg-gray-100 text-gray-800';
    
    const firstChar = String(grade).charAt(0).toUpperCase();
    
    switch (firstChar) {
      case 'A':
        return 'bg-green-100 text-green-800';
      case 'B':
        return 'bg-blue-100 text-blue-800';
      case 'C':
        return 'bg-yellow-100 text-yellow-800';
      case 'D':
        return 'bg-orange-100 text-orange-800';
      case 'F':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // Process attendance data
  const processAttendance = (attendance) => {
    if (!attendance) return null;
    
    let attendanceData = attendance;
    if (typeof attendance === 'string') {
      try {
        attendanceData = JSON.parse(attendance);
      } catch (e) {
        console.error('Error parsing attendance:', e);
        return null;
      }
    }
    
    // Calculate percentage if possible
    const totalDays = attendanceData.totalDays || 0;
    const presentDays = attendanceData.presentDays || 0;
    const daysAbsent = totalDays - presentDays;
    const attendancePercentage = totalDays > 0 ? ((presentDays / totalDays) * 100).toFixed(1) + '%' : 'N/A';
    
    return {
      daysPresent: presentDays,
      daysAbsent: daysAbsent,
      attendancePercentage: attendancePercentage
    };
  };

  // Process extracurricular activities
  const processExtracurricular = (activities) => {
    if (!activities) return [];
    
    let activitiesData = activities;
    if (typeof activities === 'string') {
      try {
        activitiesData = JSON.parse(activities);
      } catch (e) {
        console.error('Error parsing activities:', e);
        return [];
      }
    }
    
    // Handle various formats
    let result = [];
    
    if (Array.isArray(activitiesData)) {
      return activitiesData;
    }
    
    // If it's an object with arrays inside
    if (typeof activitiesData === 'object') {
      Object.keys(activitiesData).forEach(key => {
        const value = activitiesData[key];
        if (Array.isArray(value)) {
          value.forEach(item => result.push(`${key}: ${item}`));
        } else if (typeof value === 'string') {
          result.push(`${key}: ${value}`);
        }
      });
    }
    
    return result;
  };

  // Process behavior and growth data
  const processBehavior = (behavior) => {
    if (!behavior) return null;
    
    let behaviorData = behavior;
    if (typeof behavior === 'string') {
      try {
        behaviorData = JSON.parse(behavior);
      } catch (e) {
        console.error('Error parsing behavior:', e);
        return null;
      }
    }
    
    return behaviorData;
  };

  // Process subjects
  const processSubjects = (subjects) => {
    if (!subjects) return [];
    
    let subjectsData = subjects;
    if (typeof subjects === 'string') {
      try {
        subjectsData = JSON.parse(subjects);
      } catch (e) {
        console.error('Error parsing subjects:', e);
        return [];
      }
    }
    
    // Convert object format to array format
    if (!Array.isArray(subjectsData)) {
      return Object.keys(subjectsData).map(name => {
        const subjectInfo = subjectsData[name];
        
        // Create competencies from the subject info
        const competencies = [];
        if (subjectInfo.score !== undefined) {
          competencies.push({
            area: 'Overall Score',
            grade: String(subjectInfo.score),
            comment: subjectInfo.remarks || ''
          });
        }
        
        return {
          name,
          competencies
        };
      });
    }
    
    return subjectsData;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-600 mb-2"></div>
          <p className="text-gray-600">Loading grade book data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-100 p-6">
        <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-lg text-center">
          <div className="text-red-600 mb-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Error</h2>
          <p className="text-gray-600">{error}</p>
        </div>
      </div>
    );
  }

  // Filter reports based on selected term
  const termReports = selectedTerm ? reports.filter(report => report.term === selectedTerm) : [];

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Term Selector */}
        <div className="bg-white p-4 rounded-lg shadow-md mb-4">
          <div className="text-center">
            <label className="block text-lg font-semibold text-gray-700 mb-2" htmlFor="term-select">
              Choose Term Report
            </label>
            <select
              id="term-select"
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              value={selectedTerm}
              onChange={handleSelectTerm}
            >
              <option value="">Select a Term</option>
              <option value="Term 1">Term 1 Report</option>
              <option value="Term 2">Term 2 Report</option>
              <option value="Term 3">Term 3 Report</option>
              <option value="Yearly">Yearly Report</option>
            </select>
          </div>
        </div>

        {/* Report Selection (if multiple reports for same term) */}
        {selectedTerm && termReports.length > 1 && (
          <div className="bg-white p-4 rounded-lg shadow-md mb-4">
            <h3 className="text-md font-semibold text-gray-800 mb-2">Available Reports</h3>
            <div className="flex flex-wrap gap-2">
              {termReports.map((report) => (
                <button
                  key={report.id}
                  onClick={() => handleReportSelect(report)}
                  className={`px-3 py-1.5 rounded-md text-sm ${
                    selectedReport && selectedReport.id === report.id 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                  }`}
                >
                  {getStudentName(report.studentId)} - {new Date(report.createdAt).toLocaleDateString()}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* No reports message */}
        {selectedTerm && termReports.length === 0 && (
          <div className="bg-white p-6 rounded-lg shadow-lg text-center">
            <div className="text-amber-600 mb-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">No Reports Available</h2>
            <p className="text-gray-600">No grade book reports are available for {selectedTerm} at this time.</p>
          </div>
        )}

        {/* Display selected report */}
        {selectedReport && (
          <div className="bg-white p-6 rounded-lg shadow-lg">
            {/* Header */}
            <div className="text-center mb-8 border-b pb-4">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Student Grade Book Report</h1>
              <div className="text-md font-semibold text-blue-600 mt-2">
                {getSchoolName(selectedReport.schoolId)}
              </div>
              <div className="mt-2 text-gray-600">
                <span className="font-medium">{selectedReport.term}</span> • 
                <span className="ml-2">{selectedReport.year} Academic Year</span> •
                <span className="ml-2 font-medium">{getStudentName(selectedReport.studentId)}</span>
              </div>
              <div className="mt-1 text-sm text-gray-500">
                Report Generated: {new Date(selectedReport.createdAt).toLocaleDateString()}
              </div>
            </div>

            {/* Attendance */}
            {selectedReport.attendance && (
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-3 bg-gray-50 p-2 rounded border-l-4 border-blue-500">
                  Attendance
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {(() => {
                    const attendanceData = processAttendance(selectedReport.attendance);
                    if (!attendanceData) return null;
                    
                    return (
                      <>
                        <div className="bg-gray-50 p-3 rounded">
                          <p className="text-sm text-gray-500">Days Present</p>
                          <p className="text-lg font-medium">{attendanceData.daysPresent}</p>
                        </div>
                        <div className="bg-gray-50 p-3 rounded">
                          <p className="text-sm text-gray-500">Days Absent</p>
                          <p className="text-lg font-medium">{attendanceData.daysAbsent}</p>
                        </div>
                        <div className="bg-gray-50 p-3 rounded">
                          <p className="text-sm text-gray-500">Attendance Percentage</p>
                          <p className="text-lg font-medium">{attendanceData.attendancePercentage}</p>
                        </div>
                      </>
                    );
                  })()}
                </div>
              </div>
            )}

            {/* Extracurricular Activities */}
            {selectedReport.extracurricularActivities && (
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-3 bg-gray-50 p-2 rounded border-l-4 border-green-500">
                  Extracurricular Activities
                </h2>
                <ul className="list-disc ml-6">
                  {(() => {
                    const activities = processExtracurricular(selectedReport.extracurricularActivities);
                    
                    if (activities.length === 0) {
                      return <li className="text-gray-500">No extracurricular activities recorded</li>;
                    }
                    
                    return activities.map((activity, index) => (
                      <li key={index} className="text-gray-800 mb-1">{activity}</li>
                    ));
                  })()}
                </ul>
              </div>
            )}

            {/* Behavior and Growth */}
            {selectedReport.behaviorAndGrowth && (
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-3 bg-gray-50 p-2 rounded border-l-4 border-purple-500">
                  Behavior and Personal Growth
                </h2>
                {(() => {
                  const behaviorData = processBehavior(selectedReport.behaviorAndGrowth);
                  if (!behaviorData) return null;
                  
                  return (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {Object.keys(behaviorData).map((key, index) => (
                        <div key={index} className="bg-gray-50 p-3 rounded">
                          <p className="text-sm text-gray-500">{key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}</p>
                          <p className="text-gray-800">{behaviorData[key]}</p>
                        </div>
                      ))}
                    </div>
                  );
                })()}
              </div>
            )}

            {/* Grade Summary */}
            {selectedReport.grade && (
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-3 bg-gray-50 p-2 rounded border-l-4 border-yellow-500">
                  Overall Grade Summary
                </h2>
                {(() => {
                  let gradeData = selectedReport.grade;
                  if (typeof gradeData === 'string') {
                    try {
                      gradeData = JSON.parse(gradeData);
                    } catch (e) {
                      console.error('Error parsing grade data:', e);
                      return null;
                    }
                  }
                  
                  return (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {Object.keys(gradeData).map((key, index) => (
                        <div key={index} className="bg-gray-50 p-3 rounded">
                          <p className="text-sm text-gray-500">{key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}</p>
                          <p className="text-lg font-medium">
                            <span className={`px-2 py-1 rounded-full ${getGradeColor(gradeData[key])}`}>
                              {gradeData[key]}
                            </span>
                          </p>
                        </div>
                      ))}
                    </div>
                  );
                })()}
              </div>
            )}

            {/* Competency Areas */}
            {selectedReport.competencyArea && (
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-3 bg-gray-50 p-2 rounded border-l-4 border-indigo-500">
                  Competency Areas
                </h2>
                {(() => {
                  let competencyData = selectedReport.competencyArea;
                  if (typeof competencyData === 'string') {
                    try {
                      competencyData = JSON.parse(competencyData);
                    } catch (e) {
                      console.error('Error parsing competency data:', e);
                      return null;
                    }
                  }
                  
                  return (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {Object.keys(competencyData).map((key, index) => (
                        <div key={index} className="bg-gray-50 p-3 rounded">
                          <p className="text-sm text-gray-500">{key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}</p>
                          <p className="text-gray-800">{competencyData[key]}</p>
                        </div>
                      ))}
                    </div>
                  );
                })()}
              </div>
            )}

            {/* Subjects */}
            {selectedReport.subjects && (
              <>
                <h2 className="text-xl font-semibold text-gray-800 mb-4">Academic Performance</h2>
                {(() => {
                  const subjects = processSubjects(selectedReport.subjects);
                  
                  if (subjects.length === 0) {
                    return (
                      <div className="py-8 text-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <h3 className="mt-2 text-lg font-medium text-gray-900">No subjects found</h3>
                        <p className="mt-1 text-gray-500">This report does not contain any subject data.</p>
                      </div>
                    );
                  }
                  
                  return subjects.map((subject, index) => (
                    <div key={index} className="mb-6">
                      <h3 className="text-lg font-semibold text-gray-800 mb-3 bg-gray-50 p-2 rounded border-l-4 border-blue-500">
                        {subject.name}
                      </h3>
                      
                      <div className="overflow-x-auto">
                        <table className="w-full table-auto border-collapse">
                          <thead>
                            <tr className="bg-gray-50">
                              <th className="px-4 py-2 border text-left text-sm font-medium text-gray-700">Competency Area</th>
                              <th className="px-4 py-2 border text-left text-sm font-medium text-gray-700">Grade</th>
                              <th className="px-4 py-2 border text-left text-sm font-medium text-gray-700">Comments</th>
                            </tr>
                          </thead>
                          <tbody>
                            {subject.competencies && subject.competencies.length > 0 ? (
                              subject.competencies.map((competency, idx) => (
                                <tr key={idx} className="hover:bg-gray-50">
                                  <td className="px-4 py-2 border text-sm text-gray-800">{competency.area}</td>
                                  <td className="px-4 py-2 border text-sm font-medium">
                                    <span className={`px-2 py-1 rounded-full text-xs ${getGradeColor(competency.grade)}`}>
                                      {competency.grade}
                                    </span>
                                  </td>
                                  <td className="px-4 py-2 border text-sm text-gray-600">{competency.comment || '-'}</td>
                                </tr>
                              ))
                            ) : (
                              <tr>
                                <td colSpan="3" className="px-4 py-2 border text-sm text-gray-500 text-center">
                                  No competencies recorded for this subject
                                </td>
                              </tr>
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ));
                })()}
              </>
            )}

            {/* No subjects message */}
            {(!selectedReport.subjects || 
              (typeof selectedReport.subjects === 'object' && Object.keys(selectedReport.subjects).length === 0) ||
              (typeof selectedReport.subjects === 'string' && selectedReport.subjects === '{}')) && (
              <div className="py-8 text-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <h3 className="mt-2 text-lg font-medium text-gray-900">No subjects found</h3>
                <p className="mt-1 text-gray-500">This report does not contain any subject data.</p>
              </div>
            )}
          </div>
        )}

        {/* Initial state - no term selected */}
        {!selectedTerm && (
          <div className="bg-white p-6 rounded-lg shadow-lg text-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto text-blue-500 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Student Grade Book</h2>
            <p className="text-gray-600 mb-4">Please select a term report from the dropdown menu above to view your academic performance.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentGradeBook;