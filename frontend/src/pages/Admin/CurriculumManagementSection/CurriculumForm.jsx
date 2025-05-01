import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FaPlus, FaTrash } from 'react-icons/fa';

const CurriculumForm = ({ fetchCurriculums, apiBaseUrl, classes }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newCurriculum, setNewCurriculum] = useState({
    section: '',
    grade: '',
    subject: '',
    lesson: '',
    timetable: '',
    subTopics: [''],
  });

  const sectionOptions = [
    'Early Years',
    'Middle School',
    'Junior Secondary'
  ];

  const subjects = [
    'Mathematics',
    'English',
    'Kiswahili',
    'Kenyan Sign Language',
    'Integrated Science',
    'Social Studies',
    'Christian Religious Education (CRE)',
    'Islamic Religious Education (IRE)',
    'Hindu Religious Education (HRE)',
    'Physical and Health Education',
    'Life Skills Education'
  ];

  const handleAddCurriculum = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const { section, grade, subject, lesson, timetable, subTopics } = newCurriculum;

      // Filter out empty sub-topics
      const filteredSubTopics = subTopics.filter(topic => topic.trim() !== '');

      if (section && grade && subject) {
        // Use apiBaseUrl passed as prop
        const url = `${apiBaseUrl || import.meta.env.VITE_REACT_APP_API_URL || 'http://localhost:5000'}/api/curriculum-entries`;
        
        console.log('Submitting to URL:', url);
        console.log('Payload:', {
          section,
          grade,
          subject, 
          lesson,
          timetable,
          subTopics: filteredSubTopics,
        });
        
        const response = await axios.post(
          url,
          {
            section,
            grade,
            subject,
            lesson,
            timetable,
            subTopics: filteredSubTopics,
          },
          {
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json'
            },
            timeout: 10000 // 10 second timeout
          }
        );
        
        console.log('API Response:', response);
        
        await fetchCurriculums();
        setNewCurriculum({
          section: '',
          grade: '',
          subject: '',
          lesson: '',
          timetable: '',
          subTopics: [''],
        });
        
        toast.success('Curriculum added successfully', {
          autoClose: 2000,
          position: "top-center",
          hideProgressBar: false,
        });
      } else {
        toast.error('Please fill in all required fields (Section, Grade, and Subject)', {
          autoClose: 3000,
          position: "top-center",
        });
      }
    } catch (error) {
      console.error('Error adding curriculum:', error);
      
      // Enhanced error reporting
      const errorMessage = error.response?.data?.message || 
                          (error.response?.status === 404 ? 'API endpoint not found' : 
                          (error.code === 'ECONNABORTED' ? 'Request timed out' : 
                          'Failed to add curriculum'));
      
      toast.error(errorMessage, {
        autoClose: 5000,
        position: "top-center",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAddSubTopic = () => {
    setNewCurriculum((prev) => ({
      ...prev,
      subTopics: [...prev.subTopics, ''],
    }));
  };

  const handleRemoveSubTopic = (indexToRemove) => {
    if (newCurriculum.subTopics.length > 1) {
      setNewCurriculum((prev) => ({
        ...prev,
        subTopics: prev.subTopics.filter((_, index) => index !== indexToRemove),
      }));
    }
  };

  const handleSubTopicChange = (index, value) => {
    const updatedSubTopics = [...newCurriculum.subTopics];
    updatedSubTopics[index] = value;
    setNewCurriculum((prev) => ({
      ...prev,
      subTopics: updatedSubTopics,
    }));
  };

  return (
    <form onSubmit={handleAddCurriculum} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Section <span className="text-red-500">*</span></label>
          <select
            value={newCurriculum.section}
            onChange={(e) => setNewCurriculum({ ...newCurriculum, section: e.target.value })}
            required
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white"
          >
            <option value="">Select Section</option>
            {sectionOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Grade <span className="text-red-500">*</span></label>
          <select
            value={newCurriculum.grade}
            onChange={(e) => setNewCurriculum({ ...newCurriculum, grade: e.target.value })}
            required
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white"
          >
            <option value="">Select Grade</option>
            {Array.isArray(classes) && classes.map((classItem) => (
              <option key={classItem.id} value={classItem.grade}>
                {classItem.grade}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Subject <span className="text-red-500">*</span></label>
          <select
            value={newCurriculum.subject}
            onChange={(e) => setNewCurriculum({ ...newCurriculum, subject: e.target.value })}
            required
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white"
          >
            <option value="" disabled>Select subject</option>
            {subjects.map((subject) => (
              <option key={subject} value={subject}>
                {subject}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Lesson (optional)</label>
          <input
            type="text"
            placeholder="Example: Introduction to Algebra"
            value={newCurriculum.lesson}
            onChange={(e) => setNewCurriculum({ ...newCurriculum, lesson: e.target.value })}
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Timetable (optional)</label>
          <input
            type="text"
            placeholder="Example: Mon 10 AM - 12 PM"
            value={newCurriculum.timetable}
            onChange={(e) => setNewCurriculum({ ...newCurriculum, timetable: e.target.value })}
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
          />
        </div>
      </div>

      <div className="mt-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">Sub-Topics</label>
        <div className="space-y-2">
          {newCurriculum.subTopics.map((subTopic, index) => (
            <div key={index} className="flex space-x-2">
              <input
                type="text"
                placeholder={`Sub-topic ${index + 1}`}
                value={subTopic}
                onChange={(e) => handleSubTopicChange(index, e.target.value)}
                className="flex-grow p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              />
              {newCurriculum.subTopics.length > 1 && (
                <button
                  type="button"
                  onClick={() => handleRemoveSubTopic(index)}
                  className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50 transition-all"
                  title="Remove sub-topic"
                >
                  <FaTrash />
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={handleAddSubTopic}
            className="w-full p-2 text-center bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 transition-all"
          >
            <FaPlus className="mr-2" /> Add Sub-Topic
          </button>
        </div>
      </div>

      <div className="flex justify-end mt-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className={`w-full sm:w-auto px-6 py-2 ${isSubmitting ? 'bg-blue-400' : 'bg-blue-600 hover:bg-blue-700'} text-white rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 shadow-md`}
        >
          {isSubmitting ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white mr-2"></div>
              Processing...
            </div>
          ) : (
            'Add Curriculum'
          )}
        </button>
      </div>
      
      <p className="text-xs text-gray-500 mt-2 text-right">
        Fields marked with <span className="text-red-500">*</span> are required
      </p>
    </form>
  );
};

export default CurriculumForm;
