import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FaTrash, FaEdit, FaUserGraduate, FaEnvelope, FaPhone, FaUser, FaIdCard, FaChalkboardTeacher, FaSearch, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const Students = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [newStudent, setNewStudent] = useState({
    name: '',
    registrationNumber: '',
    grade: '',
    parentName: '',
    parentEmail: '',
    parentPhone: '',
    parent2Phone: '',
    class_id: '',
  });
  const [students, setStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [classes, setClasses] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [studentsPerPage] = useState(9);
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'ascending' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStudents();
    fetchClasses();
  }, []);

  useEffect(() => {
    // Filter and sort students whenever search term or sort config changes
    const filtered = students.filter(student => 
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.registrationNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.grade.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.parentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.parentEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.parentPhone.includes(searchTerm)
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
    
    setFilteredStudents(sortedData);
    setCurrentPage(1); // Reset to first page when filtering
  }, [searchTerm, students, sortConfig]);

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/students`);
      setStudents(response.data);
      setFilteredStudents(response.data);
    } catch (error) {
      console.error('Error fetching students:', error);
      // Removed toast notification for fetch error
    } finally {
      setLoading(false);
    }
  };

  const fetchClasses = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/classes`);
      setClasses(response.data);
    } catch (error) {
      console.error('Error fetching classes:', error);
      // Removed toast notification for fetch error
    }
  };

  const resetForm = () => {
    setNewStudent({
      name: '',
      registrationNumber: '',
      grade: '',
      parentName: '',
      parentEmail: '',
      parentPhone: '',
      parent2Phone: '',
      class_id: '',
    });
    setIsEditing(false);
    setEditingStudent(null);
  };

  const handleAddStudent = async (e) => {
    e.preventDefault();
    const { name, registrationNumber, grade, parentName, parentEmail, parentPhone, parent2Phone, class_id } = newStudent;

    if (
      name.trim() !== '' &&
      registrationNumber.trim() !== '' &&
      grade.trim() !== '' &&
      parentName.trim() !== '' &&
      parentEmail.trim() !== '' &&
      parentPhone.trim() !== '' &&
      class_id !== '' 
    ) {
      try {
        if (isEditing) {
          const response = await axios.put(
            `${import.meta.env.VITE_REACT_APP_API_URL}/api/students/${editingStudent.id}`, 
            newStudent
          );
          setStudents(students.map((student) => (student.id === editingStudent.id ? response.data : student)));
          toast.success('Student updated successfully', { 
            autoClose: 2000,
            position: "top-center",
            className: "responsive-toast"
          });
        } else {
          const response = await axios.post(
            `${import.meta.env.VITE_REACT_APP_API_URL}/api/students`, 
            newStudent
          );
          setStudents([...students, response.data]);
          toast.success('Student added successfully', { 
            autoClose: 2000,
            position: "top-center",
            className: "responsive-toast"
          });
        }
        resetForm();
      } catch (error) {
        console.error('Error saving student:', error.response?.data || error.message);
        toast.error(isEditing ? 'Failed to update student' : 'Failed to add student', {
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

  const handleDeleteStudent = async (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        await axios.delete(`${import.meta.env.VITE_REACT_APP_API_URL}/api/students/${id}`);
        setStudents(students.filter((student) => student.id !== id));
        toast.success('Student deleted successfully', { 
          autoClose: 2000,
          position: "top-center",
          className: "responsive-toast"
        });
      } catch (error) {
        console.error('Error deleting student:', error);
        toast.error('Failed to delete student', {
          position: "top-center",
          className: "responsive-toast"
        });
      }
    }
  };

  const handleEditStudent = (student) => {
    setIsEditing(true);
    setEditingStudent(student);
    setNewStudent({
      name: student.name,
      registrationNumber: student.registrationNumber,
      grade: student.grade,
      parentName: student.parentName,
      parentEmail: student.parentEmail,
      parentPhone: student.parentPhone,
      parent2Phone: student.parent2Phone || '',
      class_id: student.class_id,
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

  // Get current students for pagination
  const indexOfLastStudent = currentPage * studentsPerPage;
  const indexOfFirstStudent = indexOfLastStudent - studentsPerPage;
  const currentStudents = filteredStudents.slice(indexOfFirstStudent, indexOfLastStudent);
  const totalPages = Math.ceil(filteredStudents.length / studentsPerPage);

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
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Student Management</h1>
          <p className="text-gray-600 mt-1">Add, edit, and manage student information</p>
        </div>
        
        {/* Form Card */}
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-6 sm:mb-8">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 flex items-center"> 
            <FaUserGraduate className="mr-2 text-blue-600" />
            {isEditing ? 'Edit Student' : 'Add New Student'}
          </h2>
          
          <form onSubmit={handleAddStudent} className="space-y-4 sm:space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {/* Student Info Section */}
              <div className="space-y-4 sm:space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <FaUser className="inline mr-2" />
                    Student Name<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Enter student name"
                    value={newStudent.name}
                    onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <FaIdCard className="inline mr-2" />
                    Registration Number<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Student Registration Number"
                    value={newStudent.registrationNumber}
                    onChange={(e) => setNewStudent({ ...newStudent, registrationNumber: e.target.value })}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <FaChalkboardTeacher className="inline mr-2" />
                    Student Grade<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Student Grade or Class"
                    value={newStudent.grade}
                    onChange={(e) => setNewStudent({ ...newStudent, grade: e.target.value })}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <FaChalkboardTeacher className="inline mr-2" />
                    Class Assignment<span className="text-red-500">*</span>
                  </label>
                  <select
                    value={newStudent.class_id}
                    onChange={(e) => setNewStudent({ ...newStudent, class_id: e.target.value })}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white"
                  >
                    <option value="" disabled>Select class</option>
                    {classes.map((classItem) => (
                      <option key={classItem.id} value={classItem.id}>
                        {classItem.grade}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              
              {/* Parent Info Section */}
              <div className="space-y-4 sm:space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <FaUser className="inline mr-2" />
                    Parent/Guardian Name<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Parent/Guardian Name"
                    value={newStudent.parentName}
                    onChange={(e) => setNewStudent({ ...newStudent, parentName: e.target.value })}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <FaEnvelope className="inline mr-2" />
                    Parent/Guardian Email<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    placeholder="Parent/Guardian Email"
                    value={newStudent.parentEmail}
                    onChange={(e) => setNewStudent({ ...newStudent, parentEmail: e.target.value })}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <FaPhone className="inline mr-2" />
                    Primary Phone Number<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Primary Contact Number"
                    value={newStudent.parentPhone}
                    onChange={(e) => setNewStudent({ ...newStudent, parentPhone: e.target.value })}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <FaPhone className="inline mr-2" />
                    Secondary Phone Number (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="Secondary Contact Number"
                    value={newStudent.parent2Phone}
                    onChange={(e) => setNewStudent({ ...newStudent, parent2Phone: e.target.value })}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  />
                </div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-3 sm:space-y-0 pt-4">
              <button
                type="submit"
                className="p-3 bg-blue-600 text-white rounded-lg text-md font-medium hover:bg-blue-700 transition-colors flex items-center justify-center"
              >
                {isEditing ? 'Update Student' : 'Add Student'}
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
        
        {/* Students List with Search and Pagination */}
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-800 flex items-center mb-4 md:mb-0">
              <FaUserGraduate className="mr-2 text-blue-600" />
              Students List ({filteredStudents.length} total)
            </h2>
            
            {/* Search Bar */}
            <div className="relative w-full md:w-64">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <FaSearch className="text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search students..."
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
              onClick={() => handleSort('registrationNumber')}
              className={`text-sm px-3 py-1 rounded-full ${sortConfig.key === 'registrationNumber' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
            >
              Reg No {sortConfig.key === 'registrationNumber' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
            </button>
            <button 
              onClick={() => handleSort('grade')}
              className={`text-sm px-3 py-1 rounded-full ${sortConfig.key === 'grade' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
            >
              Grade {sortConfig.key === 'grade' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
            </button>
          </div>
          
          {loading ? (
            <div className="text-center py-10">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
              <p className="mt-3 text-gray-600">Loading students...</p>
            </div>
          ) : filteredStudents.length === 0 ? (
            <div className="bg-gray-50 rounded-lg p-8 text-center">
              <div className="text-gray-400 text-4xl mb-3">
                <FaUserGraduate className="mx-auto" />
              </div>
              <p className="text-gray-600 mb-2">No students found</p>
              <p className="text-gray-500 text-sm">
                {searchTerm ? `No results matching "${searchTerm}"` : "No students have been added yet"}
              </p>
            </div>
          ) : (
            <>
              {/* Students Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {currentStudents.map((student) => (
                  <div key={student.id} className="bg-gray-50 rounded-lg p-4 sm:p-5 border border-gray-200 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="font-medium text-lg text-gray-900">{student.name}</h3>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleEditStudent(student)}
                          className="p-1.5 bg-amber-100 text-amber-600 rounded hover:bg-amber-200 transition-colors"
                          title="Edit"
                        >
                          <FaEdit />
                        </button>
                        <button
                          onClick={() => handleDeleteStudent(student.id)}
                          className="p-1.5 bg-red-100 text-red-600 rounded hover:bg-red-200 transition-colors"
                          title="Delete"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </div>
                    
                    <div className="space-y-2 text-sm">
                      <p className="flex items-center text-gray-700">
                        <FaIdCard className="mr-2 text-gray-500" /> 
                        <span className="font-semibold mr-1">Reg No:</span> {student.registrationNumber}
                      </p>
                      <p className="flex items-center text-gray-700">
                        <FaChalkboardTeacher className="mr-2 text-gray-500" /> 
                        <span className="font-semibold mr-1">Grade:</span> {student.grade}
                      </p>
                      <div className="border-t border-gray-200 my-2 pt-2">
                        <p className="font-medium text-gray-700 mb-1">Parent/Guardian Info:</p>
                        <p className="flex items-center text-gray-700">
                          <FaUser className="mr-2 text-gray-500" /> {student.parentName}
                        </p>
                        <p className="flex items-center text-gray-700">
                          <FaEnvelope className="mr-2 text-gray-500" /> {student.parentEmail}
                        </p>
                        <p className="flex items-center text-gray-700">
                          <FaPhone className="mr-2 text-gray-500" /> {student.parentPhone}
                        </p>
                        {student.parent2Phone && (
                          <p className="flex items-center text-gray-700">
                            <FaPhone className="mr-2 text-gray-500" /> {student.parent2Phone}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Pagination Controls */}
              {filteredStudents.length > studentsPerPage && (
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
                Showing {indexOfFirstStudent + 1} to {Math.min(indexOfLastStudent, filteredStudents.length)} of {filteredStudents.length} students
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Students;

