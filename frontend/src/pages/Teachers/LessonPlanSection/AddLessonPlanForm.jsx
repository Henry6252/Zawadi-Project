import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const AddLessonPlanForm = ({ classes, setLessonPlans, lessonPlans }) => {
  const [newLessonPlan, setNewLessonPlan] = useState({
    title: '',
    content: '',
    class_id: ''
  });
  
  const navigate = useNavigate();

  const handleAddLessonPlan = async (e) => {
    e.preventDefault();
    const { title, content, class_id } = newLessonPlan;

    if (title.trim() !== '' && content.trim() !== '' && class_id !== '') {
      try {
        const response = await axios.post(`${import.meta.env.VITE_REACT_APP_API_URL}/api/lessonplans`, 
          newLessonPlan, {
          headers: {
            'Content-Type': 'application/json',
          },
        });
        setLessonPlans([...lessonPlans, response.data]);
        setNewLessonPlan({
          title: '',
          content: '',
          class_id: ''
        });
        toast.success('Lesson plan added successfully', { autoClose: 2000 });
      } catch (error) {
        console.error('Error adding lesson plan:', error.response?.data || error.message);
        toast.error('Failed to add lesson plan');
      }
    } else {
      toast.error('Please fill in all fields');
    }
  };

  const handleAiButtonClick = () => {
    navigate('/chatgpt-ai');
  };

  return (
<form 
  onSubmit={handleAddLessonPlan} 
  className="bg-white p-6 rounded-lg shadow-md space-y-4 max-w-lg mx-auto lg:pl-24"
>

      <input
        type="text"
        placeholder="Enter lesson plan title"
        value={newLessonPlan.title}
        onChange={(e) => setNewLessonPlan({ ...newLessonPlan, title: e.target.value })}
        className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <textarea
        placeholder="Enter lesson plan content"
        value={newLessonPlan.content}
        onChange={(e) => setNewLessonPlan({ ...newLessonPlan, content: e.target.value })}
        className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 h-36 resize-none"
      />
      <select
        value={newLessonPlan.class_id}
        onChange={(e) => setNewLessonPlan({ ...newLessonPlan, class_id: e.target.value })}
        className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="" disabled>Select class</option>
        {classes.map((classItem) => (
          <option key={classItem.id} value={classItem.id}>
            {classItem.grade}
          </option>
        ))}
      </select>
      <div className="flex justify-between items-center space-x-4">
        <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700">
          Add Lesson Plan
        </button>
        <button
          type="button"
          onClick={handleAiButtonClick}
          className="w-full bg-green-600 text-white py-3 rounded-md hover:bg-green-700"
        >
          Use AI For Lesson Plan
        </button>
      </div>
    </form>
  );
};

export default AddLessonPlanForm;
