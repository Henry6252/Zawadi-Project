import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FaPlus, FaTrash } from 'react-icons/fa';

const CurriculumForm = ({ fetchCurriculums, classes, teachers }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newCurriculum, setNewCurriculum] = useState({
    section: '',
    grade: '',
    subject: '',
    lesson: '',
    topic: '',
    subTopics: [''],
    teacherId: '',
    timetable: '',
    class_id: '',
  });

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
    
    const { section, grade, subject, lesson, topic, subTopics, teacherId, timetable, class_id } = newCurriculum;

    // Filter out empty sub-topics
    const filteredSubTopics = subTopics.filter(topic => topic.trim() !== '');

    if (subject && topic && filteredSubTopics.length > 0 && teacherId && timetable && class_id) {
      try {
        const response = await axios.post(
          `${import.meta.env.VITE_REACT_APP_API_URL}/api/curriculum-entries`,
          {
            section,
            grade,
            subject,
            lesson,
            topic,
            subTopics: filteredSubTopics,
            teacherId,
            timetable,
            class_id,
          },
          {
            headers: {
              'Content-Type': 'application/json',
            },
          }
        );
        
        await fetchCurriculums();
        setNewCurriculum({
          section: '',
          grade: '',
          subject: '',
          lesson: '',
          topic: '',
          subTopics: [''],
          teacherId: '',
          timetable: '',
          class_id: '',
        });
        
        toast.success('Curriculum added successfully', {
          autoClose: 2000,
          position: "top-center",
          hideProgressBar: false,
        });
      } catch (error) {
        console.error('Error adding curriculum:', error.response?.data || error.message);
        toast.error(error.response?.data?.message || 'Failed to add curriculum', {
          autoClose: 3000,
          position: "top-center",
        });
      } finally {
        setIsSubmitting(false);
      }
    } else {
      toast.error('Please fill in all required fields', {
        autoClose: 3000,
        position: "top-center",
      });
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
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Section (optional)</label>
          <input
            type="text"
            placeholder="Example: A"
            value={newCurriculum.section}
            onChange={(e) => setNewCurriculum({ ...newCurriculum, section: e.target.value })}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
          />
        </div>
        
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Grade <span className="text-red-500">*</span></label>
          <select
            value={newCurriculum.grade}
            onChange={(e) => setNewCurriculum({ ...newCurriculum, grade: e.target.value })}
            required
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
          >
            <option value="" disabled>Select grade</option>
            {classes.map((classItem) => (
              <option key={classItem.id} value={classItem.id}>
                {classItem.grade}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Subject <span className="text-red-500">*</span></label>
          <select
            value={newCurriculum.subject}
            onChange={(e) => setNewCurriculum({ ...newCurriculum, subject: e.target.value })}
            required
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
          >
            <option value="" disabled>Select subject</option>
            {subjects.map((subject) => (
              <option key={subject} value={subject}>
                {subject}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Lesson (optional)</label>
          <input
            type="text"
            placeholder="Example: Introduction to Algebra"
            value={newCurriculum.lesson}
            onChange={(e) => setNewCurriculum({ ...newCurriculum, lesson: e.target.value })}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Topic <span className="text-red-500">*</span></label>
          <input
            type="text"
            placeholder="Example: Algebraic Expressions"
            value={newCurriculum.topic}
            onChange={(e) => setNewCurriculum({ ...newCurriculum, topic: e.target.value })}
            required
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Teacher <span className="text-red-500">*</span></label>
          <select
            value={newCurriculum.teacherId}
            onChange={(e) => setNewCurriculum({ ...newCurriculum, teacherId: e.target.value })}
            required
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
          >
            <option value="">Select Teacher</option>
            {teachers.map((teacher) => (
              <option key={teacher.id} value={teacher.id}>
                {teacher.name}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Timetable <span className="text-red-500">*</span></label>
          <input
            type="text"
            placeholder="Example: Mon 10 AM - 12 PM"
            value={newCurriculum.timetable}
            onChange={(e) => setNewCurriculum({ ...newCurriculum, timetable: e.target.value })}
            required
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Class <span className="text-red-500">*</span></label>
          <select
            value={newCurriculum.class_id}
            onChange={(e) => setNewCurriculum({ ...newCurriculum, class_id: e.target.value })}
            required
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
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

      <div className="space-y-2 mt-6">
        <label className="block text-sm font-medium text-gray-700">Sub-Topics <span className="text-red-500">*</span></label>
        <div className="space-y-2">
          {newCurriculum.subTopics.map((subTopic, index) => (
            <div key={index} className="flex space-x-2">
              <input
                type="text"
                placeholder={`Sub-topic ${index + 1}`}
                value={subTopic}
                onChange={(e) => handleSubTopicChange(index, e.target.value)}
                required
                className="flex-grow p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              />
              {newCurriculum.subTopics.length > 1 && (
                <button
                  type="button"
                  onClick={() => handleRemoveSubTopic(index)}
                  className="p-3 bg-red-500 text-white rounded-lg hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50 transition-all"
                >
                  <FaTrash />
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={handleAddSubTopic}
            className="w-full p-3 text-center bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 transition-all"
          >
            Add Sub-Topic <FaPlus className="ml-2" />
          </button>
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className={`w-full p-4 text-center ${isSubmitting ? 'bg-blue-400' : 'bg-blue-600 hover:bg-blue-700'} text-white rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 shadow-md mt-6`}
      >
        {isSubmitting ? (
          <div className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white mr-2"></div>
            Processing...
          </div>
        ) : (
          'Add Curriculum'
        )}
      </button>
      
      <p className="text-sm text-gray-500 mt-2 text-center">
        Fields marked with <span className="text-red-500">*</span> are required
      </p>
    </form>
  );
};

export default CurriculumForm;
