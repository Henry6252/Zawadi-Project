import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { 
  FaUserGraduate, 
  FaChalkboardTeacher, 
  FaCalendarAlt, 
  FaListAlt, 
  FaClipboardCheck, 
  FaEdit, 
  FaPlus, 
  FaChevronLeft, 
  FaChevronRight,
  FaSearch
} from 'react-icons/fa';

const EnterMarksPage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [classes, setClasses] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedTeacher, setSelectedTeacher] = useState('');
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [formData, setFormData] = useState({
    date: '',
    type: '',
    competency: '',
    rubric_level: '',
    rubric_comments: ''
  });
  const [competencies, setCompetencies] = useState(['']); 
  const [assessments, setAssessments] = useState([]);
  const [studentDetails, setStudentDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [studentsPerPage] = useState(8);

  useEffect(() => {
    const fetchClasses = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/classes`);
        setClasses(response.data);
      } catch (error) {
        console.error('Error fetching classes:', error);
      }
    };
    fetchClasses();
  }, []);

  useEffect(() => {
    const fetchTeachers = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/teachers`);
        setTeachers(response.data);
      } catch (error) {
        console.error('Error fetching teachers:', error);
      }
    };
    fetchTeachers();
  }, []);

  useEffect(() => {
    // Filter students based on search term
    if (students.length > 0) {
      const filtered = students.filter(student => 
        student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (student.id && student.id.toString().includes(searchTerm))
      );
      setFilteredStudents(filtered);
      setCurrentPage(1); // Reset to first page when filtering
    }
  }, [searchTerm, students]);

  useEffect(() => {
    const fetchStudents = async () => {
      if (selectedClass) {
        setLoading(true);
        try {
          const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/students?class_id=${selectedClass}`);
          setStudents(response.data);
          setFilteredStudents(response.data);
        } catch (error) {
          console.error('Error fetching students:', error);
        } finally {
          setLoading(false);
        }
      } else {
        setStudents([]);
        setFilteredStudents([]);
      }
    };
    fetchStudents();
  }, [selectedClass]);

  useEffect(() => {
    const fetchAssessments = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/allassessments`);
        setAssessments(response.data);
      } catch (error) {
        console.error('Error fetching assessments:', error);
      }
    };
    fetchAssessments();
  }, []);

  const handleClassChange = (e) => {
    setSelectedClass(e.target.value);
    setSelectedStudent(null);
    setStudentDetails(null);
  };

  const handleTeacherChange = (e) => {
    setSelectedTeacher(e.target.value);
  };

  const handleStudentSelect = async (student) => {
    setSelectedStudent(student);

    try {
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/students/${student.id}`);
      setStudentDetails(response.data);
      
      // Scroll to form
      const formElement = document.getElementById('assessment-form');
      if (formElement) {
        formElement.scrollIntoView({ behavior: 'smooth' });
      }
    } catch (error) {
      console.error('Error fetching student details:', error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({ ...prevState, [name]: value }));
  };

  const handleCompetencyChange = (index, value) => {
    const newCompetencies = [...competencies];
    newCompetencies[index] = value;
    setCompetencies(newCompetencies);
  };

  const addCompetencyField = () => {
    setCompetencies([...competencies, '']);
  };

  const resetForm = () => {
    setFormData({
      date: '',
      type: '',
      competency: '',
      rubric_level: '',
      rubric_comments: ''
    });
    setCompetencies(['']);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Form validation
    if (!formData.date || !formData.type || !competencies[0] || !formData.rubric_level || !selectedStudent || !selectedTeacher) {
      toast.error('Please fill in all required fields', {
        position: "top-center",
        className: "responsive-toast"
      });
      return;
    }
    
    try {
      const assessmentData = {
        ...formData,
        competency: competencies.length === 1 ? competencies[0] : competencies.join(', '),
        student_id: selectedStudent.id,
        teacher_id: selectedTeacher,
      }; 
  
      await axios.post(`${import.meta.env.VITE_REACT_APP_API_URL}/api/allassessments`, assessmentData);
      toast.success('Assessment created successfully!', {
        position: "top-center",
        autoClose: 2000,
        className: "responsive-toast"
      });
      resetForm();
      
      // Refresh assessments
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/allassessments`);
      setAssessments(response.data);
    } catch (error) {
      console.error('Error creating assessment:', error);
      toast.error('Failed to create assessment.', {
        position: "top-center",
        className: "responsive-toast"
      });
    }
  };

  // Pagination
  const indexOfLastStudent = currentPage * studentsPerPage;
  const indexOfFirstStudent = indexOfLastStudent - studentsPerPage;
  const currentStudents = filteredStudents.slice(indexOfFirstStudent, indexOfLastStudent);
  const totalPages = Math.ceil(filteredStudents.length / studentsPerPage);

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
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Enter Student Marks</h1>
          <p className="text-gray-600 mt-1">Record and manage student assessments and rubric levels</p>
        </div>
        
        {/* Selector Section */}
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-6">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 flex items-center">
            <FaChalkboardTeacher className="mr-2 text-blue-600" />
            Select Teacher & Class
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Teacher</label>
              <select 
                className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                value={selectedTeacher} 
                onChange={handleTeacherChange}
              >
                <option value="">Select Teacher</option>
                {teachers.map(teacher => (
                  <option key={teacher.id} value={teacher.id}>
                    {teacher.name}
                  </option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Class</label>
              <select 
                className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                value={selectedClass} 
                onChange={handleClassChange}
              >
                <option value="">Select Class</option>
                {classes.map((classItem) => (
                  <option key={classItem.id} value={classItem.id}>
                    {classItem.grade}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
        
        {/* Students List */}
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-800 flex items-center mb-4 md:mb-0">
              <FaUserGraduate className="mr-2 text-blue-600" />
              Students List {filteredStudents.length > 0 && `(${filteredStudents.length} total)`}
            </h2>
            
            {/* Search Bar */}
            {filteredStudents.length > 0 && (
              <div className="relative w-full md:w-64">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <FaSearch className="text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search students..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            )}
          </div>
          
          {loading ? (
            <div className="text-center py-10">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
              <p className="mt-3 text-gray-600">Loading students...</p>
            </div>
          ) : !selectedClass ? (
            <div className="bg-gray-50 rounded-lg p-8 text-center">
              <div className="text-gray-400 text-4xl mb-3">
                <FaChalkboardTeacher className="mx-auto" />
              </div>
              <p className="text-gray-600 mb-2">No class selected</p>
              <p className="text-gray-500 text-sm">Please select a class to view students</p>
            </div>
          ) : filteredStudents.length === 0 ? (
            <div className="bg-gray-50 rounded-lg p-8 text-center">
              <div className="text-gray-400 text-4xl mb-3">
                <FaUserGraduate className="mx-auto" />
              </div>
              <p className="text-gray-600 mb-2">No students found</p>
              <p className="text-gray-500 text-sm">
                {searchTerm ? `No results matching "${searchTerm}"` : "No students have been assigned to this class"}
              </p>
            </div>
          ) : (
            <>
              {/* Students Grid */}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {currentStudents.map(student => (
                  <div 
                    key={student.id} 
                    className={`bg-gray-50 rounded-lg p-4 border cursor-pointer transition-all hover:shadow-md ${
                      selectedStudent?.id === student.id ? 'border-blue-500 ring-2 ring-blue-200' : 'border-gray-200'
                    }`}
                    onClick={() => handleStudentSelect(student)}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="font-medium text-gray-900 truncate">{student.name}</h3>
                      {selectedStudent?.id === student.id && (
                        <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">Selected</span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600">ID: {student.id}</p>
                  </div>
                ))}
              </div>
              
              {/* Pagination Controls */}
              {filteredStudents.length > studentsPerPage && (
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
                      {/* Page numbers */}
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
                      <FaChevronRight />
                    </button>
                  </nav>
                </div>
              )}
              
              {/* Page info */}
              {filteredStudents.length > studentsPerPage && (
                <div className="text-center text-sm text-gray-500 mt-4">
                  Showing {indexOfFirstStudent + 1} to {Math.min(indexOfLastStudent, filteredStudents.length)} of {filteredStudents.length} students
                </div>
              )}
            </>
          )}
        </div>
        
        {/* Assessment Form */}
        {selectedStudent && (
          <div id="assessment-form" className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-6">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 flex items-center">
              <FaClipboardCheck className="mr-2 text-blue-600" />
              Create Assessment for {selectedStudent.name}
            </h2>
            
            {/* Student Details Card */}
            {studentDetails && (
              <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 mb-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Student Name</p>
                    <p className="font-medium">{studentDetails.name || "N/A"}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Class</p>
                    <p className="font-medium">{studentDetails.class_name || "N/A"}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Teacher</p>
                    <p className="font-medium">{studentDetails.teacher_name || "N/A"}</p>
                  </div>
                </div>
              </div>
            )}
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <FaCalendarAlt className="inline mr-2" />
                    Assessment Date<span className="text-red-500">*</span>
                  </label>
                  <input 
                    type="date" 
                    name="date" 
                    value={formData.date} 
                    onChange={handleInputChange}
                    className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <FaListAlt className="inline mr-2" />
                    Assessment Type<span className="text-red-500">*</span>
                  </label>
                  <select 
                    name="type" 
                    value={formData.type} 
                    onChange={handleInputChange}
                    className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                  >
                    <option value="">Select Type</option>
                    <option value="Test">Test</option>
                    <option value="Quiz">Quiz</option>
                    <option value="Project">Project</option>
                    <option value="Assignment">Assignment</option>
                    <option value="Presentation">Presentation</option>
                  </select>
                </div>
              </div>
              
              {/* Competencies */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  <FaEdit className="inline mr-2" />
                  Competency<span className="text-red-500">*</span>
                </label>
                {competencies.map((competency, index) => (
                  <div key={index} className="mb-2">
                    <input 
                      type="text" 
                      value={competency} 
                      onChange={(e) => handleCompetencyChange(index, e.target.value)} 
                      placeholder="Enter competency" 
                      className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                ))}
                <button 
                  type="button"
                  onClick={addCompetencyField}
                  className="text-sm flex items-center text-blue-600 hover:text-blue-800 mt-1"
                >
                  <FaPlus className="mr-1" /> Add Another Competency
                </button>
              </div>
              
              {/* Rubric Section */}
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <h3 className="font-medium text-gray-800 mb-3">Rubric Evaluation</h3>
                
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Rubric Level<span className="text-red-500">*</span>
                  </label>
                  <select 
                    name="rubric_level" 
                    value={formData.rubric_level} 
                    onChange={handleInputChange}
                    className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                  >
                    <option value="">Select Level</option>
                    <option value="ME">Meeting Expectations (ME) - 80% - 100%</option>
                    <option value="EE">Exceeding Expectations (EE) - 60% - 79%</option>
                    <option value="AE">Approaching Expectations (AE) - 40% - 59%</option>
                    <option value="BE">Below Expectations (BE) - Below 40%</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Comments
                  </label>
                  <textarea 
                    name="rubric_comments" 
                    value={formData.rubric_comments} 
                    onChange={handleInputChange} 
                    placeholder="Enter comments about student performance"
                    rows="3"
                    className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-3 sm:space-y-0 pt-4">
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors flex items-center justify-center"
                >
                  Submit Assessment
                </button>
                
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-4 py-2.5 bg-gray-200 text-gray-800 rounded-lg text-sm font-medium hover:bg-gray-300 transition-colors"
                >
                  Reset Form
                </button>
              </div>
            </form>
          </div>
        )}
        
        {/* Recent Assessments Table */}
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 flex items-center">
            <FaClipboardCheck className="mr-2 text-blue-600" />
            Recent Assessments
          </h2>
          
          {assessments.length === 0 ? (
            <div className="bg-gray-50 rounded-lg p-8 text-center">
              <div className="text-gray-400 text-4xl mb-3">
                <FaClipboardCheck className="mx-auto" />
              </div>
              <p className="text-gray-600 mb-2">No assessments found</p>
              <p className="text-gray-500 text-sm">No assessments have been created yet</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50 text-gray-700 text-sm">
                  <tr>
                    <th className="p-3">Student Name</th>
                    <th className="p-3">Class</th>
                    <th className="p-3">Assessment Type</th>
                    <th className="p-3">Date</th>
                    <th className="p-3">Rubric Level</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {assessments.map((assessment) => (
                    <tr 
                      key={assessment?.id}
                      className="hover:bg-gray-50 cursor-pointer"
                      onClick={() => assessment.student && handleStudentSelect(assessment.student)}
                    >
                      <td className="p-3">{assessment.student?.name || "N/A"}</td>
                      <td className="p-3">{assessment?.class_name || "N/A"}</td>
                      <td className="p-3">{assessment?.type || "N/A"}</td>
                      <td className="p-3">{assessment?.date || "N/A"}</td>
                      <td className="p-3">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          assessment?.rubric_level === 'ME' ? 'bg-green-100 text-green-800' :
                          assessment?.rubric_level === 'EE' ? 'bg-blue-100 text-blue-800' :
                          assessment?.rubric_level === 'AE' ? 'bg-yellow-100 text-yellow-800' :
                          assessment?.rubric_level === 'BE' ? 'bg-red-100 text-red-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {assessment?.rubric_level || "N/A"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EnterMarksPage;

