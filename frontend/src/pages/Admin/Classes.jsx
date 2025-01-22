import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Classes = ({ isSidebarExpanded }) => {
  const [newClassName, setNewClassName] = useState('');
  const [newClassCategory, setNewClassCategory] = useState('Early Years');
  const [classes, setClasses] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('Early Years');

  useEffect(() => {
    fetchClasses();
  }, []);

  const fetchClasses = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/classes`);
      if (response.data && Array.isArray(response.data)) {
        setClasses(response.data);
      } else {
        console.error('Error fetching classes: Invalid data format', response.data);
      }
    } catch (error) {
      console.error('Error fetching classes:', error.message);
    }
  };

  const handleAddClass = async (e) => {
    e.preventDefault();
    if (newClassName.trim() !== '') {
      try {
        const response = await axios.post(`${import.meta.env.VITE_REACT_APP_API_URL}/api/classes`, {
          grade: newClassName,
          category: newClassCategory,
        });
        setClasses((prevClasses) =>
          Array.isArray(prevClasses) ? [...prevClasses, response.data] : []
        );
        setNewClassName('');
        setNewClassCategory('Early Years');
        toast.success('Class added successfully');
      } catch (error) {
        console.error('Error adding class:', error);
        toast.error('Failed to add class');
      }
    }
  };

  const handleDeleteClass = async (id) => {
    try {
      await axios.delete(`${import.meta.env.VITE_REACT_APP_API_URL}/api/classes/${id}`);
      setClasses((prevClasses) => prevClasses.filter((classItem) => classItem.id !== id));
      toast.success('Class deleted successfully');
    } catch (error) {
      console.error('Error deleting class:', error);
      toast.error('Failed to delete class');
    }
  };

  const filterClassesByCategory = (category) => {
    setSelectedCategory(category);
  };

  return (
    <div className={`flex ${isSidebarExpanded ? 'ml-[250px]' : 'ml-0'} p-5 lg:pl-36 bg-gray-100 min-h-screen`}>
      <div className="w-full pl-50">
        <h2 className="text-2xl font-bold mb-5">Classes</h2>
        <form className="flex flex-col md:flex-row gap-3 mb-5" onSubmit={handleAddClass}>
          <input
            type="text"
            placeholder="Enter class name e.g Grade 1 or Grade 1 west or Class 4 etc ..."
            className="p-3 text-lg border border-gray-300 rounded-md flex-1"
            value={newClassName}
            onChange={(e) => setNewClassName(e.target.value)}
          />
          <select
            className="p-3 text-lg border border-gray-300 rounded-md"
            value={newClassCategory}
            onChange={(e) => setNewClassCategory(e.target.value)}
          >
            <option value="Early Years">Early Years (PP1 - Grade 3)</option>
            <option value="Middle School">Middle School (Grade 4 - Grade 6)</option>
            <option value="Junior Secondary">Junior Secondary (Grade 7 - Grade 9)</option>
          </select>
          <button
            type="submit"
            className="p-3 text-lg text-white bg-blue-500 rounded-md hover:bg-blue-600"
          >
            Add Class
          </button>
        </form>
        <div className="mb-5">
          <h3 className="text-lg font-bold mb-2">Categories:</h3>
          <div className="flex gap-3">
            {['Early Years', 'Middle School', 'Junior Secondary'].map((category) => (
              <div
                key={category}
                className={`p-2 rounded-md cursor-pointer ${
                  selectedCategory === category
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-200 text-gray-700'
                }`}
                onClick={() => filterClassesByCategory(category)}
              >
                {category}
              </div>
            ))}
          </div>
        </div>
        <section className="bg-white p-5 rounded-md shadow-md">
          <h3 className="text-xl font-bold mb-5">{selectedCategory} Classes</h3>
          <ul className="space-y-3">
            {classes
              .filter((classItem) => classItem.category === selectedCategory)
              .map((classItem) => (
                <li
                  key={classItem.id}
                  className="flex justify-between items-center p-4 bg-gray-50 rounded-md shadow-sm"
                >
                  {classItem.grade}
                  <div className="flex items-center gap-3">
                    <button
                      className="text-blue-500"
                      onClick={() =>
                        console.log(`Edit class with ID: ${classItem.id}`) // Replace with your edit logic
                      }
                    >
                      Edit
                    </button>
                    <button
                      className="text-red-500"
                      onClick={() => handleDeleteClass(classItem.id)}
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
          </ul>
        </section>
      </div>
      <ToastContainer />
    </div>
  );
};

export default Classes;
