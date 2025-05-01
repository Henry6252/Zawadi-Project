import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaGraduationCap, FaSearch, FaInfoCircle, FaTimes, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const AssessmentsResults = () => {
  const [activeTab, setActiveTab] = useState('summative'); // Default to Summative results
  const [results, setResults] = useState([]);
  const [filteredResults, setFilteredResults] = useState([]);
  const [selectedResult, setSelectedResult] = useState(null); // State to track the selected assessment
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [resultsPerPage] = useState(6);
  const [sortConfig, setSortConfig] = useState({ key: 'dueDate', direction: 'descending' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch results based on the active tab
    const fetchResults = async () => {
      setLoading(true);
      const url =
        activeTab === 'summative'
          ? `${import.meta.env.VITE_REACT_APP_API_URL}/api/summative-teacher-assessments`
          : `${import.meta.env.VITE_REACT_APP_API_URL}/api/formative-teacher-assessments`;

      try {
        const response = await axios.get(url);
        setResults(response.data);
        setFilteredResults(response.data);
      } catch (error) {
        console.error('Error fetching results:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [activeTab]);

  useEffect(() => {
    // Filter results when search term changes
    const filtered = results.filter(result => 
      (result.title && result.title.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (result.subject && result.subject.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (result.description && result.description.toLowerCase().includes(searchTerm.toLowerCase()))
    );
    
    // Sort the filtered results
    const sortedData = [...filtered].sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) {
        return sortConfig.direction === 'ascending' ? -1 : 1;
      }
      if (a[sortConfig.key] > b[sortConfig.key]) {
        return sortConfig.direction === 'ascending' ? 1 : -1;
      }
      return 0;
    });
    
    setFilteredResults(sortedData);
    setCurrentPage(1); // Reset to first page when filtering
  }, [searchTerm, results, sortConfig]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSelectedResult(null);
  };

  const handleRowClick = (result) => {
    setSelectedResult(result); // Set the selected assessment
  };

  const handleClose = () => {
    setSelectedResult(null); // Close the details card
  };

  const handleSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  // Get current results for pagination
  const indexOfLastResult = currentPage * resultsPerPage;
  const indexOfFirstResult = indexOfLastResult - resultsPerPage;
  const currentResults = filteredResults.slice(indexOfFirstResult, indexOfLastResult);
  const totalPages = Math.ceil(filteredResults.length / resultsPerPage);

  // Change page
  const paginate = (pageNumber) => setCurrentPage(pageNumber);
  const goToNextPage = () => setCurrentPage(prev => Math.min(prev + 1, totalPages));
  const goToPreviousPage = () => setCurrentPage(prev => Math.max(prev - 1, 1));

  // Format date function
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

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
              activeTab === 'summative'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
            onClick={() => handleTabChange('summative')}
          >
            Summative Results
          </button>
          <button
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === 'formative'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
            onClick={() => handleTabChange('formative')}
          >
            Formative Results
          </button>
        </div>

        {/* Search & Sort Controls */}
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-800 mb-3 sm:mb-0">
              {activeTab === 'summative' ? 'Summative Assessments' : 'Formative Assessments'}
              <span className="ml-2 text-sm text-gray-500">({filteredResults.length} total)</span>
            </h2>
            
            {/* Search Bar */}
            <div className="relative w-full sm:w-64">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <FaSearch className="text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search assessments..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
          
          {/* Sort Controls */}
          <div className="flex flex-wrap gap-2">
            <span className="text-sm text-gray-600">Sort by:</span>
            <button 
              onClick={() => handleSort('title')}
              className={`text-sm px-3 py-1 rounded-full ${sortConfig.key === 'title' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
            >
              Title {sortConfig.key === 'title' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
            </button>
            <button 
              onClick={() => handleSort('subject')}
              className={`text-sm px-3 py-1 rounded-full ${sortConfig.key === 'subject' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
            >
              Subject {sortConfig.key === 'subject' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
            </button>
            <button 
              onClick={() => handleSort('dueDate')}
              className={`text-sm px-3 py-1 rounded-full ${sortConfig.key === 'dueDate' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
            >
              Date {sortConfig.key === 'dueDate' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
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
          ) : filteredResults.length === 0 ? (
            <div className="bg-gray-50 rounded-lg p-8 text-center">
              <div className="text-gray-400 text-4xl mb-3">
                <FaGraduationCap className="mx-auto" />
              </div>
              <p className="text-gray-600 mb-2">No assessments found</p>
              <p className="text-gray-500 text-sm">
                {searchTerm ? `No results matching "${searchTerm}"` : `No ${activeTab} assessments available`}
              </p>
            </div>
          ) : (
            <>
              {/* Assessment Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {currentResults.map((result) => (
                  <div
                    key={result.id}
                    className="bg-gray-50 rounded-lg p-4 border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                    onClick={() => handleRowClick(result)}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-medium text-lg text-gray-900 line-clamp-1">{result.title || 'Untitled Assessment'}</h3>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        result.assessmentType === 'Quiz' ? 'bg-green-100 text-green-700' : 
                        result.assessmentType === 'Exam' ? 'bg-red-100 text-red-700' : 
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {result.assessmentType || activeTab}
                      </span>
                    </div>
                    
                    <p className="text-gray-600 text-sm mb-2 line-clamp-2">{result.description || 'No description available'}</p>
                    
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>
                        <span className="text-gray-500">Subject:</span>
                        <p className="font-medium">{result.subject || 'N/A'}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Date:</span>
                        <p className="font-medium">{formatDate(result.dueDate)}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Marks:</span>
                        <p className="font-medium">
                          {result.obtainedMarks || '0'}/{result.totalMarks || '0'}
                        </p>
                      </div>
                      <div>
                        <span className="text-gray-500">Duration:</span>
                        <p className="font-medium">{result.duration || 'N/A'}</p>
                      </div>
                    </div>
                    
                    <div className="mt-3 flex justify-end">
                      <button 
                        className="text-blue-600 text-sm flex items-center hover:text-blue-800"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRowClick(result);
                        }}
                      >
                        <FaInfoCircle className="mr-1" /> View Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Pagination Controls */}
              {filteredResults.length > resultsPerPage && (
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
                Showing {indexOfFirstResult + 1} to {Math.min(indexOfLastResult, filteredResults.length)} of {filteredResults.length} assessments
              </div>
            </>
          )}
        </div>

        {/* Assessment Details Modal */}
        {selectedResult && (
          <div className="fixed top-0 left-0 w-full h-full bg-gray-800 bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-lg p-6 relative w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <button
                className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
                onClick={handleClose}
              >
                <FaTimes className="text-xl" />
              </button>
              
              <h3 className="text-xl font-bold mb-4 pr-8">{selectedResult.title || 'Assessment Details'}</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <span className="text-gray-500 text-sm">Description</span>
                  <p className="font-medium">{selectedResult.description || 'No description available'}</p>
                </div>
                <div>
                  <span className="text-gray-500 text-sm">Subject</span>
                  <p className="font-medium">{selectedResult.subject || 'N/A'}</p>
                </div>
                <div>
                  <span className="text-gray-500 text-sm">Date</span>
                  <p className="font-medium">{formatDate(selectedResult.dueDate)}</p>
                </div>
                <div>
                  <span className="text-gray-500 text-sm">Duration</span>
                  <p className="font-medium">{selectedResult.duration || 'N/A'}</p>
                </div>
                <div>
                  <span className="text-gray-500 text-sm">Assessment Type</span>
                  <p className="font-medium">{selectedResult.assessmentType || activeTab}</p>
                </div>
                <div>
                  <span className="text-gray-500 text-sm">Weightage</span>
                  <p className="font-medium">{selectedResult.weightage || 'N/A'}</p>
                </div>
              </div>
              
              {/* Score Section */}
              <div className="bg-blue-50 rounded-lg p-4 mb-4">
                <h4 className="font-semibold text-blue-800 mb-2">Performance Summary</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-gray-600 text-sm">Total Marks</span>
                    <p className="font-bold text-lg">{selectedResult.totalMarks || '0'}</p>
                  </div>
                  <div>
                    <span className="text-gray-600 text-sm">Obtained Marks</span>
                    <p className="font-bold text-lg">{selectedResult.obtainedMarks || '0'}</p>
                  </div>
                  <div>
                    <span className="text-gray-600 text-sm">Percentage</span>
                    <p className="font-bold text-lg">
                      {selectedResult.totalMarks ? 
                        `${Math.round((selectedResult.obtainedMarks / selectedResult.totalMarks) * 100)}%` : 
                        'N/A'}
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-600 text-sm">Status</span>
                    <p className={`font-bold text-lg ${
                      selectedResult.totalMarks && (selectedResult.obtainedMarks / selectedResult.totalMarks) >= 0.5 ? 
                      'text-green-600' : 'text-red-600'
                    }`}>
                      {selectedResult.totalMarks && (selectedResult.obtainedMarks / selectedResult.totalMarks) >= 0.5 ? 
                        'Passed' : 'Needs Improvement'}
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Learning Outcomes Section */}
              <div className="mb-4">
                <h4 className="font-semibold mb-2">Learning Outcomes</h4>
                <p className="text-gray-700">{selectedResult.learningOutcomes || 'No learning outcomes specified'}</p>
              </div>
              
              {/* Rubric Section */}
              <div>
                <h4 className="font-semibold mb-2">Assessment Rubric</h4>
                <p className="text-gray-700">{selectedResult.rubric || 'No rubric information available'}</p>
              </div>
              
              <div className="mt-6 flex justify-end">
                <button
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  onClick={handleClose}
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
