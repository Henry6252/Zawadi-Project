import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { 
  FaBook, 
  FaCalendarAlt, 
  FaFileAlt, 
  FaEye, 
  FaDownload, 
  FaChalkboardTeacher, 
  FaSearch, 
  FaChevronLeft, 
  FaChevronRight,
  FaChartLine // Added this icon as a replacement for FaChartArea
} from 'react-icons/fa';

const StudentMarksPage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedSubject, setSelectedSubject] = useState('Mathematics');
  const [assessments, setAssessments] = useState([]);
  const [filteredAssessments, setFilteredAssessments] = useState([]);
  const [feedback, setFeedback] = useState('');
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [assessmentsPerPage] = useState(5);
  const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'descending' });
  const [studentDetails, setStudentDetails] = useState({
    name: 'John Doe',
    grade: 'Grade 1',
    registrationNumber: 'REG12345',
    subjects: ['Mathematics', 'English', 'Science', 'Social Studies', 'Art']
  });

  // Student and School IDs (would come from props or URL in a real app)
  const studentId = 16;
  const schoolId = 6;

  useEffect(() => {
    fetchAssessments();
    fetchStudentDetails();
  }, []);

  useEffect(() => {
    // Filter and sort assessments whenever search term, sort config, or selected subject changes
    const filtered = assessments.filter(assessment => 
      // Filter by selected subject
      assessment.subject === selectedSubject &&
      // Filter by search term
      (assessment.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
       assessment.date.includes(searchTerm) ||
       assessment.rubric_level?.toLowerCase().includes(searchTerm.toLowerCase()))
    );
    
    // Sort the filtered array
    const sortedData = [...filtered].sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) {
        return sortConfig.direction === 'ascending' ? -1 : 1;
      }
      if (a[sortConfig.key] > b[sortConfig.key]) {
        return sortConfig.direction === 'ascending' ? 1 : -1;
      }
      return 0;
    });
    
    setFilteredAssessments(sortedData);
    setCurrentPage(1); // Reset to first page when filtering
  }, [searchTerm, assessments, sortConfig, selectedSubject]);

  const fetchAssessments = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/allassessments`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      
      // Assuming the API returns assessments data
      // Adding mock data for demonstration if API doesn't return data
      const assessmentsData = response.data && response.data.length > 0 ? 
        response.data : 
        [
          { 
            id: 1, 
            date: '2025-04-01', 
            type: 'Quiz', 
            rubric_level: 'Excellent', 
            subject: 'Mathematics',
            details: 'Successfully completed all problems with excellent accuracy.'
          },
          { 
            id: 2, 
            date: '2025-03-15', 
            type: 'Homework', 
            rubric_level: 'Good', 
            subject: 'Mathematics',
            details: 'Demonstrated good understanding of concepts.'  
          },
          { 
            id: 3, 
            date: '2025-02-28', 
            type: 'Test', 
            rubric_level: 'Above Average', 
            subject: 'Mathematics',
            details: 'Strong performance on core concepts.'
          },
          { 
            id: 4, 
            date: '2025-04-03', 
            type: 'Project', 
            rubric_level: 'Excellent', 
            subject: 'Science',
            details: 'Creative approach and thorough research.' 
          },
          { 
            id: 5, 
            date: '2025-03-20', 
            type: 'Quiz', 
            rubric_level: 'Average', 
            subject: 'English',
            details: 'Needs improvement in grammar and vocabulary.'
          }
        ];
      
      setAssessments(assessmentsData);
      
      // Also fetch feedback if available in the API
      if (response.data?.feedback) {
        setFeedback(response.data.feedback);
      } else {
        setFeedback('John has been making steady progress in mathematics. His problem-solving skills are improving, and he demonstrates a good understanding of basic arithmetic. He should continue to practice multiplication tables daily to build confidence.');
      }
    } catch (error) {
      console.error('Error fetching assessments:', error);
      // Handle error silently without toast
    } finally {
      setLoading(false);
    }
  };

  const fetchStudentDetails = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/students/${studentId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      
      if (response.data) {
        setStudentDetails(response.data);
      }
    } catch (error) {
      console.error('Error fetching student details:', error);
      // Handle error silently
    }
  };

  const handleSubjectChange = (e) => {
    setSelectedSubject(e.target.value);
  };

  const handleSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  const handleViewDetails = (assessment) => {
    // Show assessment details in a toast notification for demonstration
    toast.info(
      <div>
        <h3 className="font-bold mb-1">{assessment.type} Details</h3>
        <p>{assessment.details || 'No detailed information available'}</p>
      </div>, 
      { 
        autoClose: 5000,
        position: "top-center",
        className: "responsive-toast"
      }
    );
  };

  const handleDownloadReport = () => {
    toast.success('Generating report for download...', { 
      autoClose: 2000,
      position: "top-center",
      className: "responsive-toast"
    });
    // In a real app, this would trigger a download
  };

  // Get current assessments for pagination
  const indexOfLastAssessment = currentPage * assessmentsPerPage;
  const indexOfFirstAssessment = indexOfLastAssessment - assessmentsPerPage;
  const currentAssessments = filteredAssessments.slice(indexOfFirstAssessment, indexOfLastAssessment);
  const totalPages = Math.ceil(filteredAssessments.length / assessmentsPerPage);

  // Change page
  const paginate = (pageNumber) => setCurrentPage(pageNumber);
  const goToNextPage = () => setCurrentPage(prev => Math.min(prev + 1, totalPages));
  const goToPreviousPage = () => setCurrentPage(prev => Math.max(prev - 1, 1));

  // Format date to be more readable
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className={`flex min-h-screen ${sidebarOpen ? 'lg:pl-36' : ''} transition-all duration-300`}>
      <div className="flex-1 p-4 sm:p-6 max-w-7xl mx-auto">
        {/* Custom Toast Container with responsive styling */}
        <ToastContainer 
          position="top-center"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          toastClassName="responsive-toast"
          style={{
            width: 'auto',
            maxWidth: '90%'
          }}
        />
        
        {/* Add custom styles for responsive toast in head */}
        <style jsx global>{`
          .responsive-toast {
            font-size: 0.9rem;
            max-width: 90vw;
            width: auto;
          }
          
          @media (min-width: 768px) {
            .responsive-toast {
              font-size: 1rem;
              max-width: 500px;
            }
          }
        `}</style>
        
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Student Performance</h1>
          <p className="text-gray-600 mt-1">View and manage student assessment results</p>
        </div>
        
        {/* Student Info Card */}
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-6 sm:mb-8">
          <div className="flex flex-col sm:flex-row justify-between">
            <div>
              <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-2">{studentDetails.name}</h2>
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-gray-600">
                <p className="flex items-center"><FaChalkboardTeacher className="mr-2 text-blue-600" /> {studentDetails.grade}</p>
                <p className="flex items-center"><FaFileAlt className="mr-2 text-blue-600" /> Reg: {studentDetails.registrationNumber}</p>
              </div>
            </div>
            <div className="mt-4 sm:mt-0">
              <button 
                onClick={handleDownloadReport}
                className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <FaDownload className="mr-2" /> Download Full Report
              </button>
            </div>
          </div>
        </div>
        
        {/* Subject Selection and Search */}
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-6 sm:mb-8">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
            <div className="w-full md:w-1/2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                <FaBook className="inline mr-2 text-blue-600" /> Select Subject
              </label>
              <select
                value={selectedSubject}
                onChange={handleSubjectChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white"
              >
                {studentDetails.subjects.map(subject => (
                  <option key={subject} value={subject}>{subject}</option>
                ))}
              </select>
            </div>
            
            {/* Search Bar */}
            <div className="w-full md:w-1/2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                <FaSearch className="inline mr-2 text-blue-600" /> Search Assessments
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <FaSearch className="text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search by type or result..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
          </div>
        </div>
        
        {/* Assessment Results */}
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-6 sm:mb-8">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800 flex items-center mb-4">
            <FaFileAlt className="mr-2 text-blue-600" />
            Assessment Results ({filteredAssessments.length} total)
          </h2>
          
          {/* Sort Controls */}
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="text-sm text-gray-600">Sort by:</span>
            <button 
              onClick={() => handleSort('date')}
              className={`text-sm px-3 py-1 rounded-full ${sortConfig.key === 'date' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
            >
              Date {sortConfig.key === 'date' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
            </button>
            <button 
              onClick={() => handleSort('type')}
              className={`text-sm px-3 py-1 rounded-full ${sortConfig.key === 'type' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
            >
              Type {sortConfig.key === 'type' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
            </button>
            <button 
              onClick={() => handleSort('rubric_level')}
              className={`text-sm px-3 py-1 rounded-full ${sortConfig.key === 'rubric_level' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
            >
              Result {sortConfig.key === 'rubric_level' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
            </button>
          </div>
          
          {loading ? (
            <div className="text-center py-10">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
              <p className="mt-3 text-gray-600">Loading assessments...</p>
            </div>
          ) : filteredAssessments.length === 0 ? (
            <div className="bg-gray-50 rounded-lg p-8 text-center">
              <div className="text-gray-400 text-4xl mb-3">
                <FaFileAlt className="mx-auto" />
              </div>
              <p className="text-gray-600 mb-2">No assessments found</p>
              <p className="text-gray-500 text-sm">
                {searchTerm ? `No results matching "${searchTerm}"` : `No ${selectedSubject} assessments available yet`}
              </p>
            </div>
          ) : (
            <>
              {/* Responsive table with card fallback on small screens */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="p-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        <div className="flex items-center">
                          <FaCalendarAlt className="mr-2" />
                          Assessment Date
                        </div>
                      </th>
                      <th className="p-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        <div className="flex items-center">
                          <FaFileAlt className="mr-2" />
                          Assessment Type
                        </div>
                      </th>
                      <th className="p-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        <div className="flex items-center">
                          <FaChalkboardTeacher className="mr-2" />
                          Overall Rubric
                        </div>
                      </th>
                      <th className="p-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {currentAssessments.map((assessment) => (
                      <tr key={assessment.id} className="hover:bg-gray-50">
                        <td className="p-3 whitespace-nowrap text-sm text-gray-800">
                          {formatDate(assessment.date)}
                        </td>
                        <td className="p-3 whitespace-nowrap text-sm text-gray-800">
                          {assessment.type}
                        </td>
                        <td className="p-3 whitespace-nowrap text-sm">
                          <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full 
                            ${assessment.rubric_level === 'Excellent' ? 'bg-green-100 text-green-800' : 
                            assessment.rubric_level === 'Good' ? 'bg-blue-100 text-blue-800' : 
                            assessment.rubric_level === 'Above Average' ? 'bg-teal-100 text-teal-800' : 
                            assessment.rubric_level === 'Average' ? 'bg-yellow-100 text-yellow-800' : 
                            assessment.rubric_level === 'Below Average' ? 'bg-orange-100 text-orange-800' : 
                            assessment.rubric_level === 'Needs Improvement' ? 'bg-red-100 text-red-800' : 
                            'bg-gray-100 text-gray-800'}`}>
                            {assessment.rubric_level || 'N/A'}
                          </span>
                        </td>
                        <td className="p-3 whitespace-nowrap text-sm text-center">
                          <button
                            onClick={() => handleViewDetails(assessment)}
                            className="px-3 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors flex items-center mx-auto"
                          >
                            <FaEye className="mr-1" /> View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              {/* Card view for mobile */}
              <div className="grid grid-cols-1 gap-4 md:hidden">
                {currentAssessments.map((assessment) => (
                  <div key={assessment.id} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <div className="flex justify-between items-start mb-2">
                      <div className="font-medium">{assessment.type}</div>
                      <span className={`px-2 py-0.5 text-xs font-semibold rounded-full 
                        ${assessment.rubric_level === 'Excellent' ? 'bg-green-100 text-green-800' : 
                        assessment.rubric_level === 'Good' ? 'bg-blue-100 text-blue-800' : 
                        assessment.rubric_level === 'Above Average' ? 'bg-teal-100 text-teal-800' : 
                        assessment.rubric_level === 'Average' ? 'bg-yellow-100 text-yellow-800' : 
                        assessment.rubric_level === 'Below Average' ? 'bg-orange-100 text-orange-800' : 
                        assessment.rubric_level === 'Needs Improvement' ? 'bg-red-100 text-red-800' : 
                        'bg-gray-100 text-gray-800'}`}>
                        {assessment.rubric_level || 'N/A'}
                      </span>
                    </div>
                    <div className="text-sm text-gray-500 flex items-center mb-3">
                      <FaCalendarAlt className="mr-1" /> {formatDate(assessment.date)}
                    </div>
                    <button
                      onClick={() => handleViewDetails(assessment)}
                      className="w-full px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors flex items-center justify-center"
                    >
                      <FaEye className="mr-1" /> View Details
                    </button>
                  </div>
                ))}
              </div>
              
              {/* Pagination Controls */}
              {filteredAssessments.length > assessmentsPerPage && (
                <div className="flex justify-center mt-6">
                  <nav className="flex items-center">
                    <button
                      onClick={goToPreviousPage}
                      disabled={currentPage === 1}
                      className={`p-2 mr-2 rounded-md ${currentPage === 1 ? 'text-gray-300 cursor-not-allowed' : 'text-blue-600 hover:bg-blue-50'}`}
                    >
                      <FaChevronLeft />
                    </button>
                    
                    <div className="flex space-x-1">
                      {/* First page */}
                      {currentPage > 3 && (
                        <>
                          <button
                            onClick={() => paginate(1)}
                            className={`px-3 py-1 rounded-md hover:bg-blue-50 ${currentPage === 1 ? 'bg-blue-100 text-blue-700' : 'text-gray-700'}`}
                          >
                            1
                          </button>
                          {currentPage > 4 && (
                            <span className="px-2 py-1 text-gray-500">...</span>
                          )}
                        </>
                      )}
                      
                      {/* Page numbers */}
                      {[...Array(totalPages)].map((_, index) => {
                        const pageNumber = index + 1;
                        // Show current page and 1 page before and after
                        if (
                          pageNumber === currentPage ||
                          pageNumber === currentPage - 1 ||
                          pageNumber === currentPage + 1
                        ) {
                          return (
                            <button
                              key={pageNumber}
                              onClick={() => paginate(pageNumber)}
                              className={`px-3 py-1 rounded-md ${currentPage === pageNumber ? 'bg-blue-100 text-blue-700' : 'text-gray-700 hover:bg-blue-50'}`}
                            >
                              {pageNumber}
                            </button>
                          );
                        }
                        return null;
                      })}
                      
                      {/* Last page */}
                      {currentPage < totalPages - 2 && (
                        <>
                          {currentPage < totalPages - 3 && (
                            <span className="px-2 py-1 text-gray-500">...</span>
                          )}
                          <button
                            onClick={() => paginate(totalPages)}
                            className={`px-3 py-1 rounded-md hover:bg-blue-50 ${currentPage === totalPages ? 'bg-blue-100 text-blue-700' : 'text-gray-700'}`}
                          >
                            {totalPages}
                          </button>
                        </>
                      )}
                    </div>
                    
                    <button
                      onClick={goToNextPage}
                      disabled={currentPage === totalPages}
                      className={`p-2 ml-2 rounded-md ${currentPage === totalPages ? 'text-gray-300 cursor-not-allowed' : 'text-blue-600 hover:bg-blue-50'}`}
                    >
                      <FaChevronRight />
                    </button>
                  </nav>
                </div>
              )}
              
              {/* Page info */}
              {filteredAssessments.length > 0 && (
                <div className="text-center text-sm text-gray-500 mt-4">
                  Showing {indexOfFirstAssessment + 1} to {Math.min(indexOfLastAssessment, filteredAssessments.length)} of {filteredAssessments.length} assessments
                </div>
              )}
            </>
          )}
        </div>
        
        {/* Teacher Feedback */}
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-6 sm:mb-8">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800 flex items-center mb-4">
            <FaChalkboardTeacher className="mr-2 text-blue-600" />
            Teacher Feedback
          </h2>
          
          {loading ? (
            <div className="text-center py-6">
              <div className="inline-block animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-blue-500"></div>
            </div>
          ) : feedback ? (
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
              <p className="text-gray-700 italic">{feedback}</p>
            </div>
          ) : (
            <div className="bg-gray-50 p-4 rounded-lg text-center text-gray-500">
              No feedback available for this subject
            </div>
          )}
        </div>
        
        {/* Performance Analytics Summary */}
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800 flex items-center mb-4">
            <FaChartLine className="mr-2 text-blue-600" /> {/* Using FaChartLine instead of FaChartArea */}
            Performance Summary
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
              <div className="text-lg font-semibold text-gray-700">Overall Grade</div>
              <div className="text-2xl font-bold text-blue-600 mt-2">B+</div>
              <div className="text-sm text-gray-500 mt-1">Top 25% of class</div>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
              <div className="text-lg font-semibold text-gray-700">Attendance</div>
              <div className="text-2xl font-bold text-green-600 mt-2">95%</div>
              <div className="text-sm text-gray-500 mt-1">Above class average</div>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
              <div className="text-lg font-semibold text-gray-700">Progress</div>
              <div className="text-2xl font-bold text-amber-600 mt-2">↗ Improving</div>
              <div className="text-sm text-gray-500 mt-1">Consistent growth</div>
            </div>
          </div>
          
          <div className="mt-6 flex justify-center">
            <button
              onClick={handleDownloadReport}
              className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <FaDownload className="mr-2" /> Download Detailed Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentMarksPage;

