import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import { FaTrash, FaSchool, FaBuilding, FaUserTie, FaUsers, FaSearch, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import 'react-toastify/dist/ReactToastify.css';

const AllSchoolsList = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [schools, setSchools] = useState([]);
  const [filteredSchools, setFilteredSchools] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [schoolsPerPage] = useState(6);
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'ascending' });

  const DATA_EXPIRATION_TIME = 3600000; // 1 hour in milliseconds

  useEffect(() => {
    fetchSchools();
  }, []);

  useEffect(() => {
    // Filter and sort schools whenever search term or sort config changes
    const filtered = schools.filter(school => 
      school.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      school.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      school.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
      school.director.toLowerCase().includes(searchTerm.toLowerCase()) ||
      String(school.number_of_students).includes(searchTerm) ||
      school.plan.toLowerCase().includes(searchTerm.toLowerCase())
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
    
    setFilteredSchools(sortedData);
    setCurrentPage(1); // Reset to first page when filtering
  }, [searchTerm, schools, sortConfig]);

  const fetchSchools = async () => {
    setLoading(true);
    const storedData = localStorage.getItem('schools');
    const timestamp = localStorage.getItem('schools_timestamp');

    if (storedData && timestamp && (Date.now() - timestamp < DATA_EXPIRATION_TIME)) {
      const data = JSON.parse(storedData);
      setSchools(data);
      setFilteredSchools(data);
      setLoading(false);
    } else {
      try {
        const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/schools`);
        const data = response.data;
        setSchools(data);
        setFilteredSchools(data);
        localStorage.setItem('schools', JSON.stringify(data));
        localStorage.setItem('schools_timestamp', Date.now().toString());
      } catch (error) {
        console.error('Error fetching schools:', error);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this school?')) {
      try {
        await axios.delete(`${import.meta.env.VITE_REACT_APP_API_URL}/api/schools/${id}`);
        const updatedSchools = schools.filter(school => school.id !== id);
        setSchools(updatedSchools);
        localStorage.setItem('schools', JSON.stringify(updatedSchools));
        localStorage.setItem('schools_timestamp', Date.now().toString());
        toast.success('School deleted successfully!', {
          position: "top-center",
          autoClose: 2000,
          className: "responsive-toast"
        });
      } catch (error) {
        toast.error('Failed to delete school. Please try again.', {
          position: "top-center",
          className: "responsive-toast"
        });
      }
    }
  };

  const handleSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  // Get current schools for pagination
  const indexOfLastSchool = currentPage * schoolsPerPage;
  const indexOfFirstSchool = indexOfLastSchool - schoolsPerPage;
  const currentSchools = filteredSchools.slice(indexOfFirstSchool, indexOfLastSchool);
  const totalPages = Math.ceil(filteredSchools.length / schoolsPerPage);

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
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">School Management</h1>
          <p className="text-gray-600 mt-1">View and manage school information</p>
        </div>
        
        {/* Schools List with Search and Pagination */}
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-800 flex items-center mb-4 md:mb-0">
              <FaSchool className="mr-2 text-blue-600" />
              Schools List ({filteredSchools.length} total)
            </h2>
            
            {/* Search Bar */}
            <div className="relative w-full md:w-64">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <FaSearch className="text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search schools..."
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
              onClick={() => handleSort('name')}
              className={`text-sm px-3 py-1 rounded-full ${sortConfig.key === 'name' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
            >
              Name {sortConfig.key === 'name' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
            </button>
            <button 
              onClick={() => handleSort('location')}
              className={`text-sm px-3 py-1 rounded-full ${sortConfig.key === 'location' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
            >
              Location {sortConfig.key === 'location' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
            </button>
            <button 
              onClick={() => handleSort('number_of_students')}
              className={`text-sm px-3 py-1 rounded-full ${sortConfig.key === 'number_of_students' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
            >
              Students {sortConfig.key === 'number_of_students' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
            </button>
          </div>
          
          {loading ? (
            <div className="text-center py-10">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
              <p className="mt-3 text-gray-600">Loading schools...</p>
            </div>
          ) : filteredSchools.length === 0 ? (
            <div className="bg-gray-50 rounded-lg p-8 text-center">
              <div className="text-gray-400 text-4xl mb-3">
                <FaSchool className="mx-auto" />
              </div>
              <p className="text-gray-600 mb-2">No schools found</p>
              <p className="text-gray-500 text-sm">
                {searchTerm ? `No results matching "${searchTerm}"` : "No schools have been added yet"}
              </p>
            </div>
          ) : (
            <>
              {/* Schools Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {currentSchools.map((school) => (
                  <div key={school.id} className="bg-gray-50 rounded-lg p-4 sm:p-5 border border-gray-200 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="font-medium text-lg text-gray-900">{school.name}</h3>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleDelete(school.id)}
                          className="p-1.5 bg-red-100 text-red-600 rounded hover:bg-red-200 transition-colors"
                          title="Delete"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </div>
                    
                    <div className="space-y-2 text-sm">
                      <p className="flex items-center text-gray-700">
                        <FaBuilding className="mr-2 text-gray-500" /> 
                        <span className="font-semibold mr-1">Location:</span> {school.location}
                      </p>
                      <p className="text-gray-700 ml-6">{school.address}</p>
                      <p className="flex items-center text-gray-700">
                        <FaUserTie className="mr-2 text-gray-500" /> 
                        <span className="font-semibold mr-1">Director:</span> {school.director}
                      </p>
                      <p className="flex items-center text-gray-700">
                        <FaUsers className="mr-2 text-gray-500" /> 
                        <span className="font-semibold mr-1">Students:</span> {school.number_of_students}
                      </p>
                      <div className="mt-2 pt-2 border-t border-gray-200">
                        <div className="flex items-center justify-between">
                          <span className="text-gray-700 font-semibold">Plan:</span>
                          <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${
                            school.plan === 'Basic' ? 'bg-gray-100 text-gray-800' :
                            school.plan === 'Standard' ? 'bg-blue-100 text-blue-800' :
                            school.plan === 'Premium' ? 'bg-purple-100 text-purple-800' :
                            'bg-amber-100 text-amber-800'
                          }`}>
                            {school.plan}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Pagination Controls */}
              {filteredSchools.length > schoolsPerPage && (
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
              <div className="text-center text-sm text-gray-500 mt-4">
                Showing {indexOfFirstSchool + 1} to {Math.min(indexOfLastSchool, filteredSchools.length)} of {filteredSchools.length} schools
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AllSchoolsList;

