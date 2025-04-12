import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import CurriculumForm from './CurriculumForm';
import CurriculumListDisplay from './CurriculumList';

const CurriculumManagement = () => {
  const [curriculums, setCurriculums] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [classes, setClasses] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [showAllCurriculums, setShowAllCurriculums] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        await Promise.all([
          fetchCurriculums(),
          fetchSubjects(),
          fetchClasses(),
          fetchTeachers()
        ]);
      } catch (error) {
        console.error('Error fetching data:', error);
        toast.error('Failed to load data. Please try again later.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const fetchCurriculums = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/curriculum-entries`);
      setCurriculums(response.data);
      return response.data;
    } catch (error) {
      console.error('Error fetching curriculums:', error);
      throw error;
    }
  };

  const fetchSubjects = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/subjects`);
      setSubjects(response.data);
      return response.data;
    } catch (error) {
      console.error('Error fetching subjects:', error);
      throw error;
    }
  };

  const fetchClasses = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/classes`);
      setClasses(response.data);
      return response.data;
    } catch (error) {
      console.error('Error fetching classes:', error);
      throw error;
    }
  };

  const fetchTeachers = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/teachers`);
      setTeachers(response.data);
      return response.data;
    } catch (error) {
      console.error('Error fetching teachers:', error);
      throw error;
    }
  };

  const handleDeleteCurriculum = async (curriculumId) => {
    try {
      await axios.delete(`${import.meta.env.VITE_REACT_APP_API_URL}/api/curriculum-entries/${curriculumId}`);
      await fetchCurriculums();
      toast.success('Curriculum deleted successfully', { 
        position: 'top-center', 
        autoClose: 2000,
        hideProgressBar: false
      });
    } catch (error) {
      console.error('Error deleting curriculum:', error);
      toast.error('Failed to delete curriculum', { 
        position: 'top-center',
        autoClose: 3000
      });
    }
  };

  const handleUpdateCurriculum = async (curriculumId, curriculumData) => {
    // For future implementation
    console.log('Updating curriculum:', curriculumId, curriculumData);
    toast.info('Update functionality will be implemented soon!', {
      position: 'top-center'
    });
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
          <div className="bg-white rounded-xl shadow-md p-4 md:p-6 mb-6 md:mb-8">
            <h2 className="text-lg md:text-xl font-semibold text-gray-800 mb-4">Add New Curriculum</h2>
            <CurriculumForm
              fetchCurriculums={fetchCurriculums}
              classes={classes}
              subjects={subjects}
              teachers={teachers}
            />
          </div>
          
          {showAllCurriculums && (
            <div className="bg-white rounded-xl shadow-md p-4 md:p-6">
              <h2 className="text-lg md:text-xl font-semibold text-gray-800 mb-4">Curriculum List</h2>
              <CurriculumListDisplay
                curriculums={curriculums}
                handleDeleteCurriculum={handleDeleteCurriculum}
                handleUpdateCurriculum={handleUpdateCurriculum}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CurriculumManagement;

