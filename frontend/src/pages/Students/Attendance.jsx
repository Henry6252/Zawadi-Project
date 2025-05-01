import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaCheck, FaTimes, FaSpinner, FaUserGraduate, FaCalendarAlt, FaSearch, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const Attendance = () => {
  const [attendanceData, setAttendanceData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [recordsPerPage] = useState(5);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [sortConfig, setSortConfig] = useState({ key: 'student_name', direction: 'ascending' });

  useEffect(() => {
    const fetchAttendanceData = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        console.error('No token found, redirecting to login...');
        return;
      }

      try {
        const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/attendance`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setAttendanceData(response.data);
        setFilteredData(response.data);
      } catch (error) {
        console.error('Failed to fetch attendance data', error?.response?.data || error.message);
        if (error.response?.status === 401) {
          console.error('Unauthorized. Clearing token and redirecting to login...');
          localStorage.removeItem('token');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchAttendanceData();
  }, []);

  useEffect(() => {
    // Filter data based on search term
    const filtered = attendanceData.filter(entry => 
      entry.student_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      entry.attendance_date.includes(searchTerm)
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
    
    setFilteredData(sortedData);
    setCurrentPage(1); // Reset to first page when filtering
  }, [searchTerm, attendanceData, sortConfig]);

  const getDayFromDate = (dateString) => {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const date = new Date(dateString);
    return days[date.getDay()];
  };

  const groupedData = filteredData.reduce((acc, entry) => {
    const { student_name } = entry;
    if (!acc[student_name]) {
      acc[student_name] = [];
    }
    acc[student_name].push(entry);
    return acc;
  }, {});

  // Get current students for pagination
  const studentNames = Object.keys(groupedData);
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

  return (
    <div className={`flex min-h-screen ${sidebarOpen ? 'lg:pl-36' : ''} transition-all duration-300`}>
      <div className="flex-1 p-4 sm:p-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Attendance Records</h1>
          <p className="text-gray-600 mt-1">View and monitor student attendance history</p>
        </div>

        {/* Search and Status Legend */}
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
            <div className="flex items-center mb-4 md:mb-0">
              <div className="flex items-center space-x-6">
                <div className="flex items-center">
                  <div className="p-1.5 bg-green-100 text-green-600 rounded mr-2">
                    <FaCheck size={12} />
                  </div>
                  <span className="text-sm text-gray-700">Present</span>
                </div>
                <div className="flex items-center">
                  <div className="p-1.5 bg-red-100 text-red-600 rounded mr-2">
                    <FaTimes size={12} />
                  </div>
                  <span className="text-sm text-gray-700">Absent</span>
                </div>
              </div>
            </div>
            
            {/* Search Bar */}
            <div className="relative w-full md:w-64">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <FaSearch className="text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search by name or date..."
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
              onClick={() => handleSort('attendance_date')}
              className={`text-sm px-3 py-1 rounded-full ${sortConfig.key === 'attendance_date' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
            >
              Date {sortConfig.key === 'attendance_date' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
            </button>
          </div>
        </div>

        {/* Attendance Records */}
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-6 flex items-center">
            <FaUserGraduate className="mr-2 text-blue-600" />
            Attendance Records ({studentNames.length} students)
          </h2>

          {loading ? (
            <div className="text-center py-10">
              <div className="inline-block animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-blue-500"></div>
              <p className="mt-3 text-gray-600">Loading attendance records...</p>
            </div>
          ) : studentNames.length === 0 ? (
            <div className="bg-gray-50 rounded-lg p-6 text-center">
              <div className="text-gray-400 text-4xl mb-3">
                <FaCalendarAlt className="mx-auto" />
              </div>
              <p className="text-gray-600 mb-2">No attendance records found</p>
              <p className="text-gray-500 text-sm">
                {searchTerm ? `No results matching "${searchTerm}"` : "No attendance data is available"}
              </p>
            </div>
          ) : (
            <>
              {currentStudents.map((studentName, index) => (
                <div
                  key={index}
                  className="mb-6 last:mb-0 bg-gray-50 rounded-lg overflow-hidden border border-gray-200"
                >
                  <h3 className="bg-blue-500 text-white text-md font-medium py-2 px-4">
                    {studentName}
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="min-w-full border-collapse">
                      <thead className="bg-gray-100">
                        <tr>
                          <th className="px-4 py-2 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Date</th>
                          <th className="px-4 py-2 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Day</th>
                          <th className="px-4 py-2 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {groupedData[studentName].map((entry) => (
                          <tr
                            key={entry.id}
                            className="border-b border-gray-200 last:border-b-0 hover:bg-gray-100 transition-colors"
                          >
                            <td className="px-4 py-2 text-sm whitespace-nowrap">
                              {entry.attendance_date}
                            </td>
                            <td className="px-4 py-2 text-sm whitespace-nowrap">
                              {getDayFromDate(entry.attendance_date)}
                            </td>
                            <td className="px-4 py-2 whitespace-nowrap">
                              {entry.status === 'Present' ? (
                                <div className="flex items-center">
                                  <div className="p-1 bg-green-100 text-green-600 rounded-full">
                                    <FaCheck size={10} />
                                  </div>
                                  <span className="ml-2 text-sm text-gray-700">Present</span>
                                </div>
                              ) : (
                                <div className="flex items-center">
                                  <div className="p-1 bg-red-100 text-red-600 rounded-full">
                                    <FaTimes size={10} />
                                  </div>
                                  <span className="ml-2 text-sm text-gray-700">Absent</span>
                                </div>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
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

export default Attendance;
