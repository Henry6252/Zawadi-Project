import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Sparkles, AlertCircle } from 'lucide-react';

const AddLessonPlanForm = ({ classes, setLessonPlans, lessonPlans }) => {
  const [newLessonPlan, setNewLessonPlan] = useState({
    title: '',
    content: '',
    class_id: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  
  const navigate = useNavigate();

  const validateForm = () => {
    const validationErrors = {};
    const { title, content, class_id } = newLessonPlan;
    
    if (!title.trim()) validationErrors.title = 'Title is required';
    if (!content.trim()) validationErrors.content = 'Content is required';
    if (!class_id) validationErrors.class_id = 'Please select a class';
    
    setErrors(validationErrors);
    return Object.keys(validationErrors).length === 0;
  };

  const handleAddLessonPlan = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast.error('Please fill in all required fields', {
        position: "top-center",
        className: "responsive-toast"
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_REACT_APP_API_URL}/api/lessonplans`, 
        newLessonPlan, 
        {
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          },
        }
      );
      
      setLessonPlans([...lessonPlans, response.data]);
      setNewLessonPlan({
        title: '',
        content: '',
        class_id: ''
      });
      setErrors({});
      
      toast.success('Lesson plan created successfully', {
        position: "top-center",
        autoClose: 2000,
        className: "responsive-toast"
      });
    } catch (error) {
      console.error('Error adding lesson plan:', error.response?.data || error.message);
      toast.error('Failed to create lesson plan', {
        position: "top-center",
        className: "responsive-toast"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAiButtonClick = () => {
    navigate('/teacher/resource-center');
  };

  return (
    <form onSubmit={handleAddLessonPlan} className="space-y-4 sm:space-y-5">
      <div className="grid gap-4 sm:gap-6 sm:grid-cols-2">
        {/* Lesson Title */}
        <div className="space-y-2">
          <label htmlFor="title" className="block text-sm font-medium text-gray-700">
            Lesson Title <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <BookOpen className="h-5 w-5 text-gray-400" />
            </div>
            <input
              id="title"
              type="text"
              placeholder="Enter a descriptive title"
              value={newLessonPlan.title}
              onChange={(e) => {
                setNewLessonPlan({ ...newLessonPlan, title: e.target.value });
                if (errors.title) setErrors({ ...errors, title: '' });
              }}
              className={`block w-full pl-10 pr-3 py-2 sm:text-sm border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                errors.title ? 'border-red-300 text-red-900 placeholder-red-300' : 'border-gray-300'
              }`}
            />
          </div>
          {errors.title && (
            <p className="mt-1 text-sm text-red-600 flex items-center">
              <AlertCircle className="h-4 w-4 mr-1" />
              {errors.title}
            </p>
          )}
        </div>
        
        {/* Class Selection */}
        <div className="space-y-2">
          <label htmlFor="class" className="block text-sm font-medium text-gray-700">
            Class <span className="text-red-500">*</span>
          </label>
          <select
            id="class"
            value={newLessonPlan.class_id}
            onChange={(e) => {
              setNewLessonPlan({ ...newLessonPlan, class_id: e.target.value });
              if (errors.class_id) setErrors({ ...errors, class_id: '' });
            }}
            className={`block w-full py-2 pl-3 pr-10 sm:text-sm border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
              errors.class_id ? 'border-red-300 text-red-900' : 'border-gray-300'
            } bg-white`}
          >
            <option value="" disabled>Select a class</option>
            {classes.map((classItem) => (
              <option key={classItem.id} value={classItem.id}>
                {classItem.grade}
              </option>
            ))}
          </select>
          {errors.class_id && (
            <p className="mt-1 text-sm text-red-600 flex items-center">
              <AlertCircle className="h-4 w-4 mr-1" />
              {errors.class_id}
            </p>
          )}
        </div>
      </div>
      
      {/* Lesson Content */}
      <div className="space-y-2">
        <label htmlFor="content" className="block text-sm font-medium text-gray-700">
          Lesson Content <span className="text-red-500">*</span>
        </label>
        <textarea
          id="content"
          placeholder="Include lesson objectives, activities, resources, assessment strategies..."
          value={newLessonPlan.content}
          onChange={(e) => {
            setNewLessonPlan({ ...newLessonPlan, content: e.target.value });
            if (errors.content) setErrors({ ...errors, content: '' });
          }}
          rows={6}
          className={`block w-full py-2 px-3 sm:text-sm border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
            errors.content ? 'border-red-300 text-red-900 placeholder-red-300' : 'border-gray-300'
          }`}
        />
        {errors.content && (
          <p className="mt-1 text-sm text-red-600 flex items-center">
            <AlertCircle className="h-4 w-4 mr-1" />
            {errors.content}
          </p>
        )}
      </div>
      
      {/* Form Actions */}
      <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-3 sm:space-y-0 pt-4">
        <button 
          type="submit" 
          disabled={isSubmitting}
          className={`flex-1 inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-lg shadow-sm text-white focus:outline-none focus:ring-2 focus:ring-offset-2 ${
            isSubmitting 
              ? 'bg-blue-400 cursor-not-allowed' 
              : 'bg-blue-600 hover:bg-blue-700 focus:ring-blue-500'
          }`}
        >
          {isSubmitting ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Creating...
            </>
          ) : (
            'Create Lesson Plan'
          )}
        </button>
        
        <button
          type="button"
          onClick={handleAiButtonClick}
          className="flex-1 inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-lg shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
        >
          <Sparkles className="h-5 w-5 mr-2" />
          Generate with AI
        </button>
      </div>

      {/* Tips Section */}
      <div className="mt-6 p-4 bg-blue-50 rounded-md border border-blue-100">
        <h4 className="text-sm font-medium text-blue-800 mb-2">Pro Tips:</h4>
        <ul className="text-xs text-blue-700 space-y-1">
          <li>• Include clear learning objectives aligned with curriculum standards</li>
          <li>• Outline a mix of activities for different learning styles</li>
          <li>• Specify required materials and resources</li>
          <li>• Add assessment strategies to measure student progress</li>
        </ul>
      </div>
    </form>
  );
};

export default AddLessonPlanForm;