import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { 
  FaUserGraduate, 
  FaClipboardCheck, 
  FaSearch, 
  FaChevronLeft, 
  FaChevronRight,
  FaFilter,
  FaSortAlphaDown
} from 'react-icons/fa';

const AssessmentForm = ({ 
  selectedStudent, 
  setSelectedStudent, // Added to allow selecting student from this component
  allStudents, // List of all students in the selected class
  classLevel, 
  subjects, 
  assessmentType, 
  editMode, 
  editingMarkId, 
  resetForm, 
  fetchAssessments,
  selectedMark
}) => {
  // Form state
  const [subject, setSubject] = useState('');
  const [topic, setTopic] = useState('');
  const [subtopic, setSubtopic] = useState('');
  const [correctAnswers, setCorrectAnswers] = useState('');
  const [totalAnswers, setTotalAnswers] = useState('');
  const [submitting, setSubmitting] = useState(false);
  
  // Student selection state
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [showStudentSelector, setShowStudentSelector] = useState(false);
  const [filterLetter, setFilterLetter] = useState('');
  const [sortBy, setSortBy] = useState('name'); // 'name' or 'id'
  
  const studentsPerPage = 8;

  // Set form values when editing
  useEffect(() => {
    if (editMode && selectedMark) {
      setSubject(selectedMark.subject);
      setTopic(selectedMark.topic);
      setSubtopic(selectedMark.subtopic);
      setCorrectAnswers(selectedMark.correctAnswers);
      setTotalAnswers(selectedMark.totalAnswers);
    }
  }, [editMode, selectedMark]);

  // Reset form when not editing
  useEffect(() => {
    if (!editMode) {
      setSubject('');
      setTopic('');
      setSubtopic('');
      setCorrectAnswers('');
      setTotalAnswers('');
    }
  }, [editMode, selectedStudent]);

  // Get performance level based on score
  const getPerformanceLevel = (correct, total) => {
    if (!correct || !total) return '';
    const percentage = (correct / total) * 100;
    if (percentage >= 90) return 'Excellent';
    if (percentage >= 75) return 'Meets Expectation';
    if (percentage >= 50) return 'Average';
    return 'Below Average';
  };
  
  // Get badge color based on performance level
  const getPerformanceBadgeColor = (level) => {
    switch(level) {
      case 'Excellent': return 'bg-green-100 text-green-800';
      case 'Meets Expectation': return 'bg-blue-100 text-blue-800';
      case 'Average': return 'bg-yellow-100 text-yellow-800';
      case 'Below Average': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  // Handle form submission
  const handleSubmitMarks = async (e) => {
    e.preventDefault();
    
    if (!selectedStudent || !classLevel || !subject || !topic || !subtopic || !correctAnswers || !totalAnswers) {
      toast.error('Please fill in all required fields', {
        position: "top-center",
      });
      return;
    }
    
    if (parseInt(correctAnswers) > parseInt(totalAnswers)) {
      toast.error('Correct answers cannot be greater than total questions', {
        position: "top-center",
      });
      return;
    }
    
    setSubmitting(true);
    
    try {
      const baseUrl = `${import.meta.env.VITE_REACT_APP_API_URL}/api/entered-marks`;
      const url = editMode 
        ? `${baseUrl}/${editingMarkId}`
        : assessmentType === 'Formative'
          ? `${baseUrl}/formative`
          : `${baseUrl}/summative`;
      
      const method = editMode ? 'put' : 'post';
      
      const payload = {
        student_id: selectedStudent.id, 
        class_level: classLevel,
        admission_number: selectedStudent.id,
        subject,
        topic,
        subtopic,
        assessment_type: assessmentType,
        correct_answers: correctAnswers,
        total_answers: totalAnswers,
      };
      
      await axios({
        method,
        url,
        data: payload,
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });

      // Refresh assessments
      await fetchAssessments();
      
      // Reset form
      resetForm();
      setSubject('');
      setTopic('');
      setSubtopic('');
      setCorrectAnswers('');
      setTotalAnswers('');
      
      toast.success(`${assessmentType} assessment ${editMode ? 'updated' : 'added'} successfully!`, {
        position: "top-center",
        autoClose: 2000,
      });
    } catch (error) {
      console.error(`Error ${editMode ? 'updating' : 'submitting'} marks:`, error);
      toast.error(`Failed to ${editMode ? 'update' : 'submit'} ${assessmentType} assessment`, {
        position: "top-center",
      });
    } finally {
      setSubmitting(false);
    }
  };

  // Cancel editing
  const handleCancelEdit = () => {
    resetForm();
    setSubject('');
    setTopic('');
    setSubtopic('');
    setCorrectAnswers('');
    setTotalAnswers('');
    toast.info('Editing cancelled');
  };

  // Filter and sort students
  const filteredStudents = allStudents?.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                        student.id.toString().includes(searchTerm);
    const matchesLetter = !filterLetter || student.name.charAt(0).toLowerCase() === filterLetter.toLowerCase();
    return matchesSearch && matchesLetter;
  }) || [];

  // Sort students
  const sortedStudents = [...filteredStudents].sort((a, b) => {
    if (sortBy === 'name') {
      return a.name.localeCompare(b.name);
    } else {
      return a.id - b.id;
    }
  });

  // Paginate students
  const indexOfLastStudent = currentPage * studentsPerPage;
  const indexOfFirstStudent = indexOfLastStudent - studentsPerPage;
  const currentStudents = sortedStudents.slice(indexOfFirstStudent, indexOfLastStudent);
  const totalPages = Math.ceil(sortedStudents.length / studentsPerPage);

  // Generate alphabet filter buttons
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  
  return (
    <div id="assessment-form" className="bg-white rounded-xl shadow-md p-3 sm:p-6 w-full">
      <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
        <FaClipboardCheck className="mr-2 text-blue-600" />
        {editMode ? 'Edit' : 'New'} {assessmentType} Assessment
      </h2>
      
      {!selectedStudent ? (
        <div 
          className="bg-gray-50 rounded-lg p-4 sm:p-6 text-center cursor-pointer hover:bg-gray-100 transition-colors"
          onClick={() => setShowStudentSelector(true)}
        >
          <FaUserGraduate className="mx-auto text-gray-400 text-3xl mb-3" />
          <p className="text-gray-600 mb-2">No student selected</p>
          <p className="text-gray-500 text-sm">Click here to select a student</p>
        </div>
      ) : (
        <>
          {/* Selected Student Card */}
          <div className="bg-blue-50 border border-blue-100 rounded-lg p-3 sm:p-4 mb-4 sm:mb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="bg-blue-100 text-blue-600 p-2 sm:p-3 rounded-full">
                  <FaUserGraduate size={16} />
                </div>
                <div className="ml-3 sm:ml-4">
                  <h3 className="font-medium text-gray-900 text-sm sm:text-base">{selectedStudent.name}</h3>
                  <p className="text-xs sm:text-sm text-gray-600">ID: {selectedStudent.id}</p>
                </div>
              </div>
              <button 
                onClick={() => setShowStudentSelector(true)}
                className="text-xs sm:text-sm bg-blue-100 hover:bg-blue-200 text-blue-700 py-1 px-2 sm:px-3 rounded-md transition-colors"
              >
                Change
              </button>
            </div>
          </div>
          
          <form onSubmit={handleSubmitMarks} className="space-y-3 sm:space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {/* Subject */}
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                  Subject<span className="text-red-500">*</span>
                </label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full p-2 sm:p-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                >
                  <option value="">Select Subject</option>
                  {subjects.map((subj, index) => (
                    <option key={index} value={subj}>
                      {subj}
                    </option>
                  ))}
                </select>
              </div>

              {/* Topic */}
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                  Topic<span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full p-2 sm:p-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter topic name"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {/* Subtopic */}
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                  Subtopic<span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={subtopic}
                  onChange={(e) => setSubtopic(e.target.value)}
                  className="w-full p-2 sm:p-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter subtopic name"
                  required
                />
              </div>

              {/* Score */}
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                    Correct Answers<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={correctAnswers}
                    onChange={(e) => setCorrectAnswers(e.target.value)}
                    className="w-full p-2 sm:p-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                    Total Questions<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={totalAnswers}
                    onChange={(e) => setTotalAnswers(e.target.value)}
                    className="w-full p-2 sm:p-2.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="0"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Performance Preview */}
            {correctAnswers && totalAnswers && (
              <div className="mt-2">
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                  Performance Preview
                </label>
                <div className="bg-gray-50 p-2 sm:p-3 rounded-lg border border-gray-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs sm:text-sm text-gray-600">
                        Score: {correctAnswers}/{totalAnswers} ({((correctAnswers / totalAnswers) * 100).toFixed(1)}%)
                      </p>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${getPerformanceBadgeColor(getPerformanceLevel(correctAnswers, totalAnswers))}`}>
                        {getPerformanceLevel(correctAnswers, totalAnswers)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Form Actions */}
            <div className="mt-4 flex justify-end space-x-2 sm:space-x-3">
              {editMode && (
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                  disabled={submitting}
                >
                  Cancel
                </button>
              )}
              <button
                type="submit"
                className="px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
                disabled={submitting}
              >
                {submitting ? (
                  <>
                    <div className="mr-1 sm:mr-2 w-3 h-3 sm:w-4 sm:h-4 border-t-2 border-b-2 border-white rounded-full animate-spin"></div>
                    {editMode ? 'Updating...' : 'Submitting...'}
                  </>
                ) : (
                  <>{editMode ? 'Update Assessment' : 'Submit Assessment'}</>
                )}
              </button>
            </div>
          </form>
        </>
      )}

      {/* Student Selector Modal */}
      {showStudentSelector && allStudents && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-hidden flex flex-col">
            <div className="p-4 bg-blue-50 border-b border-blue-100 flex justify-between items-center">
              <h3 className="font-semibold text-lg text-gray-800">Select Student</h3>
              <button 
                onClick={() => setShowStudentSelector(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            
            <div className="p-4 border-b border-gray-100">
              <div className="flex flex-col sm:flex-row gap-2 mb-3">
                {/* Search bar */}
                <div className="relative flex-grow">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaSearch className="text-gray-400" size={14} />
                  </div>
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => {
                      setSearchTerm(e.target.value);
                      setCurrentPage(1); // Reset to first page on search
                    }}
                    placeholder="Search by name or ID..."
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm"
                  />
                </div>
                
                {/* Sort and filter dropdown */}
                <div className="flex gap-2">
                  <button
                    onClick={() => setSortBy(sortBy === 'name' ? 'id' : 'name')}
                    className="flex items-center gap-1 px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm"
                  >
                    <FaSortAlphaDown size={14} />
                    <span className="hidden sm:inline">Sort: {sortBy === 'name' ? 'Name' : 'ID'}</span>
                  </button>
                  
                  <div className="relative group">
                    <button
                      className="flex items-center gap-1 px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm"
                    >
                      <FaFilter size={14} />
                      <span className="hidden sm:inline">Filter{filterLetter ? `: ${filterLetter}` : ''}</span>
                    </button>
                    <div className="absolute right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10 hidden group-hover:block">
                      <div className="p-2 grid grid-cols-9 gap-1">
                        <button
                          key="all"
                          onClick={() => {
                            setFilterLetter('');
                            setCurrentPage(1);
                          }}
                          className={`h-6 w-6 flex items-center justify-center rounded ${!filterLetter ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}
                        >
                          All
                        </button>
                        {alphabet.map(letter => (
                          <button
                            key={letter}
                            onClick={() => {
                              setFilterLetter(letter);
                              setCurrentPage(1);
                            }}
                            className={`h-6 w-6 flex items-center justify-center rounded ${filterLetter === letter ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}
                          >
                            {letter}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Alphabet filter (visible on larger screens) */}
              <div className="hidden sm:flex flex-wrap gap-1 mb-2">
                <button
                  onClick={() => {
                    setFilterLetter('');
                    setCurrentPage(1);
                  }}
                  className={`text-xs px-2 py-1 rounded ${!filterLetter ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 hover:bg-gray-200'}`}
                >
                  All
                </button>
                {alphabet.map(letter => (
                  <button
                    key={letter}
                    onClick={() => {
                      setFilterLetter(letter);
                      setCurrentPage(1);
                    }}
                    className={`text-xs px-2 py-1 rounded ${filterLetter === letter ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 hover:bg-gray-200'}`}
                  >
                    {letter}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="flex-grow overflow-y-auto max-h-64">
              {currentStudents.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-4">
                  {currentStudents.map(student => (
                    <div
                      key={student.id}
                      onClick={() => {
                        setSelectedStudent(student);
                        setShowStudentSelector(false);
                      }}
                      className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-200 cursor-pointer transition-colors"
                    >
                      <div className="bg-gray-100 text-gray-600 p-2 rounded-full">
                        <FaUserGraduate size={16} />
                      </div>
                      <div className="ml-3">
                        <h4 className="font-medium text-gray-900 text-sm">{student.name}</h4>
                        <p className="text-xs text-gray-600">ID: {student.id}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center text-gray-500">
                  No students match your search
                </div>
              )}
            </div>
            
            {/* Pagination */}
            {totalPages > 1 && (
              <div className="p-3 border-t border-gray-100 flex justify-between items-center">
                <span className="text-xs text-gray-500">
                  Showing {indexOfFirstStudent + 1}-{Math.min(indexOfLastStudent, sortedStudents.length)} of {sortedStudents.length}
                </span>
                <div className="flex items-center space-x-1">
                  <button
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                    className={`p-1 rounded ${currentPage === 1 ? 'text-gray-300' : 'text-gray-700 hover:bg-gray-100'}`}
                  >
                    <FaChevronLeft size={14} />
                  </button>
                  
                  {/* Page numbers */}
                  <div className="flex items-center space-x-1">
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      let pageNum;
                      if (totalPages <= 5) {
                        pageNum = i + 1;
                      } else if (currentPage <= 3) {
                        pageNum = i + 1;
                      } else if (currentPage >= totalPages - 2) {
                        pageNum = totalPages - 4 + i;
                      } else {
                        pageNum = currentPage - 2 + i;
                      }
                      
                      return (
                        <button
                          key={pageNum}
                          onClick={() => setCurrentPage(pageNum)}
                          className={`w-6 h-6 flex items-center justify-center text-xs rounded ${
                            currentPage === pageNum 
                              ? 'bg-blue-100 text-blue-700' 
                              : 'hover:bg-gray-100'
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    })}
                  </div>
                  
                  <button
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className={`p-1 rounded ${currentPage === totalPages ? 'text-gray-300' : 'text-gray-700 hover:bg-gray-100'}`}
                  >
                    <FaChevronRight size={14} />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AssessmentForm;