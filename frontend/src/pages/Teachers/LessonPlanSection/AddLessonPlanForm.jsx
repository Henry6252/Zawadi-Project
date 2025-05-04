import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Sparkles, AlertCircle, Save, Plus } from 'lucide-react';

const AddLessonPlanForm = ({ 
  classes, 
  setLessonPlans, 
  lessonPlans, 
  selectedLessonPlan,
  setSelectedLessonPlan,
  setMyLessonPlans,
  myLessonPlans
}) => {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    class_id: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  
  const navigate = useNavigate();
  const apiUrl = import.meta.env.VITE_REACT_APP_API_URL;
  const token = localStorage.getItem('token');

  // Effect to populate form when selectedLessonPlan changes
  useEffect(() => {
    if (selectedLessonPlan) {
      setFormData({
        title: selectedLessonPlan.title || '',
        content: selectedLessonPlan.content || '',
        class_id: selectedLessonPlan.class_id || ''
      });
    } else {
      // Reset form when not editing
      setFormData({
        title: '',
        content: '',
        class_id: ''
      });
    }
    // Clear any previous errors
    setErrors({});
  }, [selectedLessonPlan]);

  const validateForm = () => {
    const validationErrors = {};
    const { title, content, class_id } = formData;
    
    if (!title.trim()) validationErrors.title = 'Title is required';
    if (!content.trim()) validationErrors.content = 'Content is required';
    if (!class_id) validationErrors.class_id = 'Please select a class';
    
    setErrors(validationErrors);
    return Object.keys(validationErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    
    // Clear error for this field if it exists
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  const handleSubmit = async (e) => {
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
      if (selectedLessonPlan) {
        // Update existing lesson plan
        const response = await axios.put(
          `${apiUrl}/api/lesson-plans/${selectedLessonPlan.id}`, 
          formData, 
          {
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`
            },
          }
        );
        
        // Update lesson plans state with the updated lesson plan
        const updatedLessonPlans = lessonPlans.map(plan => 
          plan.id === selectedLessonPlan.id ? { ...plan, ...formData } : plan
        );
        setLessonPlans(updatedLessonPlans);
        
        // Update myLessonPlans too if it exists
        if (myLessonPlans?.length > 0) {
          const updatedMyPlans = myLessonPlans.map(plan => 
            plan.id === selectedLessonPlan.id ? { ...plan, ...formData } : plan
          );
          setMyLessonPlans(updatedMyPlans);
        }
        
        // Clear selected lesson plan
        setSelectedLessonPlan(null);
        
        toast.success('Lesson plan updated successfully', {
          position: "top-center",
          autoClose: 2000,
          className: "responsive-toast"
        });
      } else {
        // Create new lesson plan
        const response = await axios.post(
          `${apiUrl}/api/lesson-plans`, 
          formData, 
          {
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`
            },
          }
        );
        
        // Add new lesson plan to state
        setLessonPlans([...lessonPlans, response.data]);
        
        // Add to myLessonPlans too if it exists
        if (myLessonPlans?.length >= 0) {
          setMyLessonPlans([...myLessonPlans, response.data]);
        }
        
        toast.success('Lesson plan created successfully', {
          position: "top-center",
          autoClose: 2000,
          className: "responsive-toast"
        });
      }
      
      // Reset form
      setFormData({
        title: '',
        content: '',
        class_id: ''
      });
      setErrors({});
      
    } catch (error) {
      console.error('Error with lesson plan:', error.response?.data || error.message);
      toast.error(selectedLessonPlan ? 'Failed to update lesson plan' : 'Failed to create lesson plan', {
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
    <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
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
              name="title"
              type="text"
              placeholder="Enter a descriptive title"
              value={formData.title}
              onChange={handleInputChange}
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
          <label htmlFor="class_id" className="block text-sm font-medium text-gray-700">
            Class <span className="text-red-500">*</span>
          </label>
          <select
            id="class_id"
            name="class_id"
            value={formData.class_id}
            onChange={handleInputChange}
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
          name="content"
          placeholder="Include lesson objectives, activities, resources, assessment strategies..."
          value={formData.content}
          onChange={handleInputChange}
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
              {selectedLessonPlan ? 'Updating...' : 'Creating...'}
            </>
          ) : (
            <>
              {selectedLessonPlan ? (
                <>
                  <Save className="h-5 w-5 mr-2" />
                  Update Lesson Plan
                </>
              ) : (
                <>
                  <Plus className="h-5 w-5 mr-2" />
                  Create Lesson Plan
                </>
              )}
            </>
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