//real assessments section codes

import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { 
  FaUserGraduate, 
  FaChalkboardTeacher, 
  FaClipboardCheck,
  FaSearch,
  FaCheck,
  FaChevronLeft, 
  FaChevronRight,
  FaTimes
} from 'react-icons/fa';
import AssessmentForm from './AssessmentForm';
import AssessmentList from './AssessmentList';

const EnterMarksSection = () => {
  // States for selections
  const [classes, setClasses] = useState([]);
  const [students, setStudents] = useState([]);
  
  // CBC curriculum subjects
  const [subjects, setSubjects] = useState([
    // Languages
    'English', 'Kiswahili', 'Indigenous Language', 'Kenyan Sign Language', 'Foreign Languages',
    // Mathematics
    'Mathematics',
    // Sciences
    'Integrated Science', 'Health Education', 'Agriculture', 'Home Science',
    // Social Studies
    'Social Studies', 'Religious Education (CRE/IRE/HRE)',
    // Arts and Physical Education
    'Art and Craft', 'Music', 'Physical Education',
    // Digital Learning
    'Digital Literacy'
  ]);

  const [filteredStudents, setFilteredStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  // States for form data
  const [classLevel, setClassLevel] = useState('');
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [assessmentType, setAssessmentType] = useState('Summative');
  
  // State for entered marks
  const [enteredMarks, setEnteredMarks] = useState([]);
  
  // Edit mode states
  const [editMode, setEditMode] = useState(false);
  const [editingMarkId, setEditingMarkId] = useState(null);
  
  // Filter states
  const [filterOpen, setFilterOpen] = useState(false);
  const [filters, setFilters] = useState({
    grade: '',
    subject: '',
    topic: '',
    subtopic: '',
    performance: '',
    startDate: '',
    endDate: '',
  });
  
  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [studentsPerPage] = useState(8);
  
  // Loading states
  const [loading, setLoading] = useState(false);
  const [loadingAssessments, setLoadingAssessments] = useState(false);

  // Mobile view state
  const [showStudentsList, setShowStudentsList] = useState(true);

  // Filter menu ref
  const filterMenuRef = useRef(null);

  // Fetch classes when component mounts
  useEffect(() => {
    const fetchClasses = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/classes`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        });
        setClasses(response.data);
      } catch (error) {
        console.error('Error fetching classes:', error);
        toast.error('Failed to load classes');
      }
    };
    fetchClasses();
  }, []);

  // Fetch students when class changes
  useEffect(() => {
    const fetchStudents = async () => {
      if (classLevel) {
        setLoading(true);
        try {
          const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/students?class_id=${classLevel}`, {
            headers: {
              Authorization: `Bearer ${localStorage.getItem('token')}`,
            },
          });
          setStudents(response.data);
          setFilteredStudents(response.data);
        } catch (error) {
          console.error('Error fetching students:', error);
          toast.error('Failed to load students');
        } finally {
          setLoading(false);
        }
      } else {
        setStudents([]);
        setFilteredStudents([]);
      }
    };
    fetchStudents();
  }, [classLevel]);

  // Filter students based on search
  useEffect(() => {
    if (students.length > 0) {
      const filtered = students.filter(student => 
        student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (student.id && student.id.toString().includes(searchTerm))
      );
      setFilteredStudents(filtered);
      setCurrentPage(1); // Reset to first page when filtering
    }
  }, [searchTerm, students]);

  // Fetch existing marks when assessment type changes
  useEffect(() => {
    fetchAssessments();
  }, [assessmentType, filters]);

  // Close filter menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (filterMenuRef.current && !filterMenuRef.current.contains(event.target)) {
        setFilterOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Automatically switch to form view on mobile when student is selected
  useEffect(() => {
    if (selectedStudent && window.innerWidth < 768) {
      setShowStudentsList(false);
    }
  }, [selectedStudent]);

  // Fetch assessments based on current filters
  const fetchAssessments = async () => {
    setLoadingAssessments(true);
    try {
      const url = assessmentType === 'Formative'
        ? `${import.meta.env.VITE_REACT_APP_API_URL}/api/entered-marks/formative`
        : `${import.meta.env.VITE_REACT_APP_API_URL}/api/entered-marks/summative`;
        
      // Add query parameters for filters
      const queryParams = new URLSearchParams();
      
      if (filters.grade) queryParams.append('class_level', filters.grade);
      if (filters.subject) queryParams.append('subject', filters.subject);
      if (filters.topic) queryParams.append('topic', filters.topic);
      if (filters.subtopic) queryParams.append('subtopic', filters.subtopic);
      if (filters.performance) queryParams.append('performance_level', filters.performance);
      if (filters.startDate) queryParams.append('start_date', filters.startDate);
      if (filters.endDate) queryParams.append('end_date', filters.endDate);
      
      const finalUrl = queryParams.toString() ? `${url}?${queryParams.toString()}` : url;
      
      const response = await axios.get(finalUrl, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      
      setEnteredMarks(response.data.map(mark => ({
        id: mark.id,
        studentName: mark.student_name || mark.student_id,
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
      toast.error('Failed to load assessments');
    } finally {
      setLoadingAssessments(false);
    }
  };

  // Handle student selection
  const handleStudentSelect = (student) => {
    setSelectedStudent(student);
    
    // Clear form if switching students
    if (!editMode) {
      resetForm();
    }
    
    // Only on mobile, switch to form view
    if (window.innerWidth < 768) {
      setShowStudentsList(false);
    }
    
    // Scroll to form
    const formElement = document.getElementById('assessment-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Reset form fields
  const resetForm = () => {
    setEditMode(false);
    setEditingMarkId(null);
  };

  // Handle edit assessment
  const handleEditAssessment = (mark) => {
    setSelectedStudent({
      id: mark.admissionNumber,
      name: mark.studentName
    });
    setClassLevel(mark.classLevel);
    setEditMode(true);
    setEditingMarkId(mark.id);
    
    // On mobile, switch to form view
    if (window.innerWidth < 768) {
      setShowStudentsList(false);
    }
    
    // Scroll to form
    const formElement = document.getElementById('assessment-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Clear all filters
  const handleClearFilters = () => {
    setFilters({
      grade: '',
      subject: '',
      topic: '',
      subtopic: '',
      performance: '',
      startDate: '',
      endDate: '',
    });
    setFilterOpen(false);
  };

  // Back to student list (for mobile)
  const handleBackToStudentList = () => {
    setShowStudentsList(true);
  };

  // Pagination logic for students
  const indexOfLastStudent = currentPage * studentsPerPage;
  const indexOfFirstStudent = indexOfLastStudent - studentsPerPage;
  const currentStudents = filteredStudents.slice(indexOfFirstStudent, indexOfLastStudent);
  const totalPages = Math.ceil(filteredStudents.length / studentsPerPage);

  return (
    <div className="bg-gray-50 min-h-screen py-4 px-3 sm:py-6 sm:px-6 lg:px-8 lg:pl-40">
      <ToastContainer 
        position="top-center" 
        autoClose={3000}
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
      
      {/* Custom Toast Styles */}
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
      
      {/* Page Header */}
      <div className="max-w-7xl mx-auto mb-4 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Student Assessment Records</h1>
        <p className="mt-1 text-gray-600">Record and track student performance in assessments</p>
      </div>
      
      <div className="max-w-7xl mx-auto">
        {/* Assessment Type Toggle */}
        <div className="bg-white rounded-xl shadow-md p-4 mb-4 sm:mb-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-3">Select Assessment Type</h2>
          
          <div className="flex flex-wrap gap-3">
            <button 
              onClick={() => setAssessmentType('Summative')} 
              className={`px-3 py-2 rounded-lg text-sm font-medium flex items-center transition-all ${
                assessmentType === 'Summative' 
                  ? 'bg-blue-600 text-white shadow-md' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <FaClipboardCheck className="mr-2" />
              Summative Assessment
            </button>
            
            <button 
              onClick={() => setAssessmentType('Formative')} 
              className={`px-3 py-2 rounded-lg text-sm font-medium flex items-center transition-all ${
                assessmentType === 'Formative' 
                  ? 'bg-blue-600 text-white shadow-md' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <FaClipboardCheck className="mr-2" />
              Formative Assessment
            </button>
          </div>
        </div>
        
        {/* Mobile View Toggle - Only visible on small screens */}
        {selectedStudent && (
          <div className="md:hidden mb-4">
            <button 
              onClick={() => setShowStudentsList(!showStudentsList)}
              className="w-full p-3 bg-white rounded-lg shadow-sm border border-gray-200 text-gray-700 font-medium flex justify-between items-center"
            >
              {showStudentsList ? (
                <>
                  <span className="flex items-center">
                    <FaUserGraduate className="mr-2 text-blue-600" />
                    View Assessment Form
                  </span>
                  <FaChevronRight />
                </>
              ) : (
                <>
                  <span className="flex items-center">
                    <FaChevronLeft className="mr-2" />
                    Back to Students
                  </span>
                  <FaUserGraduate className="text-blue-600" />
                </>
              )}
            </button>
          </div>
        )}
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Left Column - Class & Student Selection */}
          <div className={`lg:col-span-1 space-y-4 sm:space-y-6 ${!showStudentsList && 'hidden md:block'}`}>
            {/* Class Selection */}
            <div className="bg-white rounded-xl shadow-md p-4">
              <h2 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
                <FaChalkboardTeacher className="mr-2 text-blue-600" />
                Select Class
              </h2>
              
              <select 
                value={classLevel} 
                onChange={(e) => setClassLevel(e.target.value)}
                className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
              >
                <option value="">Select Class</option>
                {classes.map(classItem => (
                  <option key={classItem.id} value={classItem.id}>
                    {classItem.grade}
                  </option>
                ))}
              </select>
            </div>
            
            {/* Student Selection */}
            <div className="bg-white rounded-xl shadow-md p-4">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg font-semibold text-gray-800 flex items-center">
                  <FaUserGraduate className="mr-2 text-blue-600" />
                  Select Student
                </h2>
                
                {filteredStudents.length > 0 && (
                  <div className="relative">
                    <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-9 p-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                )}
              </div>
              
              {loading ? (
                <div className="text-center py-8">
                  <div className="inline-block animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-blue-500"></div>
                  <p className="mt-3 text-gray-600">Loading students...</p>
                </div>
              ) : !classLevel ? (
                <div className="bg-gray-50 rounded-lg p-5 text-center">
                  <FaChalkboardTeacher className="mx-auto text-gray-400 text-3xl mb-3" />
                  <p className="text-gray-600">Please select a class to view students</p>
                </div>
              ) : filteredStudents.length === 0 ? (
                <div className="bg-gray-50 rounded-lg p-5 text-center">
                  <FaUserGraduate className="mx-auto text-gray-400 text-3xl mb-3" />
                  <p className="text-gray-600 mb-2">No students found</p>
                  <p className="text-gray-500 text-sm">
                    {searchTerm ? `No results matching "${searchTerm}"` : "No students in this class"}
                  </p>
                </div>
              ) : (
                <>
                  <div className="space-y-2 max-h-[400px] overflow-y-auto">
                    {currentStudents.map(student => (
                      <div 
                        key={student.id} 
                        className={`p-3 rounded-lg cursor-pointer transition-all ${
                          selectedStudent?.id === student.id 
                            ? 'bg-blue-50 border border-blue-200 shadow-sm' 
                            : 'bg-gray-50 hover:bg-gray-100 border border-gray-200'
                        }`}
                        onClick={() => handleStudentSelect(student)}
                      >
                        <div className="flex justify-between items-center">
                          <h3 className="font-medium text-gray-900">{student.name}</h3>
                          {selectedStudent?.id === student.id && (
                            <FaCheck className="text-blue-600" />
                          )}
                        </div>
                        <p className="text-sm text-gray-600">ID: {student.id}</p>
                      </div>
                    ))}
                  </div>
                  
                  {/* Pagination */}
                  {filteredStudents.length > studentsPerPage && (
                    <div className="flex justify-center mt-4">
                      <nav className="flex items-center">
                        <button
                          onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                          disabled={currentPage === 1}
                          className={`p-2 rounded-md ${
                            currentPage === 1 
                              ? 'text-gray-300 cursor-not-allowed' 
                              : 'text-blue-600 hover:bg-blue-50'
                          }`}
                        >
                          <FaChevronLeft />
                        </button>
                        
                        <span className="mx-4 text-sm text-gray-700">
                          Page {currentPage} of {totalPages}
                        </span>
                        
                        <button
                          onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                          disabled={currentPage === totalPages}
                          className={`p-2 rounded-md ${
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
          </div>
          
          {/* Right Column - Assessment Form & Results */}
          <div className={`lg:col-span-2 space-y-4 sm:space-y-6 ${showStudentsList && 'hidden md:block'}`}>
            {/* Mobile Back Button - Only visible when form is shown on mobile */}
            {!showStudentsList && selectedStudent && (
              <div className="md:hidden">
                <button
                  onClick={handleBackToStudentList}
                  className="mb-3 flex items-center text-blue-600 font-medium"
                >
                  <FaChevronLeft className="mr-1" /> Back to Students
                </button>
                
                {/* Selected Student Card for Mobile */}
                <div className="bg-blue-50 border border-blue-100 rounded-lg p-3 mb-4">
                  <div className="flex items-center">
                    <div className="bg-blue-100 text-blue-600 p-2 rounded-full">
                      <FaUserGraduate size={16} />
                    </div>
                    <div className="ml-3">
                      <h3 className="font-medium text-gray-900">{selectedStudent.name}</h3>
                      <p className="text-sm text-gray-600">ID: {selectedStudent.id}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            {/* Assessment Form */}
            <AssessmentForm 
              selectedStudent={selectedStudent}
              classLevel={classLevel}
              subjects={subjects}
              assessmentType={assessmentType}
              editMode={editMode}
              editingMarkId={editingMarkId}
              resetForm={resetForm}
              fetchAssessments={fetchAssessments}
              selectedMark={editMode ? enteredMarks.find(mark => mark.id === editingMarkId) : null}
            />
            
            {/* Assessments List */}
            <AssessmentList 
              enteredMarks={enteredMarks}
              assessmentType={assessmentType}
              loadingAssessments={loadingAssessments}
              handleEditAssessment={handleEditAssessment}
              fetchAssessments={fetchAssessments}
              filters={filters}
              setFilters={setFilters}
              filterOpen={filterOpen}
              setFilterOpen={setFilterOpen}
              filterMenuRef={filterMenuRef}
              handleClearFilters={handleClearFilters}
              classes={classes}
              subjects={subjects}
              selectedStudent={selectedStudent}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnterMarksSection;