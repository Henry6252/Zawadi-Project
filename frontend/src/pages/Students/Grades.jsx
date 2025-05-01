import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaBookOpen, FaSpinner, FaChevronLeft, FaChevronRight, FaSearch, FaGraduationCap, FaMedal, FaExclamationCircle } from 'react-icons/fa';

const Grades = () => {
  const [grades, setGrades] = useState([]);
  const [filteredGrades, setFilteredGrades] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [recordsPerPage] = useState(5);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [sortConfig, setSortConfig] = useState({ key: 'student_name', direction: 'ascending' });

  useEffect(() => {
    const fetchGrades = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        setError('Missing token. Please log in again.');
        setLoading(false);
        return;
      }

      try {
        const response = await axios.get(
          `${import.meta.env.VITE_REACT_APP_API_URL}/api/grades`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (Array.isArray(response.data)) {
          setGrades(response.data);
          setFilteredGrades(response.data);
        } else {
          setError('Unexpected response format.');
        }
      } catch (err) {
        console.error('Error fetching grades:', err.message);
        setError(err.message);
        if (err.response?.status === 401) {
          localStorage.removeItem('token');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchGrades();
  }, []);

  useEffect(() => {
    // Filter grades based on search term
    const filtered = grades.filter(grade => 
      (grade.student_name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (grade.subject || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (grade.grade || '').toLowerCase().includes(searchTerm.toLowerCase())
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
    
    setFilteredGrades(sortedData);
    setCurrentPage(1); // Reset to first page when filtering
  }, [searchTerm, grades, sortConfig]);

  // Group grades by student
  const groupedGrades = filteredGrades.reduce((acc, grade) => {
    const studentName = grade.student_name || 'Unknown';
    if (!acc[studentName]) {
      acc[studentName] = [];
    }
    acc[studentName].push(grade);
    return acc;
  }, {});

  // Pagination
  const studentNames = Object.keys(groupedGrades);
  const indexOfLastStudent = currentPage * recordsPerPage;
  const indexOfFirstStudent = indexOfLastStudent - recordsPerPage;
  const currentStudents = studentNames.slice(indexOfFirstStudent, indexOfLastStudent);
  const totalPages = Math.ceil(studentNames.length / recordsPerPage);

  // Change page
  const paginate = (pageNumber) => setCurrentPage(pageNumber);
  const goToNextPage = () => setCurrentPage(prev => Math.min(prev + 1, totalPages));
  const goToPreviousPage = () => setCurrentPage(prev => Math.max(prev - 1, 1));

  const handleSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  // Function to determine color based on performance level
  const getPerformanceLevelColor = (level) => {
    if (!level) return 'bg-gray-100 text-gray-600';
    
    const lowercaseLevel = level.toLowerCase();
    if (lowercaseLevel.includes('excellent') || lowercaseLevel.includes('outstanding')) {
      return 'bg-green-100 text-green-800';
    } else if (lowercaseLevel.includes('good') || lowercaseLevel.includes('above average')) {
      return 'bg-blue-100 text-blue-800';
    } else if (lowercaseLevel.includes('average') || lowercaseLevel.includes('satisfactory')) {
      return 'bg-yellow-100 text-yellow-800';
    } else if (lowercaseLevel.includes('below') || lowercaseLevel.includes('poor') || lowercaseLevel.includes('fail')) {
      return 'bg-red-100 text-red-800';
    }
    return 'bg-gray-100 text-gray-600';
  };

  return (
    <div className={`flex min-h-screen ${sidebarOpen ? 'lg:pl-36' : ''} transition-all duration-300`}>
      <div className="flex-1 p-4 sm:p-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Student Grades</h1>
          <p className="text-gray-600 mt-1">View and monitor academic performance</p>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
            <div className="flex items-center mb-4 md:mb-0">
              <h2 className="text-lg font-semibold text-gray-800 flex items-center">
                <FaGraduationCap className="mr-2 text-blue-600" />
                Grade Records
              </h2>
            </div>
            
            {/* Search Bar */}
            <div className="relative w-full md:w-64">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <FaSearch className="text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search by name or subject..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
          
          {/* Sort Controls */}
          <div className="flex flex-wrap gap-2">
            <span className="text-sm text-gray-600">Sort by:</span>
            <button 
              onClick={() => handleSort('student_name')}
              className={`text-sm px-3 py-1 rounded-full ${sortConfig.key === 'student_name' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
            >
              Name {sortConfig.key === 'student_name' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
            </button>
            <button 
              onClick={() => handleSort('subject')}
              className={`text-sm px-3 py-1 rounded-full ${sortConfig.key === 'subject' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
            >
              Subject {sortConfig.key === 'subject' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
            </button>
            <button 
              onClick={() => handleSort('grade')}
              className={`text-sm px-3 py-1 rounded-full ${sortConfig.key === 'grade' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
            >
              Grade {sortConfig.key === 'grade' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
            </button>
          </div>
        </div>

        {/* Grades Display */}
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6">
          {loading ? (
            <div className="text-center py-10">
              <div className="inline-block animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-blue-500"></div>
              <p className="mt-3 text-gray-600">Loading grades...</p>
            </div>
          ) : error ? (
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 text-center">
              <div className="text-gray-400 text-4xl mb-4">
                <FaExclamationCircle className="mx-auto" />
              </div>
              <h3 className="text-lg font-medium text-gray-700 mb-2">Unable to load grades</h3>
              <p className="text-gray-500 mb-4">There was an issue retrieving the grade data.</p>
              <button 
                onClick={() => window.location.reload()} 
                className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors"
              >
                Try Again
              </button>
            </div>
          ) : studentNames.length === 0 ? (
            <div className="bg-gray-50 rounded-lg p-6 text-center">
              <div className="text-gray-400 text-4xl mb-3">
                <FaBookOpen className="mx-auto" />
              </div>
              <p className="text-gray-600 mb-2">No grade records found</p>
              <p className="text-gray-500 text-sm">
                {searchTerm ? `No results matching "${searchTerm}"` : "No grade data is available"}
              </p>
            </div>
          ) : (
            <>
              {currentStudents.map((studentName) => (
                <div
                  key={studentName}
                  className="mb-6 last:mb-0 bg-gray-50 rounded-lg overflow-hidden border border-gray-200"
                >
                  <h3 className="bg-blue-500 text-white text-md font-medium py-2 px-4 flex items-center">
                    <FaGraduationCap className="mr-2" /> {studentName}
                  </h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 p-4">
                    {groupedGrades[studentName].map((grade, index) => (
                      <div key={grade.grade_id || index} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                        <div className="flex items-center mb-2">
                          <FaBookOpen className="text-blue-500 mr-2" />
                          <h4 className="font-medium text-gray-800">{grade.subject}</h4>
                        </div>
                        
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-gray-600">Grade:</span>
                          <span className="font-semibold text-gray-800">{grade.grade}</span>
                        </div>
                        
                        <div className="mt-3">
                          <span 
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPerformanceLevelColor(grade.performance_level)}`}
                          >
                            <FaMedal className="mr-1" /> {grade.performance_level || 'N/A'}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}

              {/* Pagination Controls */}
              {studentNames.length > recordsPerPage && (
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
              <div className="text-center text-sm text-gray-500 mt-4">
                Showing {indexOfFirstStudent + 1} to {Math.min(indexOfLastStudent, studentNames.length)} of {studentNames.length} students
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Grades;
