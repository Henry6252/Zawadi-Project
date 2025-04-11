import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Classes = ({ isSidebarExpanded }) => {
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
        toast.error('Could not retrieve classes data');
      }
    } catch (error) {
      console.error('Error fetching classes:', error.message);
      toast.error('Failed to connect to the server');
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
    <div className={`w-full transition-all duration-300 ${
      isSidebarExpanded 
        ? 'pl-4 sm:pl-8 md:pl-[270px]' 
        : 'pl-4 sm:pl-8'
    }`}>
      <div className="py-6 px-4 sm:px-6 lg:px-16 bg-gray-50 min-h-screen">
        <div className="max-w-5xl mx-auto">
          <header className="mb-8 lg:px-8">
            <h1 className="text-3xl font-bold text-gray-800">Classes Management</h1>
            <p className="text-gray-600 mt-2">Create and manage school classes by category</p>
          </header>

          {/* Class Creation Form */}
          <div className="bg-white rounded-xl shadow-md p-6 mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Add New Class</h2>
            <form className="space-y-4 md:space-y-0 md:flex md:items-end md:gap-4" onSubmit={handleAddClass}>
              <div className="flex-1">
                <label htmlFor="className" className="block text-sm font-medium text-gray-700 mb-1">Class Name</label>
                <input
                  id="className"
                  type="text"
                  placeholder="e.g., Grade 1 West, Class 4..."
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  value={newClassName}
                  onChange={(e) => setNewClassName(e.target.value)}
                />
              </div>
              <div className="md:w-64">
                <label htmlFor="classCategory" className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select
                  id="classCategory"
                  className="w-full p-3 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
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
                className="w-full md:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-all focus:ring-4 focus:ring-blue-300"
              >
                Add Class
              </button>
            </form>
          </div>

          {/* Category Tabs */}
          <div className="mb-6 lg:px-8">
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    selectedCategory === category.name
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                  }`}
                  onClick={() => setSelectedCategory(category.name)}
                >
                  {category.name}
                  <span className="ml-2 text-xs opacity-80">{category.description}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Classes List */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden lg:px-6">
            <div className="border-b border-gray-200 px-6 py-4 flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-800">{selectedCategory} Classes</h2>
              <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                {filteredClasses.length} {filteredClasses.length === 1 ? 'class' : 'classes'}
              </span>
            </div>

            {isLoading ? (
              <div className="p-8 text-center">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-gray-300 border-t-blue-600"></div>
                <p className="mt-2 text-gray-600">Loading classes...</p>
              </div>
            ) : filteredClasses.length === 0 ? (
              <div className="p-8 text-center">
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
                    <div className="flex justify-between items-center p-6">
                      <div>
                        <h3 className="font-medium text-gray-800">{classItem.grade}</h3>
                        <p className="text-sm text-gray-500">{classItem.category}</p>
                      </div>
                      <div className="flex items-center gap-4">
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
        <ToastContainer position="bottom-right" />
      </div>
    </div>
  );
};

export default Classes;