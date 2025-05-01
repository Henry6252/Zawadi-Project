import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaCommentAlt, FaSearch, FaCalendarAlt, FaUserGraduate, FaChevronLeft, FaChevronRight, FaSort } from 'react-icons/fa';

const Feedback = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [filteredFeedbacks, setFilteredFeedbacks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [feedbacksPerPage] = useState(5);
  const [sortConfig, setSortConfig] = useState({ key: 'created_at', direction: 'descending' });
  const [selectedFeedback, setSelectedFeedback] = useState(null);

  // Get token and student ID from localStorage
  const token = localStorage.getItem('token');
  const studentId = localStorage.getItem('student_id');

  useEffect(() => {
    const fetchFeedbacks = async () => {
      setLoading(true);
      try {
        const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/feedbacks`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          params: {
            student_id: studentId,
          },
        });
        setFeedbacks(response.data);
        setFilteredFeedbacks(response.data);
      } catch (error) {
        console.error('Failed to fetch feedbacks', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeedbacks();
  }, [token, studentId]);

  useEffect(() => {
    // Filter feedbacks when search term changes
    const filtered = feedbacks.filter(feedback => 
      (feedback.title && feedback.title.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (feedback.content && feedback.content.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (feedback.subject && feedback.subject.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (feedback.teacher_name && feedback.teacher_name.toLowerCase().includes(searchTerm.toLowerCase()))
    );
    
    // Sort the filtered feedbacks
    const sortedData = [...filtered].sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) {
        return sortConfig.direction === 'ascending' ? -1 : 1;
      }
      if (a[sortConfig.key] > b[sortConfig.key]) {
        return sortConfig.direction === 'ascending' ? 1 : -1;
      }
      return 0;
    });
    
    setFilteredFeedbacks(sortedData);
    setCurrentPage(1); // Reset to first page when filtering
  }, [searchTerm, feedbacks, sortConfig]);

  const handleSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  const viewFeedbackDetails = (feedback) => {
    setSelectedFeedback(feedback);
  };

  const closeFeedbackDetails = () => {
    setSelectedFeedback(null);
  };

  // Format date function
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Get current feedbacks for pagination
  const indexOfLastFeedback = currentPage * feedbacksPerPage;
  const indexOfFirstFeedback = indexOfLastFeedback - feedbacksPerPage;
  const currentFeedbacks = filteredFeedbacks.slice(indexOfFirstFeedback, indexOfLastFeedback);
  const totalPages = Math.ceil(filteredFeedbacks.length / feedbacksPerPage);

  // Change page
  const paginate = (pageNumber) => setCurrentPage(pageNumber);
  const goToNextPage = () => setCurrentPage(prev => Math.min(prev + 1, totalPages));
  const goToPreviousPage = () => setCurrentPage(prev => Math.max(prev - 1, 1));
  
  // Get feedback category color
  const getCategoryColor = (category) => {
    switch(category?.toLowerCase()) {
      case 'academic':
        return 'bg-blue-100 text-blue-700';
      case 'behavior':
        return 'bg-amber-100 text-amber-700';
      case 'achievement':
        return 'bg-green-100 text-green-700';
      case 'improvement':
        return 'bg-purple-100 text-purple-700';
      case 'concern':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="flex min-h-screen lg:pl-36 transition-all duration-300">
      <div className="flex-1 p-4 sm:p-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 flex items-center">
            <FaCommentAlt className="mr-2 text-blue-600" />
            Teacher Feedback
          </h1>
          <p className="text-gray-600 mt-1">View feedback and comments from your teachers</p>
        </div>

        {/* Search & Filter Section */}
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-800 mb-3 sm:mb-0">
              All Feedback
              <span className="ml-2 text-sm text-gray-500">({filteredFeedbacks.length} total)</span>
            </h2>
            
            {/* Search Bar */}
            <div className="relative w-full sm:w-64">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <FaSearch className="text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search feedback..."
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
              onClick={() => handleSort('created_at')}
              className={`text-sm px-3 py-1 rounded-full ${sortConfig.key === 'created_at' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
            >
              Date {sortConfig.key === 'created_at' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
            </button>
            <button 
              onClick={() => handleSort('title')}
              className={`text-sm px-3 py-1 rounded-full ${sortConfig.key === 'title' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
            >
              Title {sortConfig.key === 'title' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
            </button>
            <button 
              onClick={() => handleSort('teacher_name')}
              className={`text-sm px-3 py-1 rounded-full ${sortConfig.key === 'teacher_name' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
            >
              Teacher {sortConfig.key === 'teacher_name' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
            </button>
          </div>
        </div>

        {/* Feedback List */}
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6">
          {loading ? (
            <div className="text-center py-10">
              <div className="inline-block animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-blue-500"></div>
              <p className="mt-3 text-gray-600">Loading feedback...</p>
            </div>
          ) : filteredFeedbacks.length === 0 ? (
            <div className="bg-gray-50 rounded-lg p-8 text-center">
              <div className="text-gray-400 text-4xl mb-3">
                <FaCommentAlt className="mx-auto" />
              </div>
              <p className="text-gray-600 mb-2">No feedback found</p>
              <p className="text-gray-500 text-sm">
                {searchTerm ? `No results matching "${searchTerm}"` : "You don't have any feedback yet"}
              </p>
            </div>
          ) : (
            <>
              <div className="space-y-4">
                {currentFeedbacks.map((feedback) => (
                  <div 
                    key={feedback.feedback_id || feedback.id} 
                    className="bg-gray-50 rounded-lg p-4 border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                    onClick={() => viewFeedbackDetails(feedback)}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-medium text-lg text-gray-900">{feedback.title || 'Untitled Feedback'}</h3>
                      {feedback.category && (
                        <span className={`px-2 py-1 text-xs rounded-full ${getCategoryColor(feedback.category)}`}>
                          {feedback.category}
                        </span>
                      )}
                    </div>
                    
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">{feedback.content || 'No content available'}</p>
                    
                    <div className="flex flex-wrap justify-between text-sm text-gray-500">
                      <div className="flex items-center mb-2 mr-4">
                        <FaUserGraduate className="mr-1" />
                        <span>{feedback.teacher_name || 'Teacher'}</span>
                      </div>
                      <div className="flex items-center mb-2">
                        <FaCalendarAlt className="mr-1" />
                        <span>{formatDate(feedback.created_at || feedback.date)}</span>
                      </div>
                    </div>
                    
                    {feedback.subject && (
                      <div className="mt-2">
                        <span className="inline-block bg-gray-200 rounded-full px-3 py-1 text-xs font-semibold text-gray-700">
                          {feedback.subject}
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
              
              {/* Pagination Controls */}
              {filteredFeedbacks.length > feedbacksPerPage && (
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
                Showing {indexOfFirstFeedback + 1} to {Math.min(indexOfLastFeedback, filteredFeedbacks.length)} of {filteredFeedbacks.length} feedbacks
              </div>
            </>
          )}
        </div>
      </div>
      
      {/* Feedback Details Modal */}
      {selectedFeedback && (
        <div className="fixed top-0 left-0 w-full h-full bg-gray-800 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 relative w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <button
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
              onClick={closeFeedbackDetails}
            >
              <span className="text-xl font-medium">×</span>
            </button>
            
            <div className="mb-4">
              <h3 className="text-xl font-bold pr-8">{selectedFeedback.title || 'Feedback Details'}</h3>
              {selectedFeedback.category && (
                <span className={`px-2 py-1 text-xs rounded-full ${getCategoryColor(selectedFeedback.category)} inline-block mt-2`}>
                  {selectedFeedback.category}
                </span>
              )}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 text-sm">
              <div>
                <span className="text-gray-500">From</span>
                <p className="font-medium">{selectedFeedback.teacher_name || 'Teacher'}</p>
              </div>
              <div>
                <span className="text-gray-500">Date</span>
                <p className="font-medium">{formatDate(selectedFeedback.created_at || selectedFeedback.date)}</p>
              </div>
              {selectedFeedback.subject && (
                <div>
                  <span className="text-gray-500">Subject</span>
                  <p className="font-medium">{selectedFeedback.subject}</p>
                </div>
              )}
              {selectedFeedback.assessment_title && (
                <div>
                  <span className="text-gray-500">Related Assessment</span>
                  <p className="font-medium">{selectedFeedback.assessment_title}</p>
                </div>
              )}
            </div>
            
            <div className="bg-gray-50 rounded-lg p-4 mb-4">
              <h4 className="font-semibold mb-2">Feedback Content</h4>
              <p className="text-gray-700 whitespace-pre-line">{selectedFeedback.content || 'No content available'}</p>
            </div>
            
            {selectedFeedback.action_items && (
              <div className="mb-4">
                <h4 className="font-semibold mb-2">Action Items</h4>
                <ul className="list-disc pl-5 space-y-1 text-gray-700">
                  {selectedFeedback.action_items.split('\n').map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
            
            {selectedFeedback.attachments && selectedFeedback.attachments.length > 0 && (
              <div className="mb-4">
                <h4 className="font-semibold mb-2">Attachments</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedFeedback.attachments.map((attachment, index) => (
                    <a 
                      key={index} 
                      href={attachment.url} 
                      className="flex items-center px-3 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 text-sm"
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      <span className="mr-2">📎</span>
                      {attachment.name || `Attachment ${index + 1}`}
                    </a>
                  ))}
                </div>
              </div>
            )}
            
            <div className="mt-6 flex justify-end">
              <button
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                onClick={closeFeedbackDetails}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Feedback;
