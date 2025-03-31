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

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className={`flex flex-col transition-all duration-300 ${sidebarOpen ? 'sm:ml-18' : 'sm:ml-16'} w-full`}>
      <div className="flex-1 p-3 md:p-5">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-5 space-y-3 sm:space-y-0">
          <h2 className="text-2xl font-bold text-gray-800 sm:pl-0 md:pl-10 lg:pl-44">
            Curriculum Management
          </h2>
          <div className="flex flex-col xs:flex-row w-full sm:w-auto space-y-2 xs:space-y-0 xs:space-x-2">
            <button
              onClick={() => setShowAllCurriculums(!showAllCurriculums)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 shadow-md"
            >
              {showAllCurriculums ? 'Hide Curriculums' : 'Show All Curriculums'}
            </button>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-opacity-50 shadow-md"
            >
              {sidebarOpen ? 'Collapse Sidebar' : 'Expand Sidebar'}
            </button>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-white rounded-xl shadow-lg p-4 md:p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4 border-b pb-2">Add New Curriculum</h3>
            <CurriculumForm
              fetchCurriculums={fetchCurriculums}
              classes={classes}
              subjects={subjects}
              teachers={teachers}
            />
          </div>
          
          {showAllCurriculums && (
            <div className="bg-white rounded-xl shadow-lg p-4 md:p-6 mt-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-4 border-b pb-2">Curriculum List</h3>
              <CurriculumListDisplay
                curriculums={curriculums}
                handleDeleteCurriculum={handleDeleteCurriculum}
                handleUpdateCurriculum={handleUpdateCurriculum}
              />
            </div>
          )}
        </div>
      </div>
      <ToastContainer limit={3} />
    </div>
  );
};

export default CurriculumManagement;