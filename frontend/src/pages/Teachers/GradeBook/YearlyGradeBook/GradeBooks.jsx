import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FaBook, FaUser, FaClipboardCheck , FaUserGraduate, FaCalendarAlt, FaPlus, FaPencilAlt, FaSave, FaFileAlt, FaSchool, FaClipboardList, FaSearch } from 'react-icons/fa';
import axios from 'axios';

const TeachersGradeBook = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [details, setDetails] = useState({
    classId: '',
    studentId: '',
    term: 'Yearly', // Set 'Yearly' as default
    year: new Date().getFullYear().toString(), // Current year as default
  });
  
  // CBC Subjects as per curriculum
  const cbcSubjects = [
    "English",
    "Kiswahili",
    "Mathematics",
    "Science and Technology",
    "Social Studies",
    "Creative Arts",
    "Physical and Health Education",
    "Religious Education (CRE/IRE/HRE)",
    "Agriculture",
    "Home Science",
    "Music",
    "Art and Craft",
    "Indigenous Languages"
  ];
  
  const [subjects, setSubjects] = useState([
    { 
      name: cbcSubjects[0], 
      competencies: [{ area: '', grade: '', comment: '' }] 
    },
  ]);
  
  const [isPerformanceSummaryOpen, setPerformanceSummaryOpen] = useState(false);
  const [performanceSummary, setPerformanceSummary] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  
  // Added state for classes and students
  const [classes, setClasses] = useState([]);
  const [students, setStudents] = useState([]);
  const [classesLoading, setClassesLoading] = useState(false);
  const [studentsLoading, setStudentsLoading] = useState(false);
  
  // Search functionality for students
  const [studentSearch, setStudentSearch] = useState('');
  const [filteredStudents, setFilteredStudents] = useState([]);

  const navigate = useNavigate();

  // Generate academic years (current year and 5 previous years)
  const currentYear = new Date().getFullYear();
  const academicYears = [];
  for (let i = 0; i < 6; i++) {
    academicYears.push((currentYear - i).toString());
  }

  // Fetch classes on component mount
  useEffect(() => {
    fetchClasses();
  }, []);

  // Fetch students when class is selected
  useEffect(() => {
    if (details.classId) {
      fetchStudents(details.classId);
    }
  }, [details.classId]);
  
  // Filter students based on search
  useEffect(() => {
    if (students.length > 0) {
      const filtered = students.filter(student => 
        student.name.toLowerCase().includes(studentSearch.toLowerCase())
      );
      setFilteredStudents(filtered);
    } else {
      setFilteredStudents([]);
    }
  }, [studentSearch, students]);

  // Function to fetch classes
  const fetchClasses = async () => {
    setClassesLoading(true);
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
    } finally {
      setClassesLoading(false);
    }
  };

  // Function to fetch students based on class
  const fetchStudents = async (classId) => {
    setStudentsLoading(true);
    try {
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/students-by-class`, {
        params: { class_id: classId },
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      setStudents(response.data);
      setFilteredStudents(response.data); // Initialize filtered students with all students
    } catch (error) {
      console.error('Error fetching students:', error);
      toast.error('Failed to load students');
    } finally {
      setStudentsLoading(false);
    }
  };

  const handleDetailsChange = (field, value) => {
    setDetails({ ...details, [field]: value });
  };

  const addSubject = () => {
    // Find first subject not already in the list
    const usedSubjects = subjects.map(subject => subject.name);
    const availableSubjects = cbcSubjects.filter(subject => !usedSubjects.includes(subject));
    
    const newSubjectName = availableSubjects.length > 0 ? availableSubjects[0] : '';
    
    setSubjects([...subjects, { 
      name: newSubjectName, 
      competencies: [{ area: '', grade: '', comment: '' }] 
    }]);
  };

  const addCompetency = (subjectIndex) => {
    const updatedSubjects = [...subjects];
    updatedSubjects[subjectIndex].competencies.push({ area: '', grade: '', comment: '' });
    setSubjects(updatedSubjects);
  };

  const handleInputChange = (value, subjectIndex, competencyIndex, field, type) => {
    const updatedSubjects = [...subjects];
    if (type === 'subject') {
      updatedSubjects[subjectIndex][field] = value;
    } else {
      updatedSubjects[subjectIndex].competencies[competencyIndex][field] = value;
    }
    setSubjects(updatedSubjects);
  };

  const validateForm = () => {
    // Validate details
    if (!details.classId || !details.studentId || !details.term || !details.year) {
      toast.error('Please fill in all required student details');
      return false;
    }

    // Validate subjects
    for (const subject of subjects) {
      if (!subject.name.trim()) {
        toast.error('All subjects must have a name');
        return false;
      }

      // Validate competencies
      for (const competency of subject.competencies) {
        if (!competency.area.trim() || !competency.grade.trim()) {
          toast.error(`Please fill in required fields for subject: ${subject.name}`);
          return false;
        }
      }
    }

    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    const gradebookData = { details, subjects, performanceSummary };
    
    setSubmitting(true);
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_REACT_APP_API_URL}/api/gradebook`, 
        gradebookData,
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );

      console.log('Grade book data saved:', response.data);
      toast.success('Grade book data saved successfully!', {
        position: "top-center",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        className: "responsive-toast"
      });
      
      // Reset form or navigate to a different page
      resetForm();
    } catch (error) {
      console.error('Error submitting grade book data:', error);
      const errorMessage = error.response?.data?.message || error.response?.data?.error || 'An error occurred. Please try again.';
      toast.error(`Failed to save grade book data: ${errorMessage}`, {
        position: "top-center",
        autoClose: 3000,
        className: "responsive-toast"
      });
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setDetails({
      classId: '',
      studentId: '',
      term: 'Yearly',
      year: new Date().getFullYear().toString(),
    });
    setSubjects([{ 
      name: cbcSubjects[0], 
      competencies: [{ area: '', grade: '', comment: '' }] 
    }]);
    setPerformanceSummary('');
    setPerformanceSummaryOpen(false);
    setStudentSearch('');
  };

  return (
    <div className={`flex min-h-screen bg-slate-50 ${sidebarOpen ? 'lg:pl-36' : ''} transition-all duration-300`}>
      <div className="flex-1 p-4 sm:p-6 max-w-6xl mx-auto">
        {/* Custom Toast Container */}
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
          
          .student-search-dropdown {
            max-height: 200px;
            overflow-y: auto;
            border: 1px solid #e5e7eb;
            border-radius: 0.5rem;
            margin-top: 0.25rem;
            background-color: white;
            z-index: 50;
            position: relative;
          }
          
          .student-search-dropdown li {
            padding: 0.5rem 0.75rem;
            cursor: pointer;
          }
          
          .student-search-dropdown li:hover {
            background-color: #f3f4f6;
          }
        `}</style>
        
        {/* Header with breadcrumbs */}
        <div className="mb-6">
          <div className="text-sm text-gray-500 mb-2">
            Dashboard / Grade Book / Create
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 flex items-center">
            <FaBook className="mr-2 text-blue-600" />
            CBC Teacher's Grade Book
          </h1>
          <p className="text-gray-600 mt-1">Record and manage student grades and competencies according to CBC standards</p>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-xl shadow-md p-5 mb-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold text-gray-800">Grade Book Details</h2>
            <button
              onClick={() => navigate('/teacher/monthly-report-form')}
              className="bg-amber-500 text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-amber-600 transition-colors flex items-center"
            >
              <FaFileAlt className="mr-2" /> Termly Report
            </button>
          </div>

          {/* Student Details Form */}
          <div className="mb-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  <FaClipboardList className="inline mr-2 text-gray-500" />
                  Class <span className="text-red-500">*</span>
                </label>
                <select
                  value={details.classId}
                  onChange={(e) => handleDetailsChange('classId', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  disabled={classesLoading}
                >
                  <option value="">--Select Class--</option>
                  {classes.map((classItem) => (
                    <option key={classItem.id} value={classItem.id}>
                      {classItem.grade}
                    </option>
                  ))}
                </select>
                {classesLoading && <div className="text-xs text-gray-500 mt-1">Loading classes...</div>}
              </div>
              
              {/* Student Selection with Search */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  <FaUserGraduate className="inline mr-2 text-gray-500" />
                  Student <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  {/* Search input for students */}
                  <div className="flex w-full items-center">
                    <div className="relative w-full">
                      <input
                        type="text"
                        placeholder="Search student by name..."
                        value={studentSearch}
                        onChange={(e) => setStudentSearch(e.target.value)}
                        className="w-full px-3 py-2 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        disabled={studentsLoading || !details.classId}
                      />
                      <div className="absolute left-3 top-2.5 text-gray-400">
                        <FaSearch size={16} />
                      </div>
                    </div>
                  </div>
                  
                  {/* Student dropdown */}
                  {studentSearch && filteredStudents.length > 0 && (
                    <ul className="student-search-dropdown">
                      {filteredStudents.map((student) => (
                        <li 
                          key={student.id} 
                          onClick={() => {
                            handleDetailsChange('studentId', student.id);
                            setStudentSearch(student.name);
                          }}
                          className={student.id === details.studentId ? 'bg-blue-100' : ''}
                        >
                          {student.name}
                        </li>
                      ))}
                    </ul>
                  )}
                  
                  {/* Selected student display */}
                  {details.studentId && (
                    <div className="mt-2 text-sm text-blue-600 font-medium">
                      Selected: {students.find(s => s.id === details.studentId)?.name}
                    </div>
                  )}
                  
                  {studentsLoading && <div className="text-xs text-gray-500 mt-1">Loading students...</div>}
                  {!details.classId && !studentsLoading && <div className="text-xs text-gray-500 mt-1">Please select a class first</div>}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  <FaCalendarAlt className="inline mr-2 text-gray-500" />
                  Reporting Period <span className="text-red-500">*</span>
                </label>
                <select
                  value={details.term}
                  onChange={(e) => handleDetailsChange('term', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="Yearly">Yearly</option>
                  <option value="Term 1">Term 1</option>
                  <option value="Term 2">Term 2</option>
                  <option value="Term 3">Term 3</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  <FaCalendarAlt className="inline mr-2 text-gray-500" />
                  Academic Year <span className="text-red-500">*</span>
                </label>
                <select
                  value={details.year}
                  onChange={(e) => handleDetailsChange('year', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  {academicYears.map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Subjects and Competencies */}
          <div className="mb-6">
            <h3 className="text-md font-semibold text-gray-700 mb-4 flex items-center">
              <FaBook className="mr-2 text-blue-500" />
              CBC Subjects & Learning Areas <span className="text-red-500">*</span>
            </h3>

            {subjects.map((subject, subjectIndex) => (
              <div 
                key={subjectIndex} 
                className="mb-6 p-4 bg-gray-50 border border-gray-200 rounded-lg"
              >
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Subject Name <span className="text-red-500">*</span></label>
                  <select
                    value={subject.name}
                    onChange={(e) =>
                      handleInputChange(e.target.value, subjectIndex, null, 'name', 'subject')
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">--Select Subject--</option>
                    {cbcSubjects.map((cbcSubject) => (
                      <option key={cbcSubject} value={cbcSubject}>
                        {cbcSubject}
                      </option>
                    ))}
                  </select>
                </div>
                
                {subject.competencies.map((competency, competencyIndex) => (
                  <div 
                    key={competencyIndex} 
                    className="mb-4 pl-4 border-l-2 border-gray-200"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-8 gap-3">
                      <div className="sm:col-span-3">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Learning Area <span className="text-red-500">*</span></label>
                        <input
                          type="text"
                          placeholder="Learning Area"
                          value={competency.area}
                          onChange={(e) =>
                            handleInputChange(e.target.value, subjectIndex, competencyIndex, 'area', 'competency')
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                      <div className="sm:col-span-1">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Grade <span className="text-red-500">*</span></label>
                        <select
                          value={competency.grade}
                          onChange={(e) =>
                            handleInputChange(e.target.value, subjectIndex, competencyIndex, 'grade', 'competency')
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        >
                          <option value="">--</option>
                          <option value="A">A</option>
                          <option value="A-">A-</option>
                          <option value="B+">B+</option>
                          <option value="B">B</option>
                          <option value="B-">B-</option>
                          <option value="C+">C+</option>
                          <option value="C">C</option>
                          <option value="C-">C-</option>
                          <option value="D+">D+</option>
                          <option value="D">D</option>
                          <option value="D-">D-</option>
                          <option value="F">F</option>
                        </select>
                      </div>
                      <div className="sm:col-span-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Comment</label>
                        <textarea
                          placeholder="Comment"
                          value={competency.comment}
                          onChange={(e) =>
                            handleInputChange(e.target.value, subjectIndex, competencyIndex, 'comment', 'competency')
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                          rows="2"
                        />
                      </div>
                    </div>
                  </div>
                ))}
                
                <button
                  onClick={() => addCompetency(subjectIndex)}
                  className="px-3 py-1.5 bg-blue-100 text-blue-700 rounded-md text-sm hover:bg-blue-200 transition-colors flex items-center"
                >
                  <FaPlus className="mr-1" size={10} /> Add Learning Area
                </button>
              </div>
            ))}
            
            <button 
              onClick={addSubject} 
              className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors flex items-center"
            >
              <FaPlus className="mr-2" /> Add Subject
            </button>
          </div>

          {/* Performance Summary */}
          <div className="mb-6">
            <button
              onClick={() => setPerformanceSummaryOpen((prev) => !prev)}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm hover:bg-indigo-700 transition-colors flex items-center"
            >
              <FaPencilAlt className="mr-2" /> 
              {isPerformanceSummaryOpen ? 'Hide Performance Summary' : 'Add Performance Summary'}
            </button>
            
            {isPerformanceSummaryOpen && (
              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Overall Performance Summary</label>
                <textarea
                  placeholder="Enter performance summary here..."
                  value={performanceSummary}
                  onChange={(e) => setPerformanceSummary(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                  rows="4"
                />
              </div>
            )}
          </div>

          {/* Submit Button */}
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <button 
              onClick={handleSubmit}
              disabled={submitting}
              className={`px-5 py-2.5 ${submitting ? 'bg-green-400' : 'bg-green-600 hover:bg-green-700'} text-white rounded-lg font-medium transition-colors flex items-center justify-center`}
            >
              {submitting ? (
                <>
                  <div className="inline-block animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white mr-2"></div>
                  Submitting...
                </>
              ) : (
                <>
                  <FaSave className="mr-2" /> Submit CBC Grade Book
                </>
              )}
            </button>
            <a 
              href="/teacher/yearly-report-list"
              className="px-5 py-2.5 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium flex items-center justify-center border border-gray-300"
            >
              <FaClipboardCheck className="mr-2" /> Yearly Grade Book List
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeachersGradeBook;