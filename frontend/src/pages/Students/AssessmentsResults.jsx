import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { 
  FaGraduationCap, 
  FaInfoCircle, 
  FaTimes,
  FaSortAmountDown,
  FaSortAmountUp,
  FaFilter,
  FaSearch,
  FaChevronLeft,
  FaChevronRight,
  FaTrash
} from 'react-icons/fa';

const AssessmentsResults = () => {
  const [activeTab, setActiveTab] = useState('Summative'); // Preserve original capitalization
  const [enteredMarks, setEnteredMarks] = useState([]);
  const [selectedResult, setSelectedResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // States for sorting
  const [sortField, setSortField] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('desc');
  const [localSearch, setLocalSearch] = useState('');
  
  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [resultsPerPage] = useState(6);
  
  // Filter states from improved UI
  const [filterOpen, setFilterOpen] = useState(false);
  const [filters, setFilters] = useState({
    subject: '',
    classLevel: '',
    startDate: '',
    endDate: ''
  });

  useEffect(() => {
    // Fetch results based on the active tab
    fetchAssessments();
  }, [activeTab]);

  const fetchAssessments = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Match the URL pattern used in the original SimplifiedAssessmentsResults
      const url = activeTab === 'Formative'
        ? `${import.meta.env.VITE_REACT_APP_API_URL}/api/entered-marks/formative`
        : `${import.meta.env.VITE_REACT_APP_API_URL}/api/entered-marks/summative`;
      
      const response = await axios.get(url, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      
      // Map data in the same format as in original SimplifiedAssessmentsResults
      setEnteredMarks(response.data.map(mark => ({
        id: mark.id,
        studentName: mark.student_name || `Student ID: ${mark.student_id}`,
        classLevel: mark.class_level,
        admissionNumber: mark.admission_number,
        subject: mark.subject,
        topic: mark.topic,
        subtopic: mark.subtopic,
        assessmentType: mark.assessment_type,
        correctAnswers: mark.correct_answers,
        totalAnswers: mark.total_answers,
        performanceLevel: mark.performance_level,
        createdAt: mark.created_at ? new Date(mark.created_at) : new Date()
      })));
    } catch (error) {
      console.error('Error fetching entered marks:', error);
      setError(`Failed to load ${activeTab} assessments. Please try again later.`);
      toast.error('Failed to load assessments');
      setEnteredMarks([]);
    } finally {
      setLoading(false);
    }
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSelectedResult(null);
    setLocalSearch('');
    setCurrentPage(1);
  };

  const handleRowClick = (result) => {
    setSelectedResult(result);
  };

  const handleClose = () => {
    setSelectedResult(null);
  };
  
  // Handle sorting
  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };
  
  // Reset filters
  const handleClearFilters = () => {
    setFilters({
      subject: '',
      classLevel: '',
      startDate: '',
      endDate: ''
    });
    setFilterOpen(false);
  };

  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  // Get badge color based on performance level 
  const getPerformanceBadgeColor = (level) => {
    switch(level) {
      case 'Excellent': return 'bg-green-100 text-green-800';
      case 'Meets Expectation': return 'bg-blue-100 text-blue-800';
      case 'Average': return 'bg-yellow-100 text-yellow-800';
      case 'Below Average': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };
  
  // Apply sorting to marks
  const sortedMarks = [...enteredMarks].sort((a, b) => {
    let aValue = a[sortField];
    let bValue = b[sortField];
    
    // Handle special cases
    if (sortField === 'createdAt') {
      aValue = new Date(aValue);
      bValue = new Date(bValue);
    } else if (sortField === 'performance') {
      // Sort by performance level
      const levels = {
        'Excellent': 4,
        'Meets Expectation': 3,
        'Average': 2,
        'Below Average': 1
      };
      aValue = levels[a.performanceLevel] || 0;
      bValue = levels[b.performanceLevel] || 0;
    }
    
    // Apply sorting order
    if (sortOrder === 'asc') {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });

  // Filter marks by local search
  const filteredMarks = sortedMarks.filter(mark => {
    if (!localSearch) return true;
    
    const searchLower = localSearch.toLowerCase();
    return (
      (mark.studentName && mark.studentName.toLowerCase().includes(searchLower)) ||
      (mark.subject && mark.subject.toLowerCase().includes(searchLower)) ||
      (mark.topic && mark.topic.toLowerCase().includes(searchLower)) ||
      (mark.subtopic && mark.subtopic.toLowerCase().includes(searchLower)) ||
      (mark.performanceLevel && mark.performanceLevel.toLowerCase().includes(searchLower))
    );
  });
  
  // Pagination logic
  const indexOfLastResult = currentPage * resultsPerPage;
  const indexOfFirstResult = indexOfLastResult - resultsPerPage;
  const currentResults = filteredMarks.slice(indexOfFirstResult, indexOfLastResult);
  const totalPages = Math.ceil(filteredMarks.length / resultsPerPage);

  // Change page
  const paginate = (pageNumber) => setCurrentPage(pageNumber);
  const goToNextPage = () => setCurrentPage(prev => Math.min(prev + 1, totalPages));
  const goToPreviousPage = () => setCurrentPage(prev => Math.max(prev - 1, 1));

  return (
    <div className="flex min-h-screen lg:pl-36 transition-all duration-300">
      <div className="flex-1 p-4 sm:p-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 flex items-center">
            <FaGraduationCap className="mr-2 text-blue-600" />
            Assessment Results
          </h1>
          <p className="text-gray-600 mt-1">View your assessment performance and feedback</p>
        </div>

        {/* Tab Navigation */}
        <div className="flex mb-6">
          <button
            className={`px-4 py-2 mr-2 rounded-lg font-medium transition-colors ${
              activeTab === 'Summative'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
            onClick={() => handleTabChange('Summative')}
          >
            Summative Results
          </button>
          <button
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === 'Formative'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
            onClick={() => handleTabChange('Formative')}
          >
            Formative Results
          </button>
        </div>

        {/* Search & Filter Controls */}
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-800 mb-3 sm:mb-0">
              {activeTab} Assessments
              <span className="ml-2 text-sm text-gray-500">({filteredMarks.length} total)</span>
            </h2>
            
            {/* Search and Filter Bar */}
            <div className="flex flex-col sm:flex-row gap-2">
              {/* Search Bar */}
              <div className="relative w-full sm:w-64">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <FaSearch className="text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search assessments..."
                  value={localSearch}
                  onChange={(e) => setLocalSearch(e.target.value)}
                  className="pl-10 w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              
              {/* Filter Button */}
              <button 
                onClick={() => setFilterOpen(!filterOpen)}
                className="px-3 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg flex items-center justify-center"
              >
                <FaFilter className="mr-2" />
                Filters
              </button>
            </div>
          </div>
          
          {/* Filter Panel */}
          {filterOpen && (
            <div className="bg-gray-50 rounded-lg p-4 mt-2 border border-gray-200">
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-medium">Filter Assessments</h3>
                <button 
                  onClick={() => setFilterOpen(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <FaTimes />
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                  <select
                    value={filters.subject}
                    onChange={(e) => setFilters({...filters, subject: e.target.value})}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">All Subjects</option>
                    {['English', 'Kiswahili', 'Mathematics', 'Science', 'Social Studies', 'Physical Education'].map(subject => (
                      <option key={subject} value={subject}>{subject}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Grade/Class</label>
                  <select
                    value={filters.classLevel}
                    onChange={(e) => setFilters({...filters, classLevel: e.target.value})}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">All Grades</option>
                    {['35', '36', '37', '38', '39', '40'].map(grade => (
                      <option key={grade} value={grade}>Grade {grade}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                  <input
                    type="date"
                    value={filters.startDate}
                    onChange={(e) => setFilters({...filters, startDate: e.target.value})}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
                  <input
                    type="date"
                    value={filters.endDate}
                    onChange={(e) => setFilters({...filters, endDate: e.target.value})}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
              
              <div className="flex justify-end mt-4 gap-2">
                <button
                  onClick={handleClearFilters}
                  className="px-3 py-1.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100"
                >
                  Clear Filters
                </button>
                <button
                  onClick={() => {
                    fetchAssessments();
                    setFilterOpen(false);
                  }}
                  className="px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          )}
          
          {/* Sort Controls */}
          <div className="flex flex-wrap gap-2">
            <span className="text-sm text-gray-600">Sort by:</span>
            <button 
              onClick={() => handleSort('studentName')}
              className={`text-sm px-3 py-1 rounded-full ${sortField === 'studentName' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
            >
              Student {sortField === 'studentName' && (sortOrder === 'asc' ? '↑' : '↓')}
            </button>
            <button 
              onClick={() => handleSort('subject')}
              className={`text-sm px-3 py-1 rounded-full ${sortField === 'subject' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
            >
              Subject {sortField === 'subject' && (sortOrder === 'asc' ? '↑' : '↓')}
            </button>
            <button 
              onClick={() => handleSort('createdAt')}
              className={`text-sm px-3 py-1 rounded-full ${sortField === 'createdAt' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
            >
              Date {sortField === 'createdAt' && (sortOrder === 'asc' ? '↑' : '↓')}
            </button>
            <button 
              onClick={() => handleSort('correctAnswers')}
              className={`text-sm px-3 py-1 rounded-full ${sortField === 'correctAnswers' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
            >
              Score {sortField === 'correctAnswers' && (sortOrder === 'asc' ? '↑' : '↓')}
            </button>
          </div>
        </div>

        {/* Results Display */}
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6">
          {loading ? (
            <div className="text-center py-10">
              <div className="inline-block animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-blue-500"></div>
              <p className="mt-3 text-gray-600">Loading assessments...</p>
            </div>
          ) : error ? (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-center">
              <p className="text-red-600">{error}</p>
              <button 
                onClick={() => {
                  setError(null);
                  fetchAssessments();
                }}
                className="mt-2 px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200"
              >
                Retry
              </button>
            </div>
          ) : filteredMarks.length === 0 ? (
            <div className="bg-gray-50 rounded-lg p-8 text-center">
              <div className="text-gray-400 text-4xl mb-3">
                <FaGraduationCap className="mx-auto" />
              </div>
              <p className="text-gray-600 mb-2">No assessments found</p>
              <p className="text-gray-500 text-sm">
                {localSearch ? `No results matching "${localSearch}"` : `No ${activeTab} assessments available`}
              </p>
            </div>
          ) : (
            <>
              {/* Assessment Table View */}
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th 
                        scope="col" 
                        className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                        onClick={() => handleSort('studentName')}
                      >
                        <div className="flex items-center">
                          Student
                          {sortField === 'studentName' && (
                            sortOrder === 'asc' ? <FaSortAmountUp className="ml-1" /> : <FaSortAmountDown className="ml-1" />
                          )}
                        </div>
                      </th>
                      <th 
                        scope="col" 
                        className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                        onClick={() => handleSort('subject')}
                      >
                        <div className="flex items-center">
                          Subject
                          {sortField === 'subject' && (
                            sortOrder === 'asc' ? <FaSortAmountUp className="ml-1" /> : <FaSortAmountDown className="ml-1" />
                          )}
                        </div>
                      </th>
                      <th 
                        scope="col" 
                        className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                        onClick={() => handleSort('topic')}
                      >
                        <div className="flex items-center">
                          Topic/Subtopic
                          {sortField === 'topic' && (
                            sortOrder === 'asc' ? <FaSortAmountUp className="ml-1" /> : <FaSortAmountDown className="ml-1" />
                          )}
                        </div>
                      </th>
                      <th 
                        scope="col" 
                        className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                        onClick={() => handleSort('correctAnswers')}
                      >
                        <div className="flex items-center">
                          Score
                          {sortField === 'correctAnswers' && (
                            sortOrder === 'asc' ? <FaSortAmountUp className="ml-1" /> : <FaSortAmountDown className="ml-1" />
                          )}
                        </div>
                      </th>
                      <th 
                        scope="col" 
                        className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                        onClick={() => handleSort('performanceLevel')}
                      >
                        <div className="flex items-center">
                          Performance
                          {sortField === 'performanceLevel' && (
                            sortOrder === 'asc' ? <FaSortAmountUp className="ml-1" /> : <FaSortAmountDown className="ml-1" />
                          )}
                        </div>
                      </th>
                      <th 
                        scope="col" 
                        className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                        onClick={() => handleSort('createdAt')}
                      >
                        <div className="flex items-center">
                          Date
                          {sortField === 'createdAt' && (
                            sortOrder === 'asc' ? <FaSortAmountUp className="ml-1" /> : <FaSortAmountDown className="ml-1" />
                          )}
                        </div>
                      </th>
                      <th scope="col" className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {currentResults.map((mark) => (
                      <tr key={mark.id} className="hover:bg-gray-50 cursor-pointer" onClick={() => handleRowClick(mark)}>
                        <td className="px-4 py-3">
                          <div className="text-sm font-medium text-gray-900">{mark.studentName}</div>
                          <div className="text-xs text-gray-500">ID: {mark.admissionNumber}</div>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{mark.subject}</div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="text-sm text-gray-900">{mark.topic}</div>
                          {mark.subtopic && <div className="text-xs text-gray-500">{mark.subtopic}</div>}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{mark.correctAnswers}/{mark.totalAnswers}</div>
                          <div className="text-xs text-gray-500">
                            {((mark.correctAnswers / mark.totalAnswers) * 100).toFixed(1)}%
                          </div>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span className={`px-2 py-1 text-xs rounded-full font-medium ${getPerformanceBadgeColor(mark.performanceLevel)}`}>
                            {mark.performanceLevel}
                          </span>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{formatDate(mark.createdAt)}</div>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-right text-sm font-medium">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleRowClick(mark);
                            }}
                            className="text-blue-600 hover:text-blue-900 mr-3"
                            title="View Details"
                          >
                            <FaInfoCircle />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination Controls */}
              {filteredMarks.length > resultsPerPage && (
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
                        <button
                          onClick={() => paginate(1)}
                          className="px-3 py-1 rounded-md hover:bg-blue-50"
                        >
                          1
                        </button>
                      )}

                      {currentPage > 4 && <span className="px-2">...</span>}

                      {/* Show nearby pages */}
                      {[...Array(Math.min(5, totalPages))].map((_, i) => {
                        // Calculate page number to display
                        const pageNum = currentPage > 3 && totalPages > 5
                          ? currentPage - 2 + i
                          : i + 1;
                          
                        // Only show if page is valid
                        if (pageNum > 0 && pageNum <= totalPages) {
                          return (
                            <button
                              key={pageNum}
                              onClick={() => paginate(pageNum)}
                              className={`px-3 py-1 rounded-md ${
                                currentPage === pageNum 
                                  ? 'bg-blue-600 text-white' 
                                  : 'hover:bg-blue-50'
                              }`}
                            >
                              {pageNum}
                            </button>
                          );
                        }
                        return null;
                      })}

                      {/* Show ellipsis and last page */}
                      {currentPage < totalPages - 3 && <span className="px-2">...</span>}

                      {currentPage < totalPages - 2 && (
                        <button
                          onClick={() => paginate(totalPages)}
                          className="px-3 py-1 rounded-md hover:bg-blue-50"
                        >
                          {totalPages}
                        </button>
                      )}
                    </div>

                    <button
                      onClick={goToNextPage}
                      disabled={currentPage === totalPages}
                      className={`p-2 ml-2 rounded-md ${
                        currentPage === totalPages 
                          ? 'text-gray-300 cursor-not-allowed' 
                          : 'text-blue-600 hover:bg-blue-50'
                      }`}
                    >
                      <FaChevronRight />
                    </button>
                  </nav>
                </div>
              )}
            </>
          )}
        </div>

        {/* Assessment Detail Modal */}
        {selectedResult && (
          <div className="fixed inset-0 z-50 overflow-auto bg-black bg-opacity-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg shadow-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-4 border-b border-gray-200">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-bold text-gray-800">Assessment Details</h3>
                  <button onClick={handleClose} className="text-gray-500 hover:text-gray-700">
                    <FaTimes />
                  </button>
                </div>
              </div>
              
              <div className="p-4">
                {/* Student Info */}
                <div className="mb-4 p-3 bg-blue-50 rounded-lg">
                  <h4 className="font-medium text-blue-900 mb-2">Student Information</h4>
                  <p><strong>Name:</strong> {selectedResult.studentName}</p>
                  <p><strong>ID:</strong> {selectedResult.admissionNumber}</p>
                  <p><strong>Class:</strong> {selectedResult.classLevel}</p>
                </div>
                
                {/* Assessment & Performance Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <h4 className="font-medium text-gray-800 mb-2">Assessment Details</h4>
                    <p><strong>Subject:</strong> {selectedResult.subject}</p>
                    <p><strong>Type:</strong> {selectedResult.assessmentType}</p>
                    <p><strong>Topic:</strong> {selectedResult.topic}</p>
                    {selectedResult.subtopic && <p><strong>Subtopic:</strong> {selectedResult.subtopic}</p>}
                    <p><strong>Date:</strong> {formatDate(selectedResult.createdAt)}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-gray-800 mb-2">Performance</h4>
                    <p><strong>Score:</strong> {selectedResult.correctAnswers}/{selectedResult.totalAnswers}</p>
                    <p><strong>Percentage:</strong> {((selectedResult.correctAnswers / selectedResult.totalAnswers) * 100).toFixed(1)}%</p>
                    <p>
                      <strong>Level:</strong> 
                    <span className={`ml-2 px-2 py-1 text-xs rounded-full font-medium ${getPerformanceBadgeColor(selectedResult.performanceLevel)}`}>
                      {selectedResult.performanceLevel}
                    </span>
                  </p>
                </div>
              </div>
            </div>
            
            <div className="p-4 border-t border-gray-200 flex justify-end">
              <button
                onClick={handleClose}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
    </div>
  );
};

export default AssessmentsResults;














// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import { toast } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
// import { 
//   FaGraduationCap, 
//   FaSearch, 
//   FaInfoCircle, 
//   FaTimes, 
//   FaChevronLeft, 
//   FaChevronRight,
//   FaEdit,
//   FaTrash,
//   FaSortAmountDown,
//   FaSortAmountUp,
//   FaFilter
// } from 'react-icons/fa';

// const AssessmentsResults = () => {
//   const [activeTab, setActiveTab] = useState('summative'); // Default to Summative results
//   const [results, setResults] = useState([]);
//   const [filteredResults, setFilteredResults] = useState([]);
//   const [selectedResult, setSelectedResult] = useState(null); // State to track the selected assessment
//   const [searchTerm, setSearchTerm] = useState('');
//   const [currentPage, setCurrentPage] = useState(1);
//   const [resultsPerPage] = useState(6);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
  
//   // Sorting state
//   const [sortField, setSortField] = useState('dueDate');
//   const [sortOrder, setSortOrder] = useState('desc');
  
//   // Filter states
//   const [filterOpen, setFilterOpen] = useState(false);
//   const [filters, setFilters] = useState({
//     subject: '',
//     assessmentType: '',
//     startDate: '',
//     endDate: '',
//     grade: ''
//   });

//   useEffect(() => {
//     // Fetch results based on the active tab
//     fetchAssessments();
//   }, [activeTab, filters]);

//   useEffect(() => {
//     // Filter and sort results when search term or sort config changes
//     filterAndSortResults();
//   }, [searchTerm, results, sortField, sortOrder]);

//   const fetchAssessments = async () => {
//     setLoading(true);
//     setError(null);
    
//     // Use the correct API endpoint based on your testing
//     // Update the base URL to match your backend
//     const baseUrl = import.meta.env.VITE_REACT_APP_API_URL || 'http://localhost:5000';
    
//     // Determine which endpoint to use based on active tab
//     const endpoint = activeTab === 'summative' 
//       ? `${baseUrl}/api/entered-marks` 
//       : `${baseUrl}/api/entered-marks/formative`;
    
//     try {
//       // Add query parameters for filters
//       const queryParams = new URLSearchParams();
      
//       if (filters.subject) queryParams.append('subject', filters.subject);
//       if (filters.assessmentType) queryParams.append('assessment_type', filters.assessmentType);
//       if (filters.startDate) queryParams.append('start_date', filters.startDate);
//       if (filters.endDate) queryParams.append('end_date', filters.endDate);
//       if (filters.grade) queryParams.append('class_level', filters.grade);
      
//       const finalUrl = queryParams.toString() ? `${endpoint}?${queryParams.toString()}` : endpoint;
      
//       const response = await axios.get(finalUrl, {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem('token')}`,
//         },
//       });
      
//       // Map the API response to the expected format
//       const assessmentData = response.data.map(assessment => ({
//         id: assessment.id,
//         title: assessment.topic || 'Untitled Assessment',
//         description: assessment.description || '',
//         subject: assessment.subject || 'N/A',
//         dueDate: assessment.createdAt || new Date(),
//         assessmentType: assessment.assessment_type || activeTab,
//         totalMarks: assessment.total_answers || 0,
//         obtainedMarks: assessment.correct_answers || 0,
//         duration: assessment.duration || 'N/A',
//         weightage: assessment.weightage || 'N/A',
//         learningOutcomes: assessment.learning_outcomes || '',
//         rubric: assessment.rubric || '',
//         studentName: `Student ID: ${assessment.student_id}` || '',
//         admissionNumber: assessment.admission_number || '',
//         classLevel: `Grade ${assessment.class_level}` || '',
//         topic: assessment.topic || '',
//         subtopic: assessment.subtopic || '',
//         performanceLevel: assessment.performance_level || calculatePerformanceLevel(
//           assessment.correct_answers || 0, 
//           assessment.total_answers || 0
//         )
//       }));
      
//       setResults(assessmentData);
//       setFilteredResults(assessmentData);
//     } catch (error) {
//       console.error('Error fetching results:', error);
//       setError(`Failed to load ${activeTab} assessments. Please try again later.`);
//       setResults([]);
//       setFilteredResults([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const filterAndSortResults = () => {
//     // Filter results by search term
//     const filtered = results.filter(result => 
//       (result.title && result.title.toLowerCase().includes(searchTerm.toLowerCase())) ||
//       (result.subject && result.subject.toLowerCase().includes(searchTerm.toLowerCase())) ||
//       (result.description && result.description.toLowerCase().includes(searchTerm.toLowerCase())) ||
//       (result.studentName && result.studentName.toLowerCase().includes(searchTerm.toLowerCase())) ||
//       (result.topic && result.topic.toLowerCase().includes(searchTerm.toLowerCase())) ||
//       (result.subtopic && result.subtopic.toLowerCase().includes(searchTerm.toLowerCase()))
//     );
    
//     // Sort the filtered results
//     const sorted = [...filtered].sort((a, b) => {
//       let aValue = a[sortField];
//       let bValue = b[sortField];
      
//       // Handle date fields
//       if (sortField === 'dueDate') {
//         aValue = new Date(aValue);
//         bValue = new Date(bValue);
//       }
      
//       // Handle performance level sorting
//       if (sortField === 'performanceLevel') {
//         const levels = {
//           'Excellent': 4,
//           'Meets Expectation': 3,
//           'Average': 2,
//           'Below Average': 1
//         };
//         aValue = levels[a.performanceLevel] || 0;
//         bValue = levels[b.performanceLevel] || 0;
//       }
      
//       // Apply sort order
//       if (sortOrder === 'asc') {
//         return aValue > bValue ? 1 : -1;
//       } else {
//         return aValue < bValue ? 1 : -1;
//       }
//     });
    
//     setFilteredResults(sorted);
//     setCurrentPage(1); // Reset to first page when filtering
//   };

//   const handleTabChange = (tab) => {
//     setActiveTab(tab);
//     setSelectedResult(null);
//     setSearchTerm('');
//     setCurrentPage(1);
//   };

//   const handleSort = (field) => {
//     if (sortField === field) {
//       setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
//     } else {
//       setSortField(field);
//       setSortOrder('asc');
//     }
//   };

//   const handleRowClick = (result) => {
//     setSelectedResult(result); // Set the selected assessment
//   };

//   const handleClose = () => {
//     setSelectedResult(null); // Close the details card
//   };

//   const handleClearFilters = () => {
//     setFilters({
//       subject: '',
//       assessmentType: '',
//       startDate: '',
//       endDate: '',
//       grade: ''
//     });
//     setFilterOpen(false);
//   };

//   // Calculate performance level based on marks
//   const calculatePerformanceLevel = (obtained, total) => {
//     if (!total) return 'N/A';
    
//     const percentage = (obtained / total) * 100;
    
//     if (percentage >= 80) return 'Excellent';
//     if (percentage >= 65) return 'Meets Expectation';
//     if (percentage >= 50) return 'Average';
//     return 'Below Average';
//   };

//   const getPerformanceBadgeColor = (level) => {
//     switch (level) {
//       case 'Excellent':
//         return 'bg-green-100 text-green-800';
//       case 'Meets Expectation':
//         return 'bg-blue-100 text-blue-800';
//       case 'Average':
//         return 'bg-yellow-100 text-yellow-800';
//       case 'Below Average':
//         return 'bg-red-100 text-red-800';
//       default:
//         return 'bg-gray-100 text-gray-800';
//     }
//   };

//   // Get current results for pagination
//   const indexOfLastResult = currentPage * resultsPerPage;
//   const indexOfFirstResult = indexOfLastResult - resultsPerPage;
//   const currentResults = filteredResults.slice(indexOfFirstResult, indexOfLastResult);
//   const totalPages = Math.ceil(filteredResults.length / resultsPerPage);

//   // Change page
//   const paginate = (pageNumber) => setCurrentPage(pageNumber);
//   const goToNextPage = () => setCurrentPage(prev => Math.min(prev + 1, totalPages));
//   const goToPreviousPage = () => setCurrentPage(prev => Math.max(prev - 1, 1));

//   // Format date function
//   const formatDate = (dateString) => {
//     if (!dateString) return 'N/A';
    
//     try {
//       return new Date(dateString).toLocaleDateString('en-US', {
//         year: 'numeric',
//         month: 'short',
//         day: 'numeric'
//       });
//     } catch (e) {
//       return dateString; // Return as is if parsing fails
//     }
//   };

//   // Delete assessment handler
//   const handleDeleteAssessment = async (id) => {
//     if (window.confirm("Are you sure you want to delete this assessment record?")) {
//       try {
//         const baseUrl = import.meta.env.VITE_REACT_APP_API_URL || 'http://localhost:5000';
//         await axios.delete(`${baseUrl}/api/entered-marks/${id}`, {
//           headers: {
//             Authorization: `Bearer ${localStorage.getItem('token')}`,
//           },
//         });
        
//         toast.success('Assessment deleted successfully!');
//         fetchAssessments();
//       } catch (error) {
//         console.error('Error deleting assessment:', error);
//         toast.error('Failed to delete assessment');
//       }
//     }
//   };

//   return (
//     <div className="flex min-h-screen lg:pl-36 transition-all duration-300">
//       <div className="flex-1 p-4 sm:p-6 max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="mb-6">
//           <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 flex items-center">
//             <FaGraduationCap className="mr-2 text-blue-600" />
//             Assessment Results
//           </h1>
//           <p className="text-gray-600 mt-1">View your assessment performance and feedback</p>
//         </div>

//         {/* Tab Navigation */}
//         <div className="flex mb-6">
//           <button
//             className={`px-4 py-2 mr-2 rounded-lg font-medium transition-colors ${
//               activeTab === 'summative'
//                 ? 'bg-blue-600 text-white'
//                 : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
//             }`}
//             onClick={() => handleTabChange('summative')}
//           >
//             Summative Results
//           </button>
//           <button
//             className={`px-4 py-2 rounded-lg font-medium transition-colors ${
//               activeTab === 'formative'
//                 ? 'bg-blue-600 text-white'
//                 : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
//             }`}
//             onClick={() => handleTabChange('formative')}
//           >
//             Formative Results
//           </button>
//         </div>

//         {/* Search & Filter Controls */}
//         <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-6">
//           <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4">
//             <h2 className="text-lg font-semibold text-gray-800 mb-3 sm:mb-0">
//               {activeTab === 'summative' ? 'Summative Assessments' : 'Formative Assessments'}
//               <span className="ml-2 text-sm text-gray-500">({filteredResults.length} total)</span>
//             </h2>
            
//             {/* Search and Filter Bar */}
//             <div className="flex flex-col sm:flex-row gap-2">
//               {/* Search Bar */}
//               <div className="relative w-full sm:w-64">
//                 <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
//                   <FaSearch className="text-gray-400" />
//                 </div>
//                 <input
//                   type="text"
//                   placeholder="Search assessments..."
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                   className="pl-10 w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                 />
//               </div>
              
//               {/* Filter Button */}
//               <button 
//                 onClick={() => setFilterOpen(!filterOpen)}
//                 className="px-3 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg flex items-center justify-center"
//               >
//                 <FaFilter className="mr-2" />
//                 Filters
//               </button>
//             </div>
//           </div>
          
//           {/* Filter Panel */}
//           {filterOpen && (
//             <div className="bg-gray-50 rounded-lg p-4 mt-2 border border-gray-200">
//               <div className="flex justify-between items-center mb-3">
//                 <h3 className="font-medium">Filter Assessments</h3>
//                 <button 
//                   onClick={() => setFilterOpen(false)}
//                   className="text-gray-500 hover:text-gray-700"
//                 >
//                   <FaTimes />
//                 </button>
//               </div>
              
//               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
//                   <select
//                     value={filters.subject}
//                     onChange={(e) => setFilters({...filters, subject: e.target.value})}
//                     className="w-full p-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
//                   >
//                     <option value="">All Subjects</option>
//                     {['English', 'Kiswahili', 'Mathematics', 'Science', 'Social Studies', 'Physical Education', 'Kenyan Sign Language', 'Integrated Science'].map(subject => (
//                       <option key={subject} value={subject}>{subject}</option>
//                     ))}
//                   </select>
//                 </div>
                
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">Grade/Class</label>
//                   <select
//                     value={filters.grade}
//                     onChange={(e) => setFilters({...filters, grade: e.target.value})}
//                     className="w-full p-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
//                   >
//                     <option value="">All Grades</option>
//                     {['35', '36', '37', '38', '39', '40'].map(grade => (
//                       <option key={grade} value={grade}>Grade {grade}</option>
//                     ))}
//                   </select>
//                 </div>
                
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">Assessment Type</label>
//                   <select
//                     value={filters.assessmentType}
//                     onChange={(e) => setFilters({...filters, assessmentType: e.target.value})}
//                     className="w-full p-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
//                   >
//                     <option value="">All Types</option>
//                     <option value="Quiz">Quiz</option>
//                     <option value="Exam">Exam</option>
//                     <option value="Assignment">Assignment</option>
//                     <option value="Project">Project</option>
//                   </select>
//                 </div>
                
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
//                   <input
//                     type="date"
//                     value={filters.startDate}
//                     onChange={(e) => setFilters({...filters, startDate: e.target.value})}
//                     className="w-full p-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
//                   />
//                 </div>
                
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
//                   <input
//                     type="date"
//                     value={filters.endDate}
//                     onChange={(e) => setFilters({...filters, endDate: e.target.value})}
//                     className="w-full p-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
//                   />
//                 </div>
//               </div>
              
//               <div className="flex justify-end mt-4 gap-2">
//                 <button
//                   onClick={handleClearFilters}
//                   className="px-3 py-1.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100"
//                 >
//                   Clear Filters
//                 </button>
//                 <button
//                   onClick={() => {
//                     fetchAssessments();
//                     setFilterOpen(false);
//                   }}
//                   className="px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
//                 >
//                   Apply Filters
//                 </button>
//               </div>
//             </div>
//           )}
          
//           {/* Sort Controls */}
//           <div className="flex flex-wrap gap-2">
//             <span className="text-sm text-gray-600">Sort by:</span>
//             <button 
//               onClick={() => handleSort('title')}
//               className={`text-sm px-3 py-1 rounded-full ${sortField === 'title' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
//             >
//               Title {sortField === 'title' && (sortOrder === 'asc' ? '↑' : '↓')}
//             </button>
//             <button 
//               onClick={() => handleSort('subject')}
//               className={`text-sm px-3 py-1 rounded-full ${sortField === 'subject' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
//             >
//               Subject {sortField === 'subject' && (sortOrder === 'asc' ? '↑' : '↓')}
//             </button>
//             <button 
//               onClick={() => handleSort('dueDate')}
//               className={`text-sm px-3 py-1 rounded-full ${sortField === 'dueDate' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
//             >
//               Date {sortField === 'dueDate' && (sortOrder === 'asc' ? '↑' : '↓')}
//             </button>
//             <button 
//               onClick={() => handleSort('obtainedMarks')}
//               className={`text-sm px-3 py-1 rounded-full ${sortField === 'obtainedMarks' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
//             >
//               Score {sortField === 'obtainedMarks' && (sortOrder === 'asc' ? '↑' : '↓')}
//             </button>
//           </div>
//         </div>

//         {/* Results Display */}
//         <div className="bg-white rounded-xl shadow-md p-4 sm:p-6">
//           {loading ? (
//             <div className="text-center py-10">
//               <div className="inline-block animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-blue-500"></div>
//               <p className="mt-3 text-gray-600">Loading assessments...</p>
//             </div>
//           ) : error ? (
//             <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-center">
//               <p className="text-red-600">{error}</p>
//               <button 
//                 onClick={() => {
//                   setError(null);
//                   fetchAssessments();
//                 }}
//                 className="mt-2 px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200"
//               >
//                 Retry
//               </button>
//             </div>
//           ) : filteredResults.length === 0 ? (
//             <div className="bg-gray-50 rounded-lg p-8 text-center">
//               <div className="text-gray-400 text-4xl mb-3">
//                 <FaGraduationCap className="mx-auto" />
//               </div>
//               <p className="text-gray-600 mb-2">No assessments found</p>
//               <p className="text-gray-500 text-sm">
//                 {searchTerm ? `No results matching "${searchTerm}"` : `No ${activeTab} assessments available`}
//               </p>
//             </div>
//           ) : (
//             <>
//               {/* Assessment Table View */}
//               <div className="overflow-x-auto">
//                 <table className="min-w-full divide-y divide-gray-200">
//                   <thead className="bg-gray-50">
//                     <tr>
//                       <th 
//                         scope="col" 
//                         className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
//                         onClick={() => handleSort('studentName')}
//                       >
//                         <div className="flex items-center">
//                           Student/Title
//                           {sortField === 'studentName' && (
//                             sortOrder === 'asc' ? <FaSortAmountUp className="ml-1" /> : <FaSortAmountDown className="ml-1" />
//                           )}
//                         </div>
//                       </th>
//                       <th 
//                         scope="col" 
//                         className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
//                         onClick={() => handleSort('subject')}
//                       >
//                         <div className="flex items-center">
//                           Subject
//                           {sortField === 'subject' && (
//                             sortOrder === 'asc' ? <FaSortAmountUp className="ml-1" /> : <FaSortAmountDown className="ml-1" />
//                           )}
//                         </div>
//                       </th>
//                       <th 
//                         scope="col" 
//                         className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
//                         onClick={() => handleSort('topic')}
//                       >
//                         <div className="flex items-center">
//                           Topic/Type
//                           {sortField === 'topic' && (
//                             sortOrder === 'asc' ? <FaSortAmountUp className="ml-1" /> : <FaSortAmountDown className="ml-1" />
//                           )}
//                         </div>
//                       </th>
//                       <th 
//                         scope="col" 
//                         className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
//                         onClick={() => handleSort('obtainedMarks')}
//                       >
//                         <div className="flex items-center">
//                           Score
//                           {sortField === 'obtainedMarks' && (
//                             sortOrder === 'asc' ? <FaSortAmountUp className="ml-1" /> : <FaSortAmountDown className="ml-1" />
//                           )}
//                         </div>
//                       </th>
//                       <th 
//                         scope="col" 
//                         className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
//                         onClick={() => handleSort('performanceLevel')}
//                       >
//                         <div className="flex items-center">
//                           Performance
//                           {sortField === 'performanceLevel' && (
//                             sortOrder === 'asc' ? <FaSortAmountUp className="ml-1" /> : <FaSortAmountDown className="ml-1" />
//                           )}
//                         </div>
//                       </th>
//                       <th 
//                         scope="col" 
//                         className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
//                         onClick={() => handleSort('dueDate')}
//                       >
//                         <div className="flex items-center">
//                           Date
//                           {sortField === 'dueDate' && (
//                             sortOrder === 'asc' ? <FaSortAmountUp className="ml-1" /> : <FaSortAmountDown className="ml-1" />
//                           )}
//                         </div>
//                       </th>
//                       <th scope="col" className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
//                         Actions
//                       </th>
//                     </tr>
//                   </thead>
//                   <tbody className="bg-white divide-y divide-gray-200">
//                     {currentResults.map((result, index) => (
//                       <tr key={result.id || index} className="hover:bg-gray-50 cursor-pointer" onClick={() => handleRowClick(result)}>
//                         <td className="px-4 py-3">
//                           <div className="text-sm font-medium text-gray-900">
//                             {result.studentName || result.title}
//                           </div>
//                           {result.admissionNumber && (
//                             <div className="text-xs text-gray-500">ID: {result.admissionNumber}</div>
//                           )}
//                         </td>
//                         <td className="px-4 py-3 whitespace-nowrap">
//                           <div className="text-sm text-gray-900">{result.subject}</div>
//                         </td>
//                         <td className="px-4 py-3">
//                           {result.topic ? (
//                             <>
//                               <div className="text-sm text-gray-900">{result.topic}</div>
//                               {result.subtopic && <div className="text-xs text-gray-500">{result.subtopic}</div>}
//                             </>
//                           ) : (
//                             <span className={`px-2 py-1 text-xs rounded-full ${
//                               result.assessmentType === 'Quiz' ? 'bg-green-100 text-green-700' : 
//                               result.assessmentType === 'Exam' ? 'bg-red-100 text-red-700' : 
//                               'bg-blue-100 text-blue-700'
//                             }`}>
//                               {result.assessmentType || activeTab}
//                             </span>
//                           )}
//                         </td>
//                         <td className="px-4 py-3 whitespace-nowrap">
//                           <div className="text-sm text-gray-900">
//                             {result.obtainedMarks}/{result.totalMarks}
//                           </div>
//                           <div className="text-xs text-gray-500">
//                             {result.totalMarks ? ((result.obtainedMarks / result.totalMarks) * 100).toFixed(1) + '%' : 'N/A'}
//                           </div>
//                         </td>
//                         <td className="px-4 py-3 whitespace-nowrap">
//                           <span className={`px-2 py-1 text-xs rounded-full font-medium ${getPerformanceBadgeColor(result.performanceLevel)}`}>
//                             {result.performanceLevel}
//                           </span>
//                         </td>
//                         <td className="px-4 py-3 whitespace-nowrap">
//                           <div className="text-sm text-gray-900">{formatDate(result.dueDate)}</div>
//                         </td>
//                         <td className="px-4 py-3 whitespace-nowrap text-right text-sm font-medium">
//                           <button
//                             onClick={(e) => {
//                               e.stopPropagation();
//                               handleRowClick(result);
//                             }}
//                             className="text-blue-600 hover:text-blue-900 mr-3"
//                             title="View Details"
//                           >
//                             <FaInfoCircle />
//                           </button>
//                           <button
//                             onClick={(e) => {
//                               e.stopPropagation();
//                               handleDeleteAssessment(result.id);
//                             }}
//                             className="text-red-600 hover:text-red-900"
//                             title="Delete Assessment"
//                           >
//                             <FaTrash />
//                           </button>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>

//               {/* Pagination Controls */}
//               {filteredResults.length > resultsPerPage && (
//                 <div className="flex justify-center mt-6">
//                   <nav className="flex items-center">
//                     <button
//                       onClick={goToPreviousPage}
//                       disabled={currentPage === 1}
//                       className={`p-2 mr-2 rounded-md ${currentPage === 1 ? 'text-gray-300 cursor-not-allowed' : 'text-blue-600 hover:bg-blue-50'}`}
//                     >
//                       <FaChevronLeft />
//                     </button>
                    
//                     <div className="flex space-x-1">
//                       {/* First page */}
//                       {currentPage > 3 && (
//   <button
//     onClick={() => paginate(1)}
//     className="px-3 py-1 rounded-md hover:bg-blue-50"
//   >
//     1
//   </button>
// )}

// {currentPage > 4 && <span className="px-2">...</span>}

// {/* Show nearby pages */}
// {[...Array(Math.min(5, totalPages))].map((_, i) => {
//   // Calculate page number to display
//   const pageNum = currentPage > 3 && totalPages > 5
//     ? currentPage - 2 + i
//     : i + 1;
    
//   // Only show if page is valid
//   if (pageNum > 0 && pageNum <= totalPages) {
//     return (
//       <button
//         key={pageNum}
//         onClick={() => paginate(pageNum)}
//         className={`px-3 py-1 rounded-md ${
//           currentPage === pageNum 
//             ? 'bg-blue-600 text-white' 
//             : 'hover:bg-blue-50'
//         }`}
//       >
//         {pageNum}
//       </button>
//     );
//   }
//   return null;
// })}

// {/* Show ellipsis and last page */}
// {currentPage < totalPages - 3 && <span className="px-2">...</span>}

// {currentPage < totalPages - 2 && (
//   <button
//     onClick={() => paginate(totalPages)}
//     className="px-3 py-1 rounded-md hover:bg-blue-50"
//   >
//     {totalPages}
//   </button>
// )}

// <button
//   onClick={goToNextPage}
//   disabled={currentPage === totalPages}
//   className={`p-2 ml-2 rounded-md ${
//     currentPage === totalPages 
//       ? 'text-gray-300 cursor-not-allowed' 
//       : 'text-blue-600 hover:bg-blue-50'
//   }`}
// >
//   <FaChevronRight />
// </button>
//                     </div>
//                   </nav>
//                 </div>
//               )}
//             </>
//           )}
//         </div>

//         {/* Assessment Detail View */}
//         {selectedResult && (
//           <div className="fixed inset-0 z-50 overflow-auto bg-black bg-opacity-50 flex items-center justify-center p-4">
//             <div className="bg-white rounded-xl shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
//               <div className="p-6 border-b border-gray-200">
//                 <div className="flex justify-between items-center">
//                   <h3 className="text-xl font-bold text-gray-800">{selectedResult.title}</h3>
//                   <button onClick={handleClose} className="text-gray-500 hover:text-gray-700">
//                     <FaTimes />
//                   </button>
//                 </div>
//               </div>
              
//               <div className="p-6">
//                 {/* Student Info */}
//                 {selectedResult.studentName && (
//                   <div className="mb-6 p-4 bg-blue-50 rounded-lg">
//                     <h4 className="font-medium text-blue-900 mb-2">Student Information</h4>
//                     <div className="grid grid-cols-2 gap-3">
//                       <div>
//                         <p className="text-sm text-gray-500">Name</p>
//                         <p className="font-medium">{selectedResult.studentName}</p>
//                       </div>
//                       {selectedResult.admissionNumber && (
//                         <div>
//                           <p className="text-sm text-gray-500">ID Number</p>
//                           <p className="font-medium">{selectedResult.admissionNumber}</p>
//                         </div>
//                       )}
//                       {selectedResult.classLevel && (
//                         <div>
//                           <p className="text-sm text-gray-500">Class</p>
//                           <p className="font-medium">{selectedResult.classLevel}</p>
//                         </div>
//                       )}
//                     </div>
//                   </div>
//                 )}
                
//                 {/* Assessment Details */}
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
//                   <div>
//                     <h4 className="font-medium text-gray-800 mb-3">Assessment Details</h4>
//                     <div className="space-y-2">
//                       <div>
//                         <p className="text-sm text-gray-500">Subject</p>
//                         <p className="font-medium">{selectedResult.subject}</p>
//                       </div>
//                       <div>
//                         <p className="text-sm text-gray-500">Assessment Type</p>
//                         <p className="font-medium">{selectedResult.assessmentType}</p>
//                       </div>
//                       {selectedResult.topic && (
//                         <div>
//                           <p className="text-sm text-gray-500">Topic</p>
//                           <p className="font-medium">{selectedResult.topic}</p>
//                         </div>
//                       )}
//                       {selectedResult.subtopic && (
//                         <div>
//                           <p className="text-sm text-gray-500">Sub-topic</p>
//                           <p className="font-medium">{selectedResult.subtopic}</p>
//                         </div>
//                       )}
//                       <div>
//                         <p className="text-sm text-gray-500">Date</p>
//                         <p className="font-medium">{formatDate(selectedResult.dueDate)}</p>
//                       </div>
//                       {selectedResult.duration && (
//                         <div>
//                           <p className="text-sm text-gray-500">Duration</p>
//                           <p className="font-medium">{selectedResult.duration}</p>
//                         </div>
//                       )}
//                     </div>
//                   </div>
                  
//                   <div>
//                     <h4 className="font-medium text-gray-800 mb-3">Performance Summary</h4>
//                     <div className="space-y-2">
//                       <div>
//                         <p className="text-sm text-gray-500">Score</p>
//                         <p className="font-medium">{selectedResult.obtainedMarks}/{selectedResult.totalMarks}</p>
//                       </div>
//                       <div>
//                         <p className="text-sm text-gray-500">Percentage</p>
//                         <p className="font-medium">
//                           {selectedResult.totalMarks ? ((selectedResult.obtainedMarks / selectedResult.totalMarks) * 100).toFixed(1) + '%' : 'N/A'}
//                         </p>
//                       </div>
//                       <div>
//                         <p className="text-sm text-gray-500">Performance Level</p>
//                         <span className={`px-2 py-1 text-xs rounded-full font-medium ${getPerformanceBadgeColor(selectedResult.performanceLevel)}`}>
//                           {selectedResult.performanceLevel}
//                         </span>
//                       </div>
//                       {selectedResult.weightage && (
//                         <div>
//                           <p className="text-sm text-gray-500">Weightage</p>
//                           <p className="font-medium">{selectedResult.weightage}</p>
//                         </div>
//                       )}
//                     </div>
//                   </div>
//                 </div>
                
//                 {/* Description */}
//                 {selectedResult.description && (
//                   <div className="mb-6">
//                     <h4 className="font-medium text-gray-800 mb-2">Description</h4>
//                     <p className="text-gray-700 whitespace-pre-line">{selectedResult.description}</p>
//                   </div>
//                 )}
                
//                 {/* Learning Outcomes */}
//                 {selectedResult.learningOutcomes && (
//                   <div className="mb-6">
//                     <h4 className="font-medium text-gray-800 mb-2">Learning Outcomes</h4>
//                     <p className="text-gray-700 whitespace-pre-line">{selectedResult.learningOutcomes}</p>
//                   </div>
//                 )}
                
//                 {/* Rubric */}
//                 {selectedResult.rubric && (
//                   <div className="mb-6">
//                     <h4 className="font-medium text-gray-800 mb-2">Assessment Rubric</h4>
//                     <p className="text-gray-700 whitespace-pre-line">{selectedResult.rubric}</p>
//                   </div>
//                 )}
//               </div>
              
//               <div className="p-6 border-t border-gray-200 flex justify-end">
//                 <button
//                   onClick={handleClose}
//                   className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
//                 >
//                   Close
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default AssessmentsResults;

