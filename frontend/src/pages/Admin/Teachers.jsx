import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FaUserTie, FaEnvelope, FaPhone, FaHome, FaBook, FaGraduationCap, FaBriefcase, FaStar, FaEdit, FaTrash, FaSearch } from 'react-icons/fa';

const Teachers = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [newTeacher, setNewTeacher] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    subject: '',
    qualification: '',
    experience: '',
    performance: '',
  });
  const [teachers, setTeachers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [teacherToDelete, setTeacherToDelete] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredTeachers, setFilteredTeachers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [teachersPerPage] = useState(8);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // CBC Curriculum Subjects
  const cbcSubjects = [
    "Mathematics",
    "English",
    "Kiswahili",
    "Science and Technology",
    "Social Studies",
    "Creative Arts",
    "Physical and Health Education",
    "Religious Education (CRE/IRE/HRE)",
    "Home Science",
    "Agriculture",
    "Music",
    "Art and Craft",
    "Indigenous Languages",
    "Foreign Languages (French, German, Chinese)",
    "Digital Literacy",
    "Pre-Technical Studies",
    "Business Studies"
  ];

  // Qualification options
  const qualificationOptions = [
    "Diploma in Education",
    "Bachelor of Education (B.Ed)",
    "Bachelor of Arts with PGDE",
    "Bachelor of Science with PGDE",
    "Master of Education (M.Ed)",
    "Doctor of Philosophy (Ph.D) in Education",
    "Higher Diploma in Education",
    "Certificate in Early Childhood Education",
    "Diploma in Early Childhood Education",
    "Special Needs Education Certificate",
    "Special Needs Education Diploma",
    "ECDE Certificate",
    "Teacher Training Certificate",
    "Other"
  ];

  // Experience ranges
  const experienceRanges = [
    "Less than 1 year",
    "1-2 years",
    "2-3 years",
    "3-5 years",
    "5-10 years",
    "More than 10 years"
  ];

  // Performance rankings
  const performanceRankings = [
    "Excellent",
    "Very Good",
    "Good",
    "Average",
    "Needs Improvement",
    "Poor"
  ];

  // Fetch teachers data when the component mounts
  useEffect(() => {
    fetchTeachers();
  }, []);

  // Filter teachers when search term changes
  useEffect(() => {
    if (teachers.length > 0) {
      const filtered = teachers.filter(teacher => 
        teacher.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        teacher.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        teacher.subject?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        teacher.qualification?.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredTeachers(filtered);
      setCurrentPage(1); // Reset to first page when filtering
    }
  }, [searchTerm, teachers]);

  // Function to fetch teachers from the backend
  const fetchTeachers = async () => {
    setIsLoading(true);
    try {
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/teachers`);
      const fetchedTeachers = response.data || [];
      setTeachers(fetchedTeachers);
      setFilteredTeachers(fetchedTeachers);
    } catch (error) {
      console.error('Error fetching teachers:', error);
      toast.error('Failed to load teacher data');
    } finally {
      setIsLoading(false);
    }
  };

  // Handle input change (directly mirrors the implementation in Students component)
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewTeacher(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Function to handle adding a new teacher
  const handleAddTeacher = async (e) => {
    e.preventDefault();
    
    // Validation check
    const requiredFields = ['name', 'email', 'subject', 'qualification', 'experience', 'performance'];
    const missingFields = requiredFields.filter(field => !newTeacher[field]?.trim());
    
    if (missingFields.length > 0) {
      toast.warning(`Please complete all required fields: ${missingFields.join(', ')}`, {
        position: "top-center",
        className: "responsive-toast"
      });
      return;
    }
    
    try {
      setIsLoading(true);
      setIsSubmitting(true);
      
      if (isEditing) {
        // Update existing teacher
        const response = await axios.put(
          `${import.meta.env.VITE_REACT_APP_API_URL}/api/teachers/${editingId}`, 
          newTeacher
        );
        
        // Update the teachers array with the edited teacher
        setTeachers(teachers.map(teacher => 
          teacher.id === editingId ? { ...teacher, ...newTeacher } : teacher
        ));
        
        toast.success('Teacher updated successfully!', {
          position: "top-center",
          className: "responsive-toast"
        });
        setIsEditing(false);
        setEditingId(null);
      } else {
        // Add new teacher
        const response = await axios.post(
          `${import.meta.env.VITE_REACT_APP_API_URL}/api/teachers`, 
          newTeacher
        );
        
        // Add the new teacher to the array
        const createdTeacher = response.data;
        setTeachers([...teachers, createdTeacher]);
        toast.success('Teacher added successfully!', {
          position: "top-center",
          className: "responsive-toast"
        });
      }
      
      // Reset form
      setNewTeacher({ 
        name: '', 
        email: '', 
        phone: '', 
        address: '', 
        subject: '', 
        qualification: '', 
        experience: '', 
        performance: '' 
      });
    } catch (error) {
      console.error('Error saving teacher:', error);
      toast.error(isEditing ? 'Error updating teacher' : 'Error adding teacher', {
        position: "top-center",
        className: "responsive-toast"
      });
    } finally {
      setIsLoading(false);
      setIsSubmitting(false);
    }
  };

  // Function to set up editing a teacher
  const handleEdit = (teacher) => {
    setNewTeacher({
      name: teacher.name || '',
      email: teacher.email || '',
      phone: teacher.phone || '',
      address: teacher.address || '',
      subject: teacher.subject || '',
      qualification: teacher.qualification || '',
      experience: teacher.experience || '',
      performance: teacher.performance || '',
    });
    setIsEditing(true);
    setEditingId(teacher.id);
    
    // Scroll to the form
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Function to cancel editing
  const handleCancelEdit = () => {
    setNewTeacher({
      name: '',
      email: '',
      phone: '',
      address: '',
      subject: '',
      qualification: '',
      experience: '',
      performance: '',
    });
    setIsEditing(false);
    setEditingId(null);
  };

  // Function to show delete confirmation modal
  const handleDeleteClick = (teacher) => {
    setTeacherToDelete(teacher);
    setShowDeleteModal(true);
  };

  // Function to handle teacher deletion
  const handleDeleteConfirm = async () => {
    if (!teacherToDelete) return;
    
    try {
      setIsLoading(true);
      await axios.delete(`${import.meta.env.VITE_REACT_APP_API_URL}/api/teachers/${teacherToDelete.id}`);
      
      // Remove teacher from array
      setTeachers(teachers.filter(teacher => teacher.id !== teacherToDelete.id));
      toast.success(`${teacherToDelete.name} has been deleted`, {
        position: "top-center",
        className: "responsive-toast"
      });
      
      // Close modal
      setShowDeleteModal(false);
      setTeacherToDelete(null);
    } catch (error) {
      console.error('Error deleting teacher:', error);
      toast.error('Failed to delete teacher', {
        position: "top-center",
        className: "responsive-toast"
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Pagination logic
  const indexOfLastTeacher = currentPage * teachersPerPage;
  const indexOfFirstTeacher = indexOfLastTeacher - teachersPerPage;
  const currentTeachers = filteredTeachers.slice(indexOfFirstTeacher, indexOfLastTeacher);
  const totalPages = Math.ceil(filteredTeachers.length / teachersPerPage);

  // Change page
  const paginate = (pageNumber) => setCurrentPage(pageNumber);
  const goToNextPage = () => setCurrentPage(prev => Math.min(prev + 1, totalPages));
  const goToPreviousPage = () => setCurrentPage(prev => Math.max(prev - 1, 1));

  // Performance badge color
  const getPerformanceBadgeColor = (performance) => {
    if (!performance) return 'bg-gray-100 text-gray-800';
    
    const lowerPerformance = performance.toLowerCase();
    if (lowerPerformance.includes('excellent')) return 'bg-green-100 text-green-800';
    if (lowerPerformance.includes('very good')) return 'bg-blue-100 text-blue-800';
    if (lowerPerformance.includes('good')) return 'bg-blue-100 text-blue-800';
    if (lowerPerformance.includes('average')) return 'bg-yellow-100 text-yellow-800';
    if (lowerPerformance.includes('needs')) return 'bg-orange-100 text-orange-800';
    if (lowerPerformance.includes('poor')) return 'bg-red-100 text-red-800';
    return 'bg-gray-100 text-gray-800';
  };

  // Delete confirmation modal component
  const DeleteConfirmationModal = () => (
    <div className={`fixed inset-0 z-50 flex items-center justify-center ${showDeleteModal ? 'block' : 'hidden'}`}>
      <div className="fixed inset-0 bg-black bg-opacity-50" onClick={() => setShowDeleteModal(false)}></div>
      <div className="relative bg-white rounded-lg p-6 max-w-md w-full mx-4 z-10">
        <div className="text-center">
          <svg className="w-16 h-16 text-red-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
          </svg>
          <h3 className="text-lg font-semibold text-gray-900 mb-1">Confirm Delete</h3>
          <p className="text-gray-600 mb-4">
            Are you sure you want to delete {teacherToDelete?.name}? This action cannot be undone.
          </p>
          <div className="flex justify-center space-x-3">
            <button
              type="button"
              onClick={() => setShowDeleteModal(false)}
              className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-md transition duration-150"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleDeleteConfirm}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-md transition duration-150"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className={`flex min-h-screen ${sidebarOpen ? 'lg:pl-36' : ''} transition-all duration-300`}>
      {/* Add custom styles for responsive toast */}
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
      
      {/* Toast Container */}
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
      
      {/* Delete Confirmation Modal */}
      <DeleteConfirmationModal />
      
      <div className="flex-1 p-4 sm:p-6 max-w-7xl mx-auto">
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
              {/* Teacher Personal Info Section */}
              <div className="space-y-4 sm:space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <FaUserTie className="inline mr-2" />
                    Full Name<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter teacher name"
                    value={newTeacher.name}
                    onChange={handleInputChange}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <FaEnvelope className="inline mr-2" />
                    Email Address<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter email address"
                    value={newTeacher.email}
                    onChange={handleInputChange}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <FaPhone className="inline mr-2" />
                    Phone Number
                  </label>
                  <input
                    type="text"
                    name="phone"
                    placeholder="Enter phone number"
                    value={newTeacher.phone}
                    onChange={handleInputChange}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <FaHome className="inline mr-2" />
                    Address
                  </label>
                  <input
                    type="text"
                    name="address"
                    placeholder="Enter address"
                    value={newTeacher.address}
                    onChange={handleInputChange}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  />
                </div>
              </div>
              
              {/* Teacher Professional Info Section */}
              <div className="space-y-4 sm:space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <FaBook className="inline mr-2" />
                    Subject<span className="text-red-500">*</span>
                  </label>
                  <select
                    name="subject"
                    value={newTeacher.subject}
                    onChange={handleInputChange}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white"
                  >
                    <option value="">Select subject</option>
                    {cbcSubjects.map((subject, index) => (
                      <option key={index} value={subject}>{subject}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <FaGraduationCap className="inline mr-2" />
                    Qualification<span className="text-red-500">*</span>
                  </label>
                  <select
                    name="qualification"
                    value={newTeacher.qualification}
                    onChange={handleInputChange}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white"
                  >
                    <option value="">Select qualification</option>
                    {qualificationOptions.map((qualification, index) => (
                      <option key={index} value={qualification}>{qualification}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <FaBriefcase className="inline mr-2" />
                    Experience<span className="text-red-500">*</span>
                  </label>
                  <select
                    name="experience"
                    value={newTeacher.experience}
                    onChange={handleInputChange}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white"
                  >
                    <option value="">Select experience</option>
                    {experienceRanges.map((range, index) => (
                      <option key={index} value={range}>{range}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <FaStar className="inline mr-2" />
                    Performance Ranking<span className="text-red-500">*</span>
                  </label>
                  <select
                    name="performance"
                    value={newTeacher.performance}
                    onChange={handleInputChange}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white"
                  >
                    <option value="">Select performance ranking</option>
                    {performanceRankings.map((ranking, index) => (
                      <option key={index} value={ranking}>{ranking}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-3 sm:space-y-0 pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`p-3 rounded-lg text-md font-medium flex items-center justify-center transition-all ${
                  isSubmitting 
                    ? 'bg-blue-400 text-white cursor-not-allowed' 
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    {isEditing ? 'Updating...' : 'Adding...'}
                  </>
                ) : (
                  <>{isEditing ? 'Update Teacher' : 'Add Teacher'}</>
                )}
              </button>
              
              {isEditing && (
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="p-3 bg-gray-200 text-gray-800 rounded-lg text-md font-medium hover:bg-gray-300 transition-colors"
                  disabled={isSubmitting}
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
          
          {isLoading ? (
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
              {/* Responsive Table */}
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                      <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                      <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden sm:table-cell">Subject</th>
                      <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">Experience</th>
                      <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Performance</th>
                      <th scope="col" className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {currentTeachers.map((teacher, index) => (
                      <tr key={teacher.id || index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                        <td className="px-4 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="flex-shrink-0 h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                              <FaUserTie className="h-5 w-5 text-blue-600" />
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900">{teacher.name}</div>
                              <div className="text-sm text-gray-500 sm:hidden">{teacher.email}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-4 whitespace-nowrap hidden sm:table-cell">
                          <div className="text-sm text-gray-900">{teacher.email}</div>
                        </td>
                        <td className="px-4 py-4 whitespace-nowrap hidden sm:table-cell">
                          <div className="text-sm text-gray-900">{teacher.subject}</div>
                        </td>
                        <td className="px-4 py-4 whitespace-nowrap hidden md:table-cell">
                          <div className="text-sm text-gray-900">{teacher.experience}</div>
                        </td>
                        <td className="px-4 py-4 whitespace-nowrap">
                          <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getPerformanceBadgeColor(teacher.performance)}`}>
                            {teacher.performance || 'Not rated'}
                          </span>
                        </td>
                        <td className="px-4 py-4 whitespace-nowrap text-center">
                          <div className="flex justify-center space-x-2">
                            <button 
                              onClick={() => handleEdit(teacher)}
                              className="text-blue-600 hover:text-blue-900 p-1.5 bg-blue-50 rounded transition-colors"
                              title="Edit"
                            >
                              <FaEdit />
                            </button>
                            <button 
                              onClick={() => handleDeleteClick(teacher)}
                              className="text-red-600 hover:text-red-900 p-1.5 bg-red-50 rounded transition-colors"
                              title="Delete"
                            >
                              <FaTrash />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              {/* Pagination Controls */}
              {filteredTeachers.length > teachersPerPage && (
                <div className="flex justify-center mt-6">
                  <nav className="flex items-center">
                    <button
                      onClick={goToPreviousPage}
                      disabled={currentPage === 1}
                      className={`p-2 mr-2 rounded-md ${currentPage === 1 ? 'text-gray-300 cursor-not-allowed' : 'text-blue-600 hover:bg-blue-50'}`}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
                      </svg>
                    </button>
                    
                    <div className="flex space-x-1">
                      {[...Array(totalPages)].map((_, index) => {
                        const pageNumber = index + 1;
                        // Show current page and 1 page before and after
                        if (
                          pageNumber === currentPage ||
                          pageNumber === currentPage - 1 ||
                          pageNumber === currentPage + 1 ||
                          pageNumber === 1 ||
                          pageNumber === totalPages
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
                        // Show ellipsis
                        if (
                          (pageNumber === currentPage - 2 && currentPage > 3) ||
                          (pageNumber === currentPage + 2 && currentPage < totalPages - 2)
                        ) {
                          return <span key={pageNumber} className="px-2 py-1 text-gray-500">...</span>;
                        }
                        return null;
                      })}
                    </div>
                    
                    <button
                      onClick={goToNextPage}
                      disabled={currentPage === totalPages}
                      className={`p-2 ml-2 rounded-md ${currentPage === totalPages ? 'text-gray-300 cursor-not-allowed' : 'text-blue-600 hover:bg-blue-50'}`}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                      </svg>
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

export default Teachers;