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
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const navigate = useNavigate();

  const handleAddLessonPlan = async (e) => {
    e.preventDefault();
    const { title, content, class_id } = newLessonPlan;

    if (title.trim() !== '' && content.trim() !== '' && class_id !== '') {
      setIsSubmitting(true);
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
      } finally {
        setIsSubmitting(false);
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
      className="space-y-6 max-w-3xl mx-auto"
    >
      <div className="grid gap-6 md:grid-cols-2">
        <div className="col-span-2 md:col-span-1">
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">Lesson Title</label>
          <input
            id="title"
            type="text"
            placeholder="Enter a descriptive title"
            value={newLessonPlan.title}
            onChange={(e) => setNewLessonPlan({ ...newLessonPlan, title: e.target.value })}
            className="w-full p-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        
        <div className="col-span-2 md:col-span-1">
          <label htmlFor="class" className="block text-sm font-medium text-gray-700 mb-1">Class</label>
          <select
            id="class"
            value={newLessonPlan.class_id}
            onChange={(e) => setNewLessonPlan({ ...newLessonPlan, class_id: e.target.value })}
            className="w-full p-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="" disabled>Select class</option>
            {classes.map((classItem) => (
              <option key={classItem.id} value={classItem.id}>
                {classItem.grade}
              </option>
            ))}
          </select>
        </div>
      </div>
      
      <div>
        <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-1">Lesson Content</label>
        <textarea
          id="content"
          placeholder="Enter lesson plan details, objectives, activities, and resources..."
          value={newLessonPlan.content}
          onChange={(e) => setNewLessonPlan({ ...newLessonPlan, content: e.target.value })}
          rows={6}
          className="w-full p-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>
      
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <button 
          type="submit" 
          disabled={isSubmitting}
          className={`w-full sm:w-1/2 px-6 py-3 rounded-md font-medium text-white transition-colors ${
            isSubmitting 
              ? 'bg-blue-400 cursor-not-allowed' 
              : 'bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500'
          }`}
        >
          {isSubmitting ? 'Adding...' : 'Add Lesson Plan'}
        </button>
        
        <button
          type="button"
          onClick={handleAiButtonClick}
          className="w-full sm:w-1/2 px-6 py-3 bg-green-600 text-white rounded-md font-medium hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors flex items-center justify-center"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          Generate with AI
        </button>
      </div>
    </form>
  );
};

export default AddLessonPlanForm;