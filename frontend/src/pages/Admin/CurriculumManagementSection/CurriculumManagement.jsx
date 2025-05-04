import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import CurriculumForm from './CurriculumForm';
import CurriculumListDisplay from './CurriculumList';

// Define API base URL - ensure this is in your .env file or use a fallback
const API_BASE_URL = import.meta.env.VITE_REACT_APP_API_URL || 'http://localhost:5000';

const CurriculumManagement = () => {
  const [curriculums, setCurriculums] = useState([]);
  const [classes, setClasses] = useState([]);
  const [showAllCurriculums, setShowAllCurriculums] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingCurriculum, setEditingCurriculum] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      setError(null);
      try {
        await Promise.all([
          fetchCurriculums(),
          fetchClasses()
        ]);
      } catch (error) {
        console.error('Error fetching data:', error);
        setError('Failed to load data. Please try again later.');
        toast.error('Failed to load data. Please try again later.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const fetchCurriculums = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/curriculum-entries`, {
        headers: {
          'Accept': 'application/json',
          'Cache-Control': 'no-cache'
        }
      });
      
      if (response.data) {
        // Process the curriculum data to ensure proper format
        const processedData = response.data.map(curriculum => {
          // Convert subTopics from string to array if needed
          if (curriculum.subTopics && typeof curriculum.subTopics === 'string') {
            try {
              curriculum.subTopics = JSON.parse(curriculum.subTopics);
            } catch (e) {
              curriculum.subTopics = curriculum.subTopics.split(',').map(item => item.trim());
            }
          }
          
          // Ensure subTopics is an array
          if (!Array.isArray(curriculum.subTopics)) {
            curriculum.subTopics = curriculum.subTopics ? [curriculum.subTopics] : [];
          }
          
          return curriculum;
        });
        
        setCurriculums(processedData);
        return processedData;
      } else {
        throw new Error('No data returned from curriculum API');
      }
    } catch (error) {
      console.error('Error fetching curriculums:', error);
      toast.error(`Failed to fetch curriculums: ${error.message}`);
      throw error;
    }
  };

  const fetchClasses = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/classes`, {
        headers: {
          'Accept': 'application/json',
          'Cache-Control': 'no-cache'
        }
      });
      
      if (response.data && Array.isArray(response.data)) {
        setClasses(response.data);
        return response.data;
      } else {
        console.error('Error fetching classes: Invalid data format', response.data);
        setClasses([]);
        return [];
      }
    } catch (error) {
      console.error('Error fetching classes:', error.message);
      setClasses([]);
      return [];
    }
  };

  const handleDeleteCurriculum = async (curriculumId) => {
    try {
      await axios.delete(`${API_BASE_URL}/api/curriculum-entries/${curriculumId}`, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        }
      });
      await fetchCurriculums();
      toast.success('Curriculum deleted successfully', { 
        position: 'top-center', 
        autoClose: 2000,
        hideProgressBar: false
      });
    } catch (error) {
      console.error('Error deleting curriculum:', error);
      toast.error(`Failed to delete curriculum: ${error.message}`, { 
        position: 'top-center',
        autoClose: 3000
      });
    }
  };

  const handleUpdateCurriculum = async (curriculumId, curriculumData) => {
    // If we receive just the ID, fetch the full data first
    try {
      let curriculumToEdit = curriculumData;
      
      // If we don't have all the data we need, fetch it
      if (!curriculumToEdit || !curriculumToEdit.subject) {
        const response = await axios.get(`${API_BASE_URL}/api/curriculum-entries/${curriculumId}`, {
          headers: {
            'Accept': 'application/json'
          }
        });
        
        if (response.data) {
          curriculumToEdit = response.data;
        }
      }
      
      // Process subTopics to ensure it's an array
      if (curriculumToEdit.subTopics && typeof curriculumToEdit.subTopics === 'string') {
        try {
          curriculumToEdit.subTopics = JSON.parse(curriculumToEdit.subTopics);
        } catch (e) {
          curriculumToEdit.subTopics = curriculumToEdit.subTopics.split(',').map(item => item.trim());
        }
      }
      
      if (!Array.isArray(curriculumToEdit.subTopics)) {
        curriculumToEdit.subTopics = curriculumToEdit.subTopics ? [curriculumToEdit.subTopics] : [];
      }
      
      setEditingCurriculum(curriculumToEdit);
      
      // Scroll to form
      const formElement = document.getElementById('curriculum-form');
      if (formElement) {
        formElement.scrollIntoView({ behavior: 'smooth' });
      }
    } catch (error) {
      console.error('Error preparing curriculum for edit:', error);
      toast.error('Failed to prepare curriculum for editing', {
        position: 'top-center',
        autoClose: 3000
      });
    }
  };

  const handleCancelEdit = () => {
    setEditingCurriculum(null);
  };

  const handleSaveUpdate = async (updatedData) => {
    try {
      await axios.put(`${API_BASE_URL}/api/curriculum-entries/${updatedData.id}`, updatedData, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        }
      });
      await fetchCurriculums();
      toast.success('Curriculum updated successfully', { 
        position: 'top-center', 
        autoClose: 2000,
        hideProgressBar: false
      });
      setEditingCurriculum(null);
    } catch (error) {
      console.error('Error updating curriculum:', error);
      toast.error(`Failed to update curriculum: ${error.message}`, { 
        position: 'top-center',
        autoClose: 3000
      });
    }
  };

  // Toggle sidebar function
  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen flex-col">
        <div className="text-red-500 text-xl font-semibold mb-4">{error}</div>
        <button 
          onClick={() => window.location.reload()}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className={`flex min-h-screen bg-gray-50 transition-all duration-300 ${
      sidebarOpen ? 'lg:pl-36 md:pl-24 sm:pl-4 pl-2' : 'pl-2'
    }`}>
      <div className="flex-1 p-3 sm:p-4 md:p-6 max-w-7xl mx-auto w-full">
        <ToastContainer position="top-center" />
        
        {/* Header with toggle button for sidebar */}
        <div className="mb-6 md:mb-8 flex justify-between items-start">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Curriculum Management</h1>
            <p className="text-sm md:text-base text-gray-600 mt-1">Add, edit, and manage curriculum information</p>
          </div>
          
          {/* Only visible on mobile and small screens */}
          <button 
            onClick={toggleSidebar}
            className="lg:hidden bg-white p-2 rounded-lg shadow-sm hover:bg-gray-100"
          >
            {sidebarOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="h-6 w-6">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="h-6 w-6">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-3">
          <button
            onClick={() => setShowAllCurriculums(!showAllCurriculums)}
            className="w-full md:w-auto bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 shadow-md"
          >
            {showAllCurriculums ? 'Hide Curriculums' : 'Show All Curriculums'}
          </button>
        </div>

        <div className="space-y-6 md:space-y-8">
          <div id="curriculum-form" className="bg-white rounded-xl shadow-md p-4 md:p-6 mb-6 md:mb-8">
            <h2 className="text-lg md:text-xl font-semibold text-gray-800 mb-4">
              {editingCurriculum ? 'Update Curriculum' : 'Add New Curriculum'}
            </h2>
            <CurriculumForm
              fetchCurriculums={fetchCurriculums}
              classes={classes}
              apiBaseUrl={API_BASE_URL}
              editingCurriculum={editingCurriculum}
              handleCancelEdit={handleCancelEdit}
              handleSaveUpdate={handleSaveUpdate}
            />
          </div>
          
          {showAllCurriculums && (
            <div className="bg-white rounded-xl shadow-md p-4 md:p-6">
              <h2 className="text-lg md:text-xl font-semibold text-gray-800 mb-4">Curriculum List</h2>
              {curriculums.length > 0 ? (
                <CurriculumListDisplay
                  curriculums={curriculums}
                  handleDeleteCurriculum={handleDeleteCurriculum}
                  handleUpdateCurriculum={handleUpdateCurriculum}
                />
              ) : (
                <div className="text-center py-6">
                  <p className="text-gray-500">No curriculums available. Add your first curriculum above.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CurriculumManagement;