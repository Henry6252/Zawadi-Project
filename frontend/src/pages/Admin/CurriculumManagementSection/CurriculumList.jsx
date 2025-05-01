import React, { useState } from 'react';
import { 
  FaTrash, FaEdit, FaChevronDown, FaChevronUp, 
  FaSearch, FaFilter, FaTimes, FaSort 
} from 'react-icons/fa';

const CurriculumListDisplay = ({ curriculums, handleDeleteCurriculum, handleUpdateCurriculum }) => {
  const [expandedGrades, setExpandedGrades] = useState({});
  const [expandedSubjects, setExpandedSubjects] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [filterOptions, setFilterOptions] = useState({
    section: '',
    grade: '',
    subject: ''
  });
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('grade'); // Default sort by grade

  const toggleGrade = (grade) => {
    setExpandedGrades(prev => ({
      ...prev,
      [grade]: !prev[grade]
    }));
  };

  const toggleSubject = (gradeSubject) => {
    setExpandedSubjects(prev => ({
      ...prev,
      [gradeSubject]: !prev[gradeSubject]
    }));
  };

  const handleFilterChange = (field, value) => {
    setFilterOptions(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const resetFilters = () => {
    setFilterOptions({
      section: '',
      grade: '',
      subject: ''
    });
  };

  const getUniqueValues = (field) => {
    const values = new Set();
    curriculums.forEach(curriculum => {
      if (curriculum[field]) {
        values.add(curriculum[field]);
      }
    });
    return Array.from(values).sort();
  };

  const getCurriculumsByGradeAndSubject = () => {
    // Apply filters and search
    let filteredCurriculums = curriculums;
    
    // Apply section filter
    if (filterOptions.section) {
      filteredCurriculums = filteredCurriculums.filter(curr => 
        curr.section && curr.section.toLowerCase() === filterOptions.section.toLowerCase()
      );
    }
    
    // Apply grade filter
    if (filterOptions.grade) {
      filteredCurriculums = filteredCurriculums.filter(curr => 
        curr.grade && curr.grade.toLowerCase() === filterOptions.grade.toLowerCase()
      );
    }
    
    // Apply subject filter
    if (filterOptions.subject) {
      filteredCurriculums = filteredCurriculums.filter(curr => 
        curr.subject && curr.subject.toLowerCase() === filterOptions.subject.toLowerCase()
      );
    }
    
    // Apply search term
    if (searchTerm) {
      filteredCurriculums = filteredCurriculums.filter(curr => 
        (curr.subject && curr.subject.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (curr.lesson && curr.lesson.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (curr.grade && curr.grade.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (curr.section && curr.section.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Sort curriculums
    if (sortBy === 'grade') {
      filteredCurriculums.sort((a, b) => (a.grade || '').localeCompare(b.grade || ''));
    } else if (sortBy === 'subject') {
      filteredCurriculums.sort((a, b) => (a.subject || '').localeCompare(b.subject || ''));
    } else if (sortBy === 'section') {
      filteredCurriculums.sort((a, b) => (a.section || '').localeCompare(b.section || ''));
    }

    // Group by grade and subject
    const grades = {};
    filteredCurriculums.forEach(curriculum => {
      const gradeName = curriculum.grade || 'Unassigned';
      
      if (!grades[gradeName]) {
        grades[gradeName] = {};
      }
      if (!grades[gradeName][curriculum.subject]) {
        grades[gradeName][curriculum.subject] = [];
      }
      grades[gradeName][curriculum.subject].push(curriculum);
    });
    return grades;
  };

  const confirmDelete = (id) => {
    setConfirmDeleteId(id);
  };

  const cancelDelete = () => {
    setConfirmDeleteId(null);
  };

  const executeDelete = (id) => {
    handleDeleteCurriculum(id);
    setConfirmDeleteId(null);
  };

  const grades = getCurriculumsByGradeAndSubject();
  const uniqueSections = getUniqueValues('section');
  const uniqueGrades = getUniqueValues('grade');
  const uniqueSubjects = getUniqueValues('subject');

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm p-4 mb-4">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 mb-4">
          {/* Search Input */}
          <div className="relative w-full sm:w-1/2">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FaSearch className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              placeholder="Search curriculums..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          {/* Filter Toggle Button */}
          <div className="flex space-x-2">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center px-3 py-2 bg-blue-50 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors"
            >
              <FaFilter className="mr-2" />
              {showFilters ? 'Hide Filters' : 'Show Filters'}
            </button>
            
            {/* Sort Dropdown */}
            <div className="relative inline-block">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-gray-50 border border-gray-300 text-gray-700 py-2 px-3 pr-8 rounded-lg focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="grade">Sort by Grade</option>
                <option value="subject">Sort by Subject</option>
                <option value="section">Sort by Section</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                <FaSort size={12} />
              </div>
            </div>
          </div>
        </div>
        
        {/* Filter Panel */}
        {showFilters && (
          <div className="bg-gray-50 p-4 rounded-lg mb-4 border border-gray-200 animate-fadeIn">
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-medium text-gray-700">Filter Curriculums</h3>
              <button 
                onClick={resetFilters}
                className="text-sm text-blue-600 hover:text-blue-800 flex items-center"
              >
                <FaTimes className="mr-1" /> Reset
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Section Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Section</label>
                <select
                  value={filterOptions.section}
                  onChange={(e) => handleFilterChange('section', e.target.value)}
                  className="w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">All Sections</option>
                  {uniqueSections.map(section => (
                    <option key={section} value={section}>{section}</option>
                  ))}
                </select>
              </div>
              
              {/* Grade Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Grade</label>
                <select
                  value={filterOptions.grade}
                  onChange={(e) => handleFilterChange('grade', e.target.value)}
                  className="w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">All Grades</option>
                  {uniqueGrades.map(grade => (
                    <option key={grade} value={grade}>{grade}</option>
                  ))}
                </select>
              </div>
              
              {/* Subject Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                <select
                  value={filterOptions.subject}
                  onChange={(e) => handleFilterChange('subject', e.target.value)}
                  className="w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">All Subjects</option>
                  {uniqueSubjects.map(subject => (
                    <option key={subject} value={subject}>{subject}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}
      </div>

      {Object.keys(grades).length > 0 ? (
        <div className="space-y-6">
          {Object.keys(grades).sort().map(grade => (
            <div key={grade} className="border border-gray-200 rounded-lg overflow-hidden shadow-sm bg-white">
              <div 
                className="bg-gray-100 p-4 flex justify-between items-center cursor-pointer hover:bg-gray-200 transition-colors"
                onClick={() => toggleGrade(grade)}
              >
                <h3 className="text-lg font-bold text-gray-800 flex items-center">
                  {expandedGrades[grade] ? 
                    <FaChevronUp className="mr-2 h-4 w-4 text-blue-600" /> : 
                    <FaChevronDown className="mr-2 h-4 w-4 text-blue-600" />
                  }
                  Grade: {grade}
                </h3>
                <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm">
                  {Object.keys(grades[grade]).reduce((acc, subject) => acc + grades[grade][subject].length, 0)} items
                </span>
              </div>
              
              {expandedGrades[grade] && (
                <div className="p-4 space-y-4">
                  {Object.keys(grades[grade]).sort().map(subject => {
                    const gradeSubjectKey = `${grade}-${subject}`;
                    return (
                      <div key={subject} className="border border-gray-200 rounded-lg overflow-hidden">
                        <div 
                          className="bg-blue-50 p-3 flex justify-between items-center cursor-pointer hover:bg-blue-100 transition-colors"
                          onClick={() => toggleSubject(gradeSubjectKey)}
                        >
                          <h4 className="text-base font-semibold text-gray-800 flex items-center">
                            {expandedSubjects[gradeSubjectKey] ? 
                              <FaChevronUp className="mr-2 h-4 w-4 text-blue-600" /> : 
                              <FaChevronDown className="mr-2 h-4 w-4 text-blue-600" />
                            }
                            Subject: {subject}
                          </h4>
                          <span className="bg-blue-500 text-white px-2 py-1 rounded-full text-xs">
                            {grades[grade][subject].length} items
                          </span>
                        </div>
                        
                        {expandedSubjects[gradeSubjectKey] && (
                          <div className="divide-y divide-gray-200">
                            {grades[grade][subject].map(curriculum => (
                              <div key={curriculum.id} className="p-4">
                                <div className="bg-white rounded-lg shadow-sm p-4 hover:shadow-md transition-shadow border border-gray-100">
                                  <div className="flex flex-col sm:flex-row justify-between">
                                    <div className="flex-grow space-y-2">
                                      <div className="flex flex-wrap items-center gap-2 mb-2">
                                        {curriculum.section && (
                                          <span className="bg-indigo-100 text-indigo-800 font-medium px-2 py-1 rounded text-xs">
                                            {curriculum.section}
                                          </span>
                                        )}
                                        {curriculum.grade && (
                                          <span className="bg-green-100 text-green-800 font-medium px-2 py-1 rounded text-xs">
                                            Grade {curriculum.grade}
                                          </span>
                                        )}
                                      </div>
                                      
                                      <h4 className="text-base font-bold text-gray-800">
                                        {subject}
                                        {curriculum.lesson && (
                                          <span className="font-normal text-gray-600 ml-2">
                                            - {curriculum.lesson}
                                          </span>
                                        )}
                                      </h4>
                                      
                                      {curriculum.timetable && (
                                        <p className="text-sm text-gray-600">
                                          <span className="font-medium">Schedule:</span> {curriculum.timetable}
                                        </p>
                                      )}
                                      
                                      {curriculum.subTopics && curriculum.subTopics.length > 0 && (
                                        <div className="mt-3">
                                          <p className="text-sm font-medium text-gray-700 mb-1">Sub-Topics:</p>
                                          <ul className="ml-5 mt-1 space-y-1 list-disc">
                                            {Array.isArray(curriculum.subTopics) ? 
                                              curriculum.subTopics.map((subTopic, index) => (
                                                <li key={index} className="text-sm text-gray-600">{subTopic}</li>
                                              )) : 
                                              <li className="text-sm text-gray-600">No sub-topics available</li>
                                            }
                                          </ul>
                                        </div>
                                      )}
                                    </div>
                                    
                                    <div className="flex mt-3 sm:mt-0 sm:ml-4">
                                      <div className="flex flex-col sm:flex-row gap-2">
                                        <button
                                          onClick={() => handleUpdateCurriculum(curriculum.id, curriculum)}
                                          className="flex items-center justify-center px-3 py-2 bg-yellow-50 text-yellow-600 border border-yellow-200 rounded-md hover:bg-yellow-100 transition-colors"
                                          title="Edit curriculum"
                                        >
                                          <FaEdit className="mr-2" /> Edit
                                        </button>
                                        
                                        {confirmDeleteId === curriculum.id ? (
                                          <div className="flex gap-2">
                                            <button
                                              onClick={() => executeDelete(curriculum.id)}
                                              className="bg-red-500 text-white px-3 py-2 rounded-md hover:bg-red-600 transition-colors"
                                            >
                                              Confirm
                                            </button>
                                            <button
                                              onClick={cancelDelete}
                                              className="bg-gray-300 text-gray-800 px-3 py-2 rounded-md hover:bg-gray-400 transition-colors"
                                            >
                                              Cancel
                                            </button>
                                          </div>
                                        ) : (
                                          <button
                                            onClick={() => confirmDelete(curriculum.id)}
                                            className="flex items-center justify-center px-3 py-2 bg-red-50 text-red-600 border border-red-200 rounded-md hover:bg-red-100 transition-colors"
                                            title="Delete curriculum"
                                          >
                                            <FaTrash className="mr-2" /> Delete
                                          </button>
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-10 bg-white rounded-lg shadow-sm">
          <p className="text-gray-500 italic">
            {searchTerm || filterOptions.section || filterOptions.grade || filterOptions.subject ? 
              'No matching curriculums found. Try different search terms or filters.' : 
              'No curriculums available. Add your first curriculum using the form above.'}
          </p>
        </div>
      )}
    </div>
  );
};

export default CurriculumListDisplay;
