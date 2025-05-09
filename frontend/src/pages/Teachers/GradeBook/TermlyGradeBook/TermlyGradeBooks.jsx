import React, { useState, useEffect } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FaBook, FaUserGraduate, FaCalendarAlt, FaClipboardCheck, FaRunning, FaClipboard, FaPlus, FaTimes, FaSearch } from 'react-icons/fa';
import axios from 'axios';

const TermlyGradeBooks = () => {
  // Student details state
  const [details, setDetails] = useState({
    classId: '',
    studentId: '',
    term: '',
    year: new Date().getFullYear().toString(),
    daysPresent: '',
    daysAbsent: '',
    attendancePercentage: '',
    socialSkills: '',
    behavior: '',
  });

  // CBC compliant subjects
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

  // Predefined competency areas
  const competencyAreas = [
    "Reading and Comprehension",
    "Writing Skills",
    "Oral Communication",
    "Listening Skills",
    "Critical Thinking",
    "Problem Solving",
    "Creativity",
    "Collaboration",
    "Digital Literacy",
    "Self-efficacy",
    "Numerical Skills",
    "Analytical Skills",
    "Research Skills",
    "Practical Skills",
    "Leadership Skills",
    "Other (Custom)"
  ];

  // Social skills options
  const socialSkillsOptions = [
    "Excellent interpersonal relations with peers",
    "Good at collaborative work",
    "Shows leadership qualities",
    "Respects other students' views",
    "Participates actively in group activities",
    "Helps others when needed",
    "Needs improvement in group participation",
    "Should work on communication with peers",
    "Other (Custom)"
  ];

  // Behavior options
  const behaviorOptions = [
    "Exemplary behavior and discipline",
    "Well-behaved and follows school rules",
    "Good behavior with occasional lapses",
    "Respectful to teachers and staff",
    "Needs improvement in classroom behavior",
    "Has shown improvement in discipline",
    "Should work on self-control",
    "Other (Custom)"
  ];

  // Grade options
  const gradeOptions = [
    { value: "A", label: "A - Excellent" },
    { value: "B", label: "B - Very Good" },
    { value: "C", label: "C - Good" },
    { value: "D", label: "D - Satisfactory" },
    { value: "E", label: "E - Need Improvement" },
    { value: "F", label: "F - Unsatisfactory" }
  ];

  // Comment options
  const commentOptions = [
    "Demonstrates exceptional understanding of the subject matter",
    "Shows strong grasp of concepts and application",
    "Good understanding of most concepts",
    "Satisfactory performance with room for improvement",
    "Needs additional support in this area",
    "Should focus more on this subject",
    "Has shown improvement over the term",
    "Other (Custom)"
  ];

  // Academic years options
  const academicYears = [
    new Date().getFullYear().toString(),
    (new Date().getFullYear() - 1).toString(),
    (new Date().getFullYear() - 2).toString(),
    (new Date().getFullYear() - 3).toString(),
    (new Date().getFullYear() - 4).toString(),
    "Other (Custom)"
  ];

  // State for extracurricular activities and subjects
  const [extracurricularActivities, setExtracurricularActivities] = useState(['']);
  const [subjects, setSubjects] = useState([
    { name: cbcSubjects[0], competencies: [{ area: '', grade: '', comment: '' }] },
  ]);

  // State for classes and students
  const [classes, setClasses] = useState([]);
  const [students, setStudents] = useState([]);
  const [classesLoading, setClassesLoading] = useState(false);
  const [studentsLoading, setStudentsLoading] = useState(false);

  // State for custom inputs
  const [customYear, setCustomYear] = useState('');
  const [customSocialSkills, setCustomSocialSkills] = useState('');
  const [customBehavior, setCustomBehavior] = useState('');

  // Search functionality for students
  const [studentSearch, setStudentSearch] = useState('');
  const [filteredStudents, setFilteredStudents] = useState([]);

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
    
    // Handle custom year
    if (field === 'year' && value === 'Other (Custom)') {
      setDetails({ ...details, year: '' });
    }
    
    // Handle custom social skills
    if (field === 'socialSkills' && value === 'Other (Custom)') {
      setDetails({ ...details, socialSkills: '' });
    }
    
    // Handle custom behavior
    if (field === 'behavior' && value === 'Other (Custom)') {
      setDetails({ ...details, behavior: '' });
    }
  };

  const handleActivityChange = (index, value) => {
    const updatedActivities = [...extracurricularActivities];
    updatedActivities[index] = value;
    setExtracurricularActivities(updatedActivities);
  };

  const addActivity = () => {
    setExtracurricularActivities([...extracurricularActivities, '']);
  };

  const removeActivity = (index) => {
    const updatedActivities = [...extracurricularActivities];
    updatedActivities.splice(index, 1);
    setExtracurricularActivities(updatedActivities);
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

  const removeSubject = (index) => {
    const updatedSubjects = [...subjects];
    updatedSubjects.splice(index, 1);
    setSubjects(updatedSubjects);
  };

  const addCompetency = (subjectIndex) => {
    const updatedSubjects = [...subjects];
    updatedSubjects[subjectIndex].competencies.push({ area: '', grade: '', comment: '' });
    setSubjects(updatedSubjects);
  };

  const removeCompetency = (subjectIndex, compIndex) => {
    const updatedSubjects = [...subjects];
    updatedSubjects[subjectIndex].competencies.splice(compIndex, 1);
    setSubjects(updatedSubjects);
  };

  const handleInputChange = (value, subjectIndex, competencyIndex, field, type) => {
    const updatedSubjects = [...subjects];
    if (type === 'subject') {
      updatedSubjects[subjectIndex][field] = value;
    } else {
      if (field === 'area' && value === 'Other (Custom)') {
        updatedSubjects[subjectIndex].competencies[competencyIndex][field] = '';
      } else if (field === 'comment' && value === 'Other (Custom)') {
        updatedSubjects[subjectIndex].competencies[competencyIndex][field] = '';
      } else {
        updatedSubjects[subjectIndex].competencies[competencyIndex][field] = value;
      }
    }
    setSubjects(updatedSubjects);
  };

  const calculateAttendancePercentage = () => {
    const present = parseInt(details.daysPresent) || 0;
    const absent = parseInt(details.daysAbsent) || 0;
    const total = present + absent;
    
    if (total > 0) {
      const percentage = ((present / total) * 100).toFixed(1);
      handleDetailsChange('attendancePercentage', percentage);
    } else {
      handleDetailsChange('attendancePercentage', '');
    }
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

  // Convert term format from "First Term" to "Term 1" format
  const formatTerm = (term) => {
    switch(term) {
      case 'First Term': 
        return 'Term 1';
      case 'Second Term': 
        return 'Term 2';
      case 'Third Term': 
        return 'Term 3';
      default: 
        return term;
    }
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }
    
    // Extract competency area and grade data separately
    const competencyAreaData = {};
    const gradeData = {};
    
    // Iterate through subjects and competencies to extract data
    subjects.forEach(subject => {
      subject.competencies.forEach(competency => {
        if (competency.area && competency.grade) {
          competencyAreaData[competency.area] = subject.name;
          gradeData[competency.area] = competency.grade;
        }
      });
    });
    
    // Format extracurricular activities into the expected structure
    const formattedActivities = {
      sports: extracurricularActivities.filter(activity => activity.trim() !== '').slice(0, Math.ceil(extracurricularActivities.length/2)),
      clubs: extracurricularActivities.filter(activity => activity.trim() !== '').slice(Math.ceil(extracurricularActivities.length/2))
    };
    
    // Restructure the data to match the backend expectations
    const gradebookData = {
      studentId: details.studentId,
      classId: details.classId,
      term: formatTerm(details.term), // Format term correctly
      year: parseInt(details.year) || new Date().getFullYear(),
      // Format attendance data correctly
      attendance: {
        totalDays: parseInt(details.daysPresent) + parseInt(details.daysAbsent) || 0,
        presentDays: parseInt(details.daysPresent) || 0
      },
      // Pass extracurricular activities
      extracurricularActivities: formattedActivities,
      // Format behavior and social growth data
      behaviorAndGrowth: {
        socialSkills: details.socialSkills,
        emotionalGrowth: details.behavior // Mapping behavior to emotionalGrowth
      },
      // Pass subjects data
      subjects: subjects.reduce((acc, subject) => {
        acc[subject.name] = {
          score: 0, // Default score
          remarks: subject.competencies.map(c => c.comment).filter(c => c).join('. ')
        };
        return acc;
      }, {}),
      // Include competency area and grade separately as required by backend
      competencyArea: competencyAreaData,
      grade: {
        average: calculateAverageGrade(subjects),
        finalGrade: calculateFinalGrade(subjects)
      }
    };
    
    console.log("Sending data to backend:", gradebookData);
    
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_REACT_APP_API_URL}/api/termly-gradebook-reports`, 
        gradebookData,
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );
  
      toast.success('Grade book data saved successfully!', {
        position: "top-center",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        className: "responsive-toast"
      });
      
      // Reset form
      resetForm();
    } catch (error) {
      console.error('Error submitting grade book data:', error);
      const errorMessage = error.response?.data?.message || error.response?.data?.error || 'An error occurred. Please try again.';
      toast.error(`Failed to save grade book data: ${errorMessage}`, {
        position: "top-center",
        autoClose: 3000,
        className: "responsive-toast"
      });
    }
  };

  // Calculate average grade from all subjects
  const calculateAverageGrade = (subjects) => {
    let totalGradePoints = 0;
    let gradeCount = 0;
    
    subjects.forEach(subject => {
      subject.competencies.forEach(comp => {
        if (comp.grade) {
          // Convert letter grade to grade points
          switch(comp.grade) {
            case 'A': totalGradePoints += 5; break;
            case 'B': totalGradePoints += 4; break;
            case 'C': totalGradePoints += 3; break;
            case 'D': totalGradePoints += 2; break;
            case 'E': totalGradePoints += 1; break;
            case 'F': totalGradePoints += 0; break;
          }
          gradeCount++;
        }
      });
    });
    
    if (gradeCount === 0) return 'N/A';
    
    const averagePoints = totalGradePoints / gradeCount;
    
    // Convert average points back to letter grade
    if (averagePoints >= 4.5) return 'A';
    if (averagePoints >= 3.5) return 'B';
    if (averagePoints >= 2.5) return 'C';
    if (averagePoints >= 1.5) return 'D';
    if (averagePoints >= 0.5) return 'E';
    return 'F';
  };
  
  // Calculate final grade based on average grade and other factors
  const calculateFinalGrade = (subjects) => {
    // Simple implementation - just use the average grade
    return calculateAverageGrade(subjects);
  };

  const resetForm = () => {
    setDetails({
      classId: '',
      studentId: '',
      term: '',
      year: new Date().getFullYear().toString(),
      daysPresent: '',
      daysAbsent: '',
      attendancePercentage: '',
      socialSkills: '',
      behavior: '',
    });
    setSubjects([{ 
      name: cbcSubjects[0], 
      competencies: [{ area: '', grade: '', comment: '' }] 
    }]);
    setExtracurricularActivities(['']);
    setStudentSearch('');
    setCustomYear('');
    setCustomSocialSkills('');
    setCustomBehavior('');
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6 lg:pl-36 transition-all duration-300">
      <div className="max-w-5xl mx-auto">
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
        
        {/* Header */}
        <div className="mb-6">
          <div className="text-sm text-gray-500 mb-2">
            Dashboard / Grade Book / Termly Report
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Termly Grade Book</h1>
          <p className="text-gray-600 mt-1">Record student performance for the academic term as per CBC curriculum</p>
        </div>
        
        {/* Form Cards */}
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-6">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 flex items-center"> 
            <FaUserGraduate className="mr-2 text-blue-600" />
            Student Information
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Class <span className="text-red-500">*</span></label>
              <select
                value={details.classId}
                onChange={(e) => handleDetailsChange('classId', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white"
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
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Student <span className="text-red-500">*</span></label>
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
              <label className="block text-sm font-medium text-gray-700 mb-1">Term <span className="text-red-500">*</span></label>
              <select
                value={details.term}
                onChange={(e) => handleDetailsChange('term', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white"
              >
                <option value="" disabled>Select Term</option>
                <option value="First Term">Term 1</option>
                <option value="Second Term">Term 2</option>
                <option value="Third Term">Term 3</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Academic Year <span className="text-red-500">*</span></label>
              <select
                value={details.year}
                onChange={(e) => handleDetailsChange('year', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white"
              >
                <option value="" disabled>Select Academic Year</option>
                {academicYears.map((year) => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
              
              {details.year === '' && (
                <div className="mt-2">
                  <input
                    type="text"
                    placeholder="Enter custom academic year"
                    value={customYear}
                    onChange={(e) => {
                      setCustomYear(e.target.value);
                      handleDetailsChange('year', e.target.value);
                    }}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
        
        {/* Attendance Section */}
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-6">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 flex items-center">
            <FaCalendarAlt className="mr-2 text-blue-600" />
            Attendance Record
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Days Present Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Days Present</label>
              <input
                type="number"
                min="0"
                placeholder="0"
                value={details.daysPresent}
                onChange={(e) => {
                  // Prevent negative values
                  const value = Math.max(0, parseInt(e.target.value) || 0);
                  handleDetailsChange('daysPresent', value.toString());
                  setTimeout(calculateAttendancePercentage, 1);
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              />
            </div>

            {/* Days Absent Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Days Absent</label>
              <input
                type="number"
                min="0"
                placeholder="0"
                value={details.daysAbsent}
                onChange={(e) => {
                  // Prevent negative values
                  const value = Math.max(0, parseInt(e.target.value) || 0);
                  handleDetailsChange('daysAbsent', value.toString());
                  setTimeout(calculateAttendancePercentage, 1);
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Attendance %</label>
              <input
                type="text"
                placeholder="0.0%"
                value={details.attendancePercentage ? `${details.attendancePercentage}%` : ''}
                readOnly
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
              />
            </div>
          </div>
        </div>
        
        {/* Behavior and Social Skills */}
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-6">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 flex items-center">
            <FaClipboardCheck className="mr-2 text-blue-600" />
            Behavior and Social Development
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Social Skills</label>
              <select
                value={details.socialSkills}
                onChange={(e) => handleDetailsChange('socialSkills', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white"
              >
                <option value="">Select Social Skills Assessment</option>
                {socialSkillsOptions.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
              
              {details.socialSkills === 'Other (Custom)' && (
                <textarea
                  placeholder="Enter custom social skills assessment"
                  value={customSocialSkills}
                  onChange={(e) => {
                    setCustomSocialSkills(e.target.value);
                    handleDetailsChange('socialSkills', e.target.value);
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all mt-2"
                  rows={3}
                />
              )}
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Behavior</label>
              <select
                value={details.behavior}
                onChange={(e) => handleDetailsChange('behavior', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white"
              >
                <option value="">Select Behavior Assessment</option>
                {behaviorOptions.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
              
              {details.behavior === 'Other (Custom)' && (
                <textarea
                  placeholder="Enter custom behavior assessment"
                  value={customBehavior}
                  onChange={(e) => {
                    setCustomBehavior(e.target.value);
                    handleDetailsChange('behavior', e.target.value);
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all mt-2"
                  rows={3}
                />
              )}
            </div>
          </div>
        </div>
        
        {/* Extracurricular Activities */}
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-6">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 flex items-center">
            <FaRunning className="mr-2 text-blue-600" />
            Extracurricular Activities
          </h2>
          
          {extracurricularActivities.map((activity, index) => (
            <div key={index} className="flex items-center mb-3">
              <input
                type="text"
                placeholder={`Activity ${index + 1}`}
                value={activity}
                onChange={(e) => handleActivityChange(index, e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              />
              <button
                type="button"
                onClick={() => removeActivity(index)}
                className="ml-2 p-2 text-red-500 hover:bg-red-50 rounded-full"
                disabled={extracurricularActivities.length === 1}
              >
                <FaTimes />
              </button>
            </div>
          ))}
          
          <button
            type="button"
            onClick={addActivity}
            className="flex items-center px-3 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-all text-sm"
          >
            <FaPlus className="mr-1" /> Add Activity
          </button>
        </div>
        
        {/* Subjects and Competencies */}
        <div className="mb-6">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 flex items-center">
            <FaBook className="mr-2 text-blue-600" />
            Academic Performance
          </h2>
          
          {subjects.map((subject, subjectIndex) => (
            <div key={subjectIndex} className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-4">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-md font-medium text-gray-800">Subject {subjectIndex + 1}</h3>
                {subjects.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeSubject(subjectIndex)}
                    className="p-1 text-red-500 hover:bg-red-50 rounded-full"
                  >
                    <FaTimes />
                  </button>
                )}
              </div>
              
              <select
                value={subject.name}
                onChange={(e) =>
                  handleInputChange(e.target.value, subjectIndex, null, 'name', 'subject')
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white mb-4"
              >
                <option value="">--Select Subject--</option>
                {cbcSubjects.map((cbcSubject) => (
                  <option key={cbcSubject} value={cbcSubject}>
                    {cbcSubject}
                  </option>
                ))}
              </select>
              
              {subject.competencies.map((competency, compIndex) => (
                <div key={compIndex} className="mb-4 bg-gray-50 p-3 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="text-sm font-medium text-gray-700">Competency {compIndex + 1}</h4>
                    {subject.competencies.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeCompetency(subjectIndex, compIndex)}
                        className="p-1 text-red-500 hover:bg-red-100 rounded-full"
                      >
                        <FaTimes size={12} />
                      </button>
                    )}
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Competency Area"
                      value={competency.area}
                      onChange={(e) =>
                        handleInputChange(
                          e.target.value,
                          subjectIndex,
                          compIndex,
                          'area',
                          'competency'
                        )
                      }
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                    />
                    
                    <select
                      value={competency.grade}
                      onChange={(e) =>
                        handleInputChange(
                          e.target.value,
                          subjectIndex,
                          compIndex,
                          'grade',
                          'competency'
                        )
                      }
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white"
                    >
                      <option value="" disabled>Select Grade</option>
                      <option value="A">A - Excellent</option>
                      <option value="B">B - Very Good</option>
                      <option value="C">C - Good</option>
                      <option value="D">D - Satisfactory</option>
                      <option value="E">E - Need Improvement</option>
                      <option value="F">F - Unsatisfactory</option>
                    </select>
                  </div>
                  
                  <textarea
                    placeholder="Teacher's comment on this competency"
                    value={competency.comment}
                    onChange={(e) =>
                      handleInputChange(
                        e.target.value,
                        subjectIndex,
                        compIndex,
                        'comment',
                        'competency'
                      )
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all mt-3"
                    rows={2}
                  />
                </div>
              ))}
              
              <button
                type="button"
                onClick={() => addCompetency(subjectIndex)}
                className="flex items-center px-3 py-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-all text-sm"
              >
                <FaPlus className="mr-1" /> Add Competency
              </button>
            </div>
          ))}
          
          <button
            type="button"
            onClick={addSubject}
            className="flex items-center px-3 py-2 bg-amber-50 text-amber-600 rounded-lg hover:bg-amber-100 transition-all text-sm"
          >
            <FaPlus className="mr-1" /> Add Subject
          </button>
        </div>
        
{/* Navigation Buttons */}
<div className="flex flex-wrap items-center gap-3 mb-6">
  <button
    type="button"
    onClick={handleSubmit}
    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center justify-center"
  >
    <FaClipboard className="mr-2" /> Submit Grade Book
  </button>
  
  <a 
    href="/teacher/termly-report-list"
    className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium flex items-center justify-center border border-gray-300"
  >
    <FaClipboardCheck className="mr-2" /> Termly Grade Book List
  </a>
</div>
      </div>
    </div>
  );
};

export default TermlyGradeBooks;

