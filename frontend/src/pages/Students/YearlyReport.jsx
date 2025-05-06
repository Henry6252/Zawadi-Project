import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const YearlyGradeBook = () => {
  const navigate = useNavigate();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedReport, setSelectedReport] = useState(null);
  const [yearFilter, setYearFilter] = useState('');
  const [termFilter, setTermFilter] = useState('Yearly');
  const [students, setStudents] = useState({});
  const [schools, setSchools] = useState({});

  useEffect(() => {
    const fetchGradeData = async () => {
      try {
        // Fetch grade reports
        const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/gradebook/`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        });
        
        const gradeData = response.data;
        setReports(gradeData);
        
        // Extract unique student IDs and school IDs
        const studentIds = [...new Set(gradeData.map(report => report.studentId))];
        const schoolIds = [...new Set(gradeData.map(report => report.schoolId))];
        
        // Fetch student data
        if (studentIds.length > 0) {
          const studentResponse = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/students`, {
            params: { ids: studentIds.join(',') },
            headers: {
              Authorization: `Bearer ${localStorage.getItem('token')}`,
            },
          });
          
          // Create a map of student ID to student name
          const studentMap = {};
          studentResponse.data.forEach(student => {
            studentMap[student.id] = student.name;
          });
          setStudents(studentMap);
        }
        
        // Fetch school data
        if (schoolIds.length > 0) {
          const schoolResponse = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/schools`, {
            params: { ids: schoolIds.join(',') },
            headers: {
              Authorization: `Bearer ${localStorage.getItem('token')}`,
            },
          });
          
          // Create a map of school ID to school name
          const schoolMap = {};
          schoolResponse.data.forEach(school => {
            schoolMap[school.id] = school.name;
          });
          setSchools(schoolMap);
        }
        
        // Set default selected report (most recent yearly report if available)
        if (gradeData.length > 0) {
          const yearlyReports = gradeData.filter(report => report.term === 'Yearly');
          if (yearlyReports.length > 0) {
            setSelectedReport(yearlyReports[0]);
          } else {
            setSelectedReport(gradeData[0]);
          }
        }
        
        // Get available years for filtering
        const years = [...new Set(gradeData.map(report => report.year))];
        if (years.length > 0) {
          setYearFilter(years[0]);
        }
        
      } catch (error) {
        console.error('Error fetching grade data:', error);
        setError('Failed to load grade data. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchGradeData();
  }, []);

  // Handle term change with redirection
  const handleTermChange = (e) => {
    const selectedTerm = e.target.value;
    setTermFilter(selectedTerm);
    
    // If user selects any term other than "Yearly", redirect to student-gradebook
    if (selectedTerm !== 'Yearly') {
      navigate('/student/student-gradebook');
    }
  };

  // Filter reports based on selected year and term
  const filteredReports = reports.filter(report => 
    (!yearFilter || report.year === yearFilter) && 
    (!termFilter || report.term === termFilter)
  );

  // Handle report selection
  const handleReportSelect = (report) => {
    setSelectedReport(report);
  };

  // Get student name from ID
  const getStudentName = (studentId) => {
    return students[studentId] || `Student ID: ${studentId}`;
  };
  
  // Get school name from ID
  const getSchoolName = (schoolId) => {
    return schools[schoolId] || `School ID: ${schoolId}`;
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

  if (reports.length === 0) {
    return (
      <div className="min-h-screen bg-gray-100 p-6">
        <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-lg text-center">
          <div className="text-blue-600 mb-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">No Grade Book Data</h2>
          <p className="text-gray-600">No grade book reports are available at this time.</p>
        </div>
      </div>
    );
  }

  if (!selectedReport) {
    return (
      <div className="min-h-screen bg-gray-100 p-6">
        <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-lg text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">No Report Selected</h2>
          <p className="text-gray-600">Please select a report to view.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Filters */}
        <div className="bg-white p-4 rounded-lg shadow-md mb-4">
          <div className="flex flex-wrap items-center gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Academic Year</label>
              <select
                value={yearFilter}
                onChange={(e) => setYearFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                {[...new Set(reports.map(report => report.year))].map(year => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Term</label>
              <select
                value={termFilter}
                onChange={handleTermChange}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="Yearly">Yearly</option>
                <option value="Term 1">Term 1</option>
                <option value="Term 2">Term 2</option>
                <option value="Term 3">Term 3</option>
              </select>
            </div>
          </div>
          
          {filteredReports.length === 0 && (
            <p className="mt-4 text-amber-600">No reports match your selected filters.</p>
          )}
        </div>
        
        {/* Report Selection (if multiple reports for same term/year) */}
        {filteredReports.length > 1 && (
          <div className="bg-white p-4 rounded-lg shadow-md mb-4">
            <h3 className="text-md font-semibold text-gray-800 mb-2">Available Reports</h3>
            <div className="flex flex-wrap gap-2">
              {filteredReports.map((report) => (
                <button
                  key={report.id}
                  onClick={() => handleReportSelect(report)}
                  className={`px-3 py-1.5 rounded-md text-sm ${
                    selectedReport.id === report.id 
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
        
        {/* Grade Book Report */}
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

          {/* Subjects */}
          {selectedReport.subjects && selectedReport.subjects.map((subject) => (
            <div key={subject.id} className="mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-3 bg-gray-50 p-2 rounded border-l-4 border-blue-500">
                {subject.subjectName}
              </h2>
              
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
                    {subject.competencies && subject.competencies.map((competency) => (
                      <tr key={competency.id} className="hover:bg-gray-50">
                        <td className="px-4 py-2 border text-sm text-gray-800">{competency.competencyArea}</td>
                        <td className="px-4 py-2 border text-sm font-medium">
                          <span className={`px-2 py-1 rounded-full text-xs ${getGradeColor(competency.grade)}`}>
                            {competency.grade}
                          </span>
                        </td>
                        <td className="px-4 py-2 border text-sm text-gray-600">{competency.comment || '-'}</td>
                      </tr>
                    ))}
                    
                    {(!subject.competencies || subject.competencies.length === 0) && (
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
          ))}

          {/* Performance Summary - Ensuring it's displayed prominently */}
          {selectedReport.performanceSummary && (
            <div className="mt-8 bg-gray-50 p-4 rounded-lg border-l-4 border-green-500">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Overall Performance Summary</h3>
              <p className="text-gray-700 whitespace-pre-line">{selectedReport.performanceSummary}</p>
            </div>
          )}
          
          {/* No data message for subjects */}
          {(!selectedReport.subjects || selectedReport.subjects.length === 0) && (
            <div className="py-8 text-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <h3 className="mt-2 text-lg font-medium text-gray-900">No subjects found</h3>
              <p className="mt-1 text-gray-500">This report does not contain any subject data.</p>
            </div>
          )}
          
          {/* No performance summary message */}
          {!selectedReport.performanceSummary && (
            <div className="mt-8 bg-gray-50 p-4 rounded-lg border border-gray-200 text-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mx-auto text-gray-400 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-gray-500">No performance summary available for this report.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Helper function to determine appropriate color for grade display
const getGradeColor = (grade) => {
  if (!grade) return 'bg-gray-100 text-gray-800';
  
  // Grade colors
  const firstChar = grade.charAt(0).toUpperCase();
  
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

export default YearlyGradeBook;