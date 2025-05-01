import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FaBullhorn, FaCalendarAlt, FaSearch, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const Communication = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [communications, setCommunications] = useState([]);
  const [filteredCommunications, setFilteredCommunications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [communicationsPerPage] = useState(6);
  const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'descending' });
 
  useEffect(() => {
    fetchCommunications();
  }, []);

  useEffect(() => {
    // Filter communications based on search term
    const filtered = communications.filter(communication => 
      communication.announcement?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      communication.section?.toLowerCase().includes(searchTerm.toLowerCase())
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
    
    setFilteredCommunications(sortedData);
    setCurrentPage(1); // Reset to first page when filtering
  }, [searchTerm, communications, sortConfig]);

  const fetchCommunications = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/announcements`);
      setCommunications(response.data);
      setFilteredCommunications(response.data);
    } catch (error) {
      console.error('Error fetching announcements:', error);
      // Removed toast notification for fetch error to match Students component
    } finally {
      setLoading(false);
    }
  };

  const handleSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  // Get current communications for pagination
  const indexOfLastCommunication = currentPage * communicationsPerPage;
  const indexOfFirstCommunication = indexOfLastCommunication - communicationsPerPage;
  const currentCommunications = filteredCommunications.slice(indexOfFirstCommunication, indexOfLastCommunication);
  const totalPages = Math.ceil(filteredCommunications.length / communicationsPerPage);

  // Change page
  const paginate = (pageNumber) => setCurrentPage(pageNumber);
  const goToNextPage = () => setCurrentPage(prev => Math.min(prev + 1, totalPages));
  const goToPreviousPage = () => setCurrentPage(prev => Math.max(prev - 1, 1));

  return (
    <div className={`flex min-h-screen ${sidebarOpen ? 'lg:pl-36' : ''} transition-all duration-300`}>
      <div className="flex-1 p-4 sm:p-6 max-w-7xl mx-auto">
        {/* Custom Toast Container with responsive styling */}
        <ToastContainer 
          position="top-center"
          autoClose={2000}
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
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Communications</h1>
          <p className="text-gray-600 mt-1">View school announcements and communications</p>
        </div>
        
        {/* Communications List with Search and Sorting */}
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-800 flex items-center mb-4 md:mb-0">
              <FaBullhorn className="mr-2 text-blue-600" />
              Announcements ({filteredCommunications.length} total)
            </h2>
            
            {/* Search Bar */}
            <div className="relative w-full md:w-64">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <FaSearch className="text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search announcements..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
          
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
              onClick={() => handleSort('section')}
              className={`text-sm px-3 py-1 rounded-full ${sortConfig.key === 'section' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
            >
              Section {sortConfig.key === 'section' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
            </button>
          </div>
          
          {loading ? (
            <div className="text-center py-10">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
              <p className="mt-3 text-gray-600">Loading announcements...</p>
            </div>
          ) : filteredCommunications.length === 0 ? (
            <div className="bg-gray-50 rounded-lg p-8 text-center">
              <div className="text-gray-400 text-4xl mb-3">
                <FaBullhorn className="mx-auto" />
              </div>
              <p className="text-gray-600 mb-2">No announcements found</p>
              <p className="text-gray-500 text-sm">
                {searchTerm ? `No results matching "${searchTerm}"` : "No communications have been posted yet"}
              </p>
            </div>
          ) : (
            <>
              {/* Communication Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                {currentCommunications.map((communication) => (
                  <div
                    key={communication.id}
                    className="bg-white rounded-lg border border-gray-200 hover:shadow-md transition-all duration-200 overflow-hidden"
                  >
                    <div className="p-4 sm:p-5">
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="text-lg font-medium text-gray-900 line-clamp-2">{communication.announcement}</h3>
                        <span className="px-2.5 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium flex items-center">
                          {communication.section}
                        </span>
                      </div>
                      
                      <div className="flex items-center text-sm text-gray-500 mt-3 pt-3 border-t border-gray-100">
                        <FaCalendarAlt className="mr-2 text-gray-400" />
                        {communication.date ? new Date(communication.date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        }) : 'Date not specified'}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Pagination Controls */}
              {filteredCommunications.length > communicationsPerPage && (
                <div className="flex justify-center mt-6 sm:mt-8">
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
              {filteredCommunications.length > 0 && (
                <div className="text-center text-sm text-gray-500 mt-4">
                  Showing {indexOfFirstCommunication + 1} to {Math.min(indexOfLastCommunication, filteredCommunications.length)} of {filteredCommunications.length} announcements
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Communication;
