import React, { useState } from 'react';
import { FaTrash, FaEdit, FaChevronDown, FaChevronUp, FaSearch } from 'react-icons/fa';

const CurriculumListDisplay = ({ curriculums, handleDeleteCurriculum, handleUpdateCurriculum }) => {
  const [expandedGrades, setExpandedGrades] = useState({});
  const [expandedSubjects, setExpandedSubjects] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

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

  const getCurriculumsByGradeAndSubject = () => {
    // Filter curriculums based on search term if provided
    const filteredCurriculums = searchTerm
      ? curriculums.filter(curr => 
          curr.topic.toLowerCase().includes(searchTerm.toLowerCase()) ||
          curr.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (curr.lesson && curr.lesson.toLowerCase().includes(searchTerm.toLowerCase())) ||
          (curr.teacher && curr.teacher.name.toLowerCase().includes(searchTerm.toLowerCase()))
        )
      : curriculums;

    const grades = {};
    filteredCurriculums.forEach(curriculum => {
      const gradeName = curriculum.class ? curriculum.class.grade : 'Unassigned';
      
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

  return (
    <div className="space-y-6">
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <FaSearch className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
          placeholder="Search by topic, subject, lesson or teacher..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {Object.keys(grades).length > 0 ? (
        <div className="space-y-6">
          {Object.keys(grades).sort().map(grade => (
            <div key={grade} className="border border-gray-200 rounded-lg overflow-hidden shadow-sm">
              <div 
                className="bg-gray-100 p-4 flex justify-between items-center cursor-pointer hover:bg-gray-200 transition-colors"
                onClick={() => toggleGrade(grade)}
              >
                <h3 className="text-xl font-bold text-gray-800 flex items-center">
                  {expandedGrades[grade] ? <FaChevronUp className="mr-2" /> : <FaChevronDown className="mr-2" />}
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
                          <h4 className="font-semibold text-gray-800 flex items-center">
                            {expandedSubjects[gradeSubjectKey] ? <FaChevronUp className="mr-2" /> : <FaChevronDown className="mr-2" />}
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
                                <div className="bg-white rounded-lg shadow-sm p-4 hover:shadow-md transition-shadow">
                                  <div className="flex flex-col sm:flex-row justify-between">
                                    <div className="flex-grow space-y-2">
                                      <div className="flex flex-col md:flex-row md:items-center gap-2">
                                        <h4 className="text-lg font-bold text-gray-800">
                                          {curriculum.topic}
                                        </h4>
                                        {curriculum.section && (
                                          <span className="bg-gray-200 text-gray-800 px-2 py-1 rounded text-xs">
                                            Section {curriculum.section}
                                          </span>
                                        )}
                                      </div>
                                      {curriculum.lesson && (
                                        <p className="text-sm text-gray-600">
                                          <span className="font-medium">Lesson:</span> {curriculum.lesson}
                                        </p>
                                      )}
                                      <p className="text-sm text-gray-600">
                                        <span className="font-medium">Teacher:</span> {curriculum.teacher ? curriculum.teacher.name : 'No teacher assigned'}
                                      </p>
                                      <p className="text-sm text-gray-600">
                                        <span className="font-medium">Timetable:</span> {curriculum.timetable}
                                      </p>
                                      
                                      <div className="mt-3">
                                        <p className="text-sm font-medium text-gray-700">Sub-Topics:</p>
                                        <ul className="ml-5 mt-1 space-y-1 list-disc">
                                          {(Array.isArray(curriculum.subTopics) ? curriculum.subTopics : []).map((subTopic, index) => (
                                            <li key={index} className="text-sm text-gray-600">{subTopic}</li>
                                          ))}
                                        </ul>
                                      </div>
                                    </div>
                                    
                                    <div className="flex mt-4 sm:mt-0 sm:ml-4 space-x-3 items-start">
                                      <button
                                        onClick={() => handleUpdateCurriculum(curriculum.id, curriculum)}
                                        className="text-yellow-500 hover:text-yellow-700 p-2 rounded-full hover:bg-yellow-100 transition-colors"
                                        title="Edit curriculum"
                                      >
                                        <FaEdit size={18} />
                                      </button>
                                      
                                      {confirmDeleteId === curriculum.id ? (
                                        <div className="flex space-x-2">
                                          <button
                                            onClick={() => executeDelete(curriculum.id)}
                                            className="bg-red-500 text-white px-2 py-1 rounded text-xs hover:bg-red-600 transition-colors"
                                          >
                                            Confirm
                                          </button>
                                          <button
                                            onClick={cancelDelete}
                                            className="bg-gray-300 text-gray-800 px-2 py-1 rounded text-xs hover:bg-gray-400 transition-colors"
                                          >
                                            Cancel
                                          </button>
                                        </div>
                                      ) : (
                                        <button
                                          onClick={() => confirmDelete(curriculum.id)}
                                          className="text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-100 transition-colors"
                                          title="Delete curriculum"
                                        >
                                          <FaTrash size={18} />
                                        </button>
                                      )}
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
        <div className="text-center py-10">
          <p className="text-gray-500 italic">
            {searchTerm ? 'No matching curriculums found. Try a different search term.' : 'No curriculums available'}
          </p>
        </div>
      )}
    </div>
  );
};

export default CurriculumListDisplay;
