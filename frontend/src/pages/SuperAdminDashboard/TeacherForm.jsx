import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FaTrash, FaEdit, FaUserTie, FaEnvelope, FaLock, FaSchool, FaSearch, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const TeachersForm = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [newTeacher, setNewTeacher] = useState({
    username: '',
    email: '',
    password: '',
    school_id: '',
  });
  const [teachers, setTeachers] = useState([]);
  const [filteredTeachers, setFilteredTeachers] = useState([]);
  const [schools, setSchools] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editingTeacher, setEditingTeacher] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [teachersPerPage] = useState(9);
  const [sortConfig, setSortConfig] = useState({ key: 'username', direction: 'ascending' });
  const [loading, setLoading] = useState(true);

  // Cache expiration time
  const CACHE_EXPIRATION_TIME = 5 * 60 * 1000; // 5 minutes

  useEffect(() => {
    fetchTeachers();
    fetchSchools();
  }, []);

  useEffect(() => {
    // Filter and sort teachers whenever search term or sort config changes
    const filtered = teachers.filter(teacher => 
      teacher.username?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      teacher.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      teacher.school_name?.toLowerCase().includes(searchTerm.toLowerCase())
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
    
    setFilteredTeachers(sortedData);
    setCurrentPage(1); // Reset to first page when filtering
  }, [searchTerm, teachers, sortConfig]);

  const fetchTeachers = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/teachers`);
      setTeachers(response.data);
      setFilteredTeachers(response.data);
    } catch (error) {
      console.error('Error fetching teachers:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchSchools = async () => {
    try {
      const cachedSchools = localStorage.getItem('schools');
      const cacheTimestamp = localStorage.getItem('schools_cache_timestamp');
      
      if (cachedSchools && cacheTimestamp) {
        const cacheAge = Date.now() - parseInt(cacheTimestamp, 10);
        if (cacheAge < CACHE_EXPIRATION_TIME) {
          setSchools(JSON.parse(cachedSchools));
          return;
        }
      }
      
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/schools`);
      setSchools(response.data);
      localStorage.setItem('schools', JSON.stringify(response.data));
      localStorage.setItem('schools_cache_timestamp', Date.now().toString());
    } catch (error) {
      console.error('Error fetching schools:', error);
    }
  };

  const resetForm = () => {
    setNewTeacher({
      username: '',
      email: '',
      password: '',
      school_id: '',
    });
    setIsEditing(false);
    setEditingTeacher(null);
  };

  const handleAddTeacher = async (e) => {
    e.preventDefault();
    const { username, email, password, school_id } = newTeacher;

    if (
      username.trim() !== '' &&
      email.trim() !== '' &&
      password.trim() !== '' &&
      school_id !== ''
    ) {
      try {
        if (isEditing) {
          const response = await axios.put(
            `${import.meta.env.VITE_REACT_APP_API_URL}/api/teachers/${editingTeacher.id}`, 
            newTeacher
          );
          setTeachers(teachers.map((teacher) => (teacher.id === editingTeacher.id ? response.data : teacher)));
          toast.success('Teacher updated successfully', { 
            autoClose: 2000,
            position: "top-center",
            className: "responsive-toast"
          });
        } else {
          const response = await axios.post(
            `${import.meta.env.VITE_REACT_APP_API_URL}/api/users/create-teacher`, 
            newTeacher
          );
          // Adding the new teacher to the teachers list
          // Assuming the API returns the created teacher
          if (response.data.teacher) {
            setTeachers([...teachers, response.data.teacher]);
          }
          toast.success('Teacher added successfully', { 
            autoClose: 2000,
            position: "top-center",
            className: "responsive-toast"
          });
        }
        resetForm();
        
        // Clear cached schools
        localStorage.removeItem('schools');
        localStorage.removeItem('schools_cache_timestamp');
      } catch (error) {
        console.error('Error saving teacher:', error.response?.data || error.message);
        toast.error(isEditing ? 'Failed to update teacher' : 'Failed to add teacher', {
          position: "top-center",
          className: "responsive-toast"
        });
      }
    } else {
      toast.error('Please fill in all required fields', {
        position: "top-center",
        className: "responsive-toast"
      });
    }
  };

  const handleDeleteTeacher = async (id) => {
    if (window.confirm('Are you sure you want to delete this teacher?')) {
      try {
        await axios.delete(`${import.meta.env.VITE_REACT_APP_API_URL}/api/teachers/${id}`);
        setTeachers(teachers.filter((teacher) => teacher.id !== id));
        toast.success('Teacher deleted successfully', { 
          autoClose: 2000,
          position: "top-center",
          className: "responsive-toast"
        });
      } catch (error) {
        console.error('Error deleting teacher:', error);
        toast.error('Failed to delete teacher', {
          position: "top-center",
          className: "responsive-toast"
        });
      }
    }
  };

  const handleEditTeacher = (teacher) => {
    setIsEditing(true);
    setEditingTeacher(teacher);
    setNewTeacher({
      username: teacher.username,
      email: teacher.email,
      password: '',  // Clear password for security
      school_id: teacher.school_id,
    });
    
    // Scroll to form
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  // Get current teachers for pagination
  const indexOfLastTeacher = currentPage * teachersPerPage;
  const indexOfFirstTeacher = indexOfLastTeacher - teachersPerPage;
  const currentTeachers = filteredTeachers.slice(indexOfFirstTeacher, indexOfLastTeacher);
  const totalPages = Math.ceil(filteredTeachers.length / teachersPerPage);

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
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Teacher Management</h1>
          <p className="text-gray-600 mt-1">Add, edit, and manage teacher information</p>
        </div>
        
        {/* Form Card */}
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-6 sm:mb-8">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 flex items-center"> 
            <FaUserTie className="mr-2 text-blue-600" />
            {isEditing ? 'Edit Teacher' : 'Add New Teacher'}
          </h2>
          
          <form onSubmit={handleAddTeacher} className="space-y-4 sm:space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {/* Teacher Info Section */}
              <div className="space-y-4 sm:space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <FaUserTie className="inline mr-2" />
                    Username<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Enter username"
                    name="username"
                    value={newTeacher.username}
                    onChange={(e) => setNewTeacher({ ...newTeacher, username: e.target.value })}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <FaEnvelope className="inline mr-2" />
                    Email<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    placeholder="Enter email address"
                    name="email"
                    value={newTeacher.email}
                    onChange={(e) => setNewTeacher({ ...newTeacher, email: e.target.value })}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  />
                </div>
              </div>
              
              {/* Additional Info Section */}
              <div className="space-y-4 sm:space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <FaLock className="inline mr-2" />
                    Password{isEditing ? '' : <span className="text-red-500">*</span>}
                    {isEditing && <span className="text-xs text-gray-500 ml-2">(Leave blank to keep unchanged)</span>}
                  </label>
                  <input
                    type="password"
                    placeholder={isEditing ? "Enter new password (optional)" : "Enter password"}
                    name="password"
                    value={newTeacher.password}
                    onChange={(e) => setNewTeacher({ ...newTeacher, password: e.target.value })}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                    required={!isEditing}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <FaSchool className="inline mr-2" />
                    School Assignment<span className="text-red-500">*</span>
                  </label>
                  <select
                    name="school_id"
                    value={newTeacher.school_id}
                    onChange={(e) => setNewTeacher({ ...newTeacher, school_id: e.target.value })}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white"
                  >
                    <option value="" disabled>Select school</option>
                    {schools.map((school) => (
                      <option key={school.id} value={school.id}>
                        {school.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-3 sm:space-y-0 pt-4">
              <button
                type="submit"
                className="p-3 bg-blue-600 text-white rounded-lg text-md font-medium hover:bg-blue-700 transition-colors flex items-center justify-center"
              >
                {isEditing ? 'Update Teacher' : 'Add Teacher'}
              </button>
              
              {isEditing && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="p-3 bg-gray-200 text-gray-800 rounded-lg text-md font-medium hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>
        
        {/* Teachers List with Search and Pagination */}
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-800 flex items-center mb-4 md:mb-0">
              <FaUserTie className="mr-2 text-blue-600" />
              Teachers List ({filteredTeachers.length} total)
            </h2>
            
            {/* Search Bar */}
            <div className="relative w-full md:w-64">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <FaSearch className="text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search teachers..."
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
              onClick={() => handleSort('username')}
              className={`text-sm px-3 py-1 rounded-full ${sortConfig.key === 'username' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
            >
              Username {sortConfig.key === 'username' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
            </button>
            <button 
              onClick={() => handleSort('email')}
              className={`text-sm px-3 py-1 rounded-full ${sortConfig.key === 'email' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
            >
              Email {sortConfig.key === 'email' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
            </button>
            <button 
              onClick={() => handleSort('school_name')}
              className={`text-sm px-3 py-1 rounded-full ${sortConfig.key === 'school_name' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
            >
              School {sortConfig.key === 'school_name' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
            </button>
          </div>
          
          {loading ? (
            <div className="text-center py-10">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
              <p className="mt-3 text-gray-600">Loading teachers...</p>
            </div>
          ) : filteredTeachers.length === 0 ? (
            <div className="bg-gray-50 rounded-lg p-8 text-center">
              <div className="text-gray-400 text-4xl mb-3">
                <FaUserTie className="mx-auto" />
              </div>
              <p className="text-gray-600 mb-2">No teachers found</p>
              <p className="text-gray-500 text-sm">
                {searchTerm ? `No results matching "${searchTerm}"` : "No teachers have been added yet"}
              </p>
            </div>
          ) : (
            <>
              {/* Teachers Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {currentTeachers.map((teacher) => (
                  <div key={teacher.id} className="bg-gray-50 rounded-lg p-4 sm:p-5 border border-gray-200 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="font-medium text-lg text-gray-900">{teacher.username}</h3>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleEditTeacher(teacher)}
                          className="p-1.5 bg-amber-100 text-amber-600 rounded hover:bg-amber-200 transition-colors"
                          title="Edit"
                        >
                          <FaEdit />
                        </button>
                        <button
                          onClick={() => handleDeleteTeacher(teacher.id)}
                          className="p-1.5 bg-red-100 text-red-600 rounded hover:bg-red-200 transition-colors"
                          title="Delete"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </div>
                    
                    <div className="space-y-2 text-sm">
                      <p className="flex items-center text-gray-700">
                        <FaEnvelope className="mr-2 text-gray-500" /> 
                        <span className="font-semibold mr-1">Email:</span> {teacher.email}
                      </p>
                      <p className="flex items-center text-gray-700">
                        <FaSchool className="mr-2 text-gray-500" /> 
                        <span className="font-semibold mr-1">School:</span> {teacher.school_name || 'Not assigned'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Pagination Controls */}
              {filteredTeachers.length > teachersPerPage && (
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
                Showing {indexOfFirstTeacher + 1} to {Math.min(indexOfLastTeacher, filteredTeachers.length)} of {filteredTeachers.length} teachers
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default TeachersForm;