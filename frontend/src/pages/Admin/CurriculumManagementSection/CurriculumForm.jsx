import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FaPlus } from 'react-icons/fa';

const CurriculumForm = ({ fetchCurriculums, classes, teachers }) => {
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

  const subjects = ['Mathematics', 'English', 'Kiswahili', 'Kenyan Sign Language', 'Integrated Science', 'Social Studies', 'Christian Religious Education (CRE)', 'Islamic Religious Education (IRE)', 'Hindu Religious Education (HRE)', 'Physical and Health Education', 'Life Skills Education'];


  const handleAddCurriculum = async (e) => {
    e.preventDefault();
    const { section, grade, subject, lesson, topic, subTopics, teacherId, timetable, class_id } = newCurriculum;

    if (subject && topic && subTopics.length > 0 && teacherId && timetable && class_id) {
      try {
        const response = await axios.post(
          `${import.meta.env.VITE_REACT_APP_API_URL}/api/curriculum-entries`, {
          section,
          grade,
          subject,
          lesson,
          topic,
          subTopics,
          teacherId,
          timetable,
          class_id,
        }, {
          headers: {
            'Content-Type': 'application/json',
          },
        });
        fetchCurriculums();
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
          position: "top-center", // Top center position
          className: 'mr-20', // 20px padding on the right
        });
      } catch (error) {
        console.error('Error adding curriculum:', error.response?.data || error.message);
        toast.error('Failed to add curriculum', { 
          autoClose: 2000,
          position: "top-center", // Top center position
          className: 'mr-20', // 20px padding on the right
        });
      }
    } else {
      toast.error('Please fill in all required fields', { 
        autoClose: 2000,
        position: "top-center", // Top center position
        className: 'mr-20', // 20px padding on the right
      });
    }
  };

  const handleAddSubTopic = () => {
    setNewCurriculum((prev) => ({
      ...prev,
      subTopics: [...prev.subTopics, ''],
    }));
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
    <form onSubmit={handleAddCurriculum} className="space-y-4 max-w-2xl mx-auto">
      <div>
        <h5 className="text-lg font-semibold mb-2">Enter Section (optional)</h5>
        <input
          type="text"
          placeholder="Example: A"
          value={newCurriculum.section}
          onChange={(e) => setNewCurriculum({ ...newCurriculum, section: e.target.value })}
          className="w-full p-3 border border-gray-300 rounded-lg text-lg"
        />
      </div>
      
      <div>
        <h5 className="text-lg font-semibold mb-2">Select Grade</h5>
        <select
          value={newCurriculum.grade}
          onChange={(e) => setNewCurriculum({ ...newCurriculum, grade: e.target.value })}
          required
          className="w-full p-3 border border-gray-300 rounded-lg text-lg"
        >
          <option value="" disabled>Select grade</option>
          {classes.map((classItem) => (
            <option key={classItem.id} value={classItem.id}>
              {classItem.grade}
            </option>
          ))}
        </select>
      </div>

      <div>
        <h5 className="text-lg font-semibold mb-2">Select Subject</h5>
        <select
          value={newCurriculum.subject}
          onChange={(e) => setNewCurriculum({ ...newCurriculum, subject: e.target.value })}
          required
          className="w-full p-3 border border-gray-300 rounded-lg text-lg"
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
        <h5 className="text-lg font-semibold mb-2">Enter Lesson (optional)</h5>
        <input
          type="text"
          placeholder="Example: Introduction to Algebra"
          value={newCurriculum.lesson}
          onChange={(e) => setNewCurriculum({ ...newCurriculum, lesson: e.target.value })}
          className="w-full p-3 border border-gray-300 rounded-lg text-lg"
        />
      </div>

      <div>
        <h5 className="text-lg font-semibold mb-2">Enter Topic</h5>
        <input
          type="text"
          placeholder="Example: Algebraic Expressions"
          value={newCurriculum.topic}
          onChange={(e) => setNewCurriculum({ ...newCurriculum, topic: e.target.value })}
          required
          className="w-full p-3 border border-gray-300 rounded-lg text-lg"
        />
      </div>

      <div>
        <h5 className="text-lg font-semibold mb-2">Enter Sub-Topics</h5>
        {newCurriculum.subTopics.map((subTopic, index) => (
          <input
            key={index}
            type="text"
            placeholder={`Example: Sub-topic ${index + 1}`}
            value={subTopic}
            onChange={(e) => handleSubTopicChange(index, e.target.value)}
            required
            className="w-full p-3 border border-gray-300 rounded-lg text-lg mb-2"
          />
        ))}
        <button
          type="button"
          onClick={handleAddSubTopic}
          className="w-full p-3 text-center bg-blue-500 text-white rounded-lg hover:bg-blue-700 flex items-center justify-center"
        >
          Add Sub-Topic <FaPlus className="ml-2" />
        </button>
      </div>

      <div>
        <h5 className="text-lg font-semibold mb-2">Select Teacher</h5>
        <select
          value={newCurriculum.teacherId}
          onChange={(e) => setNewCurriculum({ ...newCurriculum, teacherId: e.target.value })}
          required
          className="w-full p-3 border border-gray-300 rounded-lg text-lg"
        >
          <option value="">Select Teacher</option>
          {teachers.map((teacher) => (
            <option key={teacher.id} value={teacher.id}>
              {teacher.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <h5 className="text-lg font-semibold mb-2">Enter Timetable</h5>
        <input
          type="text"
          placeholder="Example: Mon 10 AM - 12 PM"
          value={newCurriculum.timetable}
          onChange={(e) => setNewCurriculum({ ...newCurriculum, timetable: e.target.value })}
          required
          className="w-full p-3 border border-gray-300 rounded-lg text-lg"
        />
      </div>

      <div>
        <h5 className="text-lg font-semibold mb-2">Select Class</h5>
        <select
          value={newCurriculum.class_id}
          onChange={(e) => setNewCurriculum({ ...newCurriculum, class_id: e.target.value })}
          required
          className="w-full p-3 border border-gray-300 rounded-lg text-lg"
        >
          <option value="">Select Class</option>
          {classes.map((classItem) => (
            <option key={classItem.id} value={classItem.id}>
              {classItem.grade}
            </option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        className="w-full p-4 text-center bg-blue-500 text-white rounded-lg hover:bg-blue-700"
      >
        Add Curriculum
      </button>
    </form>
  );
};

export default CurriculumForm;
