import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Classes = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [newClassName, setNewClassName] = useState('');
  const [newClassCategory, setNewClassCategory] = useState('Early Years');
  const [classes, setClasses] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('Early Years');
  const [isLoading, setIsLoading] = useState(true);

  const categories = [
    { id: 'early', name: 'Early Years', description: 'PP1 - Grade 3' },
    { id: 'middle', name: 'Middle School', description: 'Grade 4 - Grade 6' },
    { id: 'junior', name: 'Junior Secondary', description: 'Grade 7 - Grade 9' }
  ];

  useEffect(() => {
    fetchClasses();
  }, []);

  const fetchClasses = async () => {
    setIsLoading(true);
    try {
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/classes`);
      if (response.data && Array.isArray(response.data)) {
        setClasses(response.data);
      } else {
        console.error('Error fetching classes: Invalid data format', response.data);
        // Removed toast notification for fetch errors
      }
    } catch (error) {
      console.error('Error fetching classes:', error.message);
      // Removed toast notification for fetch errors
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddClass = async (e) => {
    e.preventDefault();
    if (newClassName.trim() === '') {
      toast.warning('Please enter a class name');
      return;
    }
    
    try {
      const response = await axios.post(`${import.meta.env.VITE_REACT_APP_API_URL}/api/classes`, {
        grade: newClassName,
        category: newClassCategory,
      });
      setClasses((prevClasses) =>
        Array.isArray(prevClasses) ? [...prevClasses, response.data] : [response.data]
      );
      setNewClassName('');
      toast.success('Class added successfully');
    } catch (error) {
      console.error('Error adding class:', error);
      toast.error('Failed to add class');
    }
  };

  const handleDeleteClass = async (id, className) => {
    if (window.confirm(`Are you sure you want to delete ${className}?`)) {
      try {
        await axios.delete(`${import.meta.env.VITE_REACT_APP_API_URL}/api/classes/${id}`);
        setClasses((prevClasses) => prevClasses.filter((classItem) => classItem.id !== id));
        toast.success(`${className} deleted successfully`);
      } catch (error) {
        console.error('Error deleting class:', error);
        toast.error('Failed to delete class');
      }
    }
  };

  const filteredClasses = classes.filter((classItem) => classItem.category === selectedCategory);

  return (
    <div className={`flex min-h-screen ${sidebarOpen ? 'lg:pl-36' : ''} transition-all duration-300`}>
      <div className="flex-1 p-3 sm:p-6 max-w-7xl mx-auto">
        {/* Updated ToastContainer with responsive configurations */}
        <ToastContainer 
          position="top-center"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={true}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          className="toast-container"
          toastClassName="toast-item"
          bodyClassName="toast-body"
          style={{
            fontSize: 'clamp(0.875rem, 2vw, 1rem)', // Responsive font size
            width: 'clamp(280px, 90%, 400px)'       // Responsive width
          }}
        />
        
        {/* Header */}
        <div className="mb-4 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Classes Management</h1>
          <p className="text-gray-600 mt-1">Create and manage school classes by category</p>
        </div>

        {/* Class Creation Form */}
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-4 sm:mb-8">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-3 sm:mb-4">Add New Class</h2>
          <form className="space-y-4 md:space-y-0 md:flex md:items-end md:gap-4" onSubmit={handleAddClass}>
            <div className="flex-1">
              <label htmlFor="className" className="block text-sm font-medium text-gray-700 mb-1">Class Name</label>
              <input
                id="className"
                type="text"
                placeholder="e.g., Grade 1 West, Class 4..."
                className="w-full p-2 sm:p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                value={newClassName}
                onChange={(e) => setNewClassName(e.target.value)}
              />
            </div>
            <div className="md:w-64">
              <label htmlFor="classCategory" className="block text-sm font-medium text-gray-700 mb-1">Category</label>
              <select
                id="classCategory"
                className="w-full p-2 sm:p-3 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                value={newClassCategory}
                onChange={(e) => setNewClassCategory(e.target.value)}
              >
                {categories.map(cat => (
                  <option key={cat.id} value={cat.name}>{cat.name}</option>
                ))}
              </select>
            </div>
            <button
              type="submit"
              className="w-full md:w-auto px-4 sm:px-6 py-2 sm:py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-all focus:ring-4 focus:ring-blue-300"
            >
              Add Class
            </button>
          </form>
        </div>

        {/* Category Tabs */}
        <div className="mb-4 sm:mb-6 overflow-x-auto">
          <div className="flex flex-nowrap sm:flex-wrap gap-2 min-w-max sm:min-w-0">
            {categories.map((category) => (
              <button
                key={category.id}
                className={`px-3 sm:px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap text-sm sm:text-base ${
                  selectedCategory === category.name
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                }`}
                onClick={() => setSelectedCategory(category.name)}
              >
                {category.name}
                <span className="ml-1 sm:ml-2 text-xs opacity-80">{category.description}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Classes List */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="border-b border-gray-200 px-4 sm:px-6 py-3 sm:py-4 flex justify-between items-center">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-800">{selectedCategory} Classes</h2>
            <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
              {filteredClasses.length} {filteredClasses.length === 1 ? 'class' : 'classes'}
            </span>
          </div>

          {isLoading ? (
            <div className="p-6 sm:p-8 text-center">
              <div className="inline-block animate-spin rounded-full h-6 w-6 sm:h-8 sm:w-8 border-4 border-gray-300 border-t-blue-600"></div>
              <p className="mt-2 text-gray-600">Loading classes...</p>
            </div>
          ) : filteredClasses.length === 0 ? (
            <div className="p-6 sm:p-8 text-center">
              <p className="text-gray-500">No classes found in this category.</p>
              <p className="text-sm text-gray-400 mt-1">Add a new class using the form above.</p>
            </div>
          ) : (
            <ul className="divide-y divide-gray-200">
              {filteredClasses.map((classItem) => (
                <li
                  key={classItem.id}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center p-4 sm:p-6">
                    <div className="mb-2 sm:mb-0">
                      <h3 className="font-medium text-gray-800">{classItem.grade}</h3>
                      <p className="text-sm text-gray-500">{classItem.category}</p>
                    </div>
                    <div className="flex items-center gap-3 sm:gap-4">
                      <button
                        className="px-3 py-1 text-sm text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded transition-all"
                        onClick={() => console.log(`Edit class with ID: ${classItem.id}`)}
                      >
                        Edit
                      </button>
                      <button
                        className="px-3 py-1 text-sm text-red-600 hover:text-red-800 hover:bg-red-50 rounded transition-all"
                        onClick={() => handleDeleteClass(classItem.id, classItem.grade)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default Classes;
