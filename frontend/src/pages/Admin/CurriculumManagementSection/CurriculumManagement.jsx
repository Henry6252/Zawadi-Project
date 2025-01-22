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

  useEffect(() => {
    fetchCurriculums();
    fetchSubjects();
    fetchClasses();
    fetchTeachers();
  }, []);

  const fetchCurriculums = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/curriculum-entries`);
      setCurriculums(response.data);
    } catch (error) {
      console.error('Error fetching curriculums:', error);
    }
  };

  const fetchSubjects = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/subjects`);
      setSubjects(response.data);
    } catch (error) {
      console.error('Error fetching subjects:', error);
    }
  };

  const fetchClasses = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/classes`);
      setClasses(response.data);
    } catch (error) {
      console.error('Error fetching classes:', error);
    }
  };

  const fetchTeachers = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/teachers`);
      setTeachers(response.data);
    } catch (error) {
      console.error('Error fetching teachers:', error);
    }
  };

  const handleDeleteCurriculum = async (curriculumId) => {
    try {
      await axios.delete(`${import.meta.env.VITE_REACT_APP_API_URL}/api/curriculum-entries/${curriculumId}`);
      fetchCurriculums();
      toast.success('Curriculum deleted successfully', { position: 'top-center', autoClose: 2000 });
    } catch (error) {
      console.error('Error deleting curriculum:', error);
      toast.error('Failed to delete curriculum', { position: 'top-center' });
    }
  };

  const handleUpdateCurriculum = (curriculumId, curriculumData) => {
    console.log('Updating curriculum:', curriculumId, curriculumData);
  };

  return (
    <div className={`flex transition-all ${sidebarOpen ? 'ml-18' : 'ml-16'} w-full`}>
      <div className="flex-1 p-5">
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-2xl lg:pl-44 lg:pr-10">Curriculum Management</h2>
          <div>
            <button
              onClick={() => setShowAllCurriculums(!showAllCurriculums)}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700 mr-2"
            >
              {showAllCurriculums ? 'Hide All Curriculums' : 'Show All Curriculums'}
            </button>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              {sidebarOpen ? 'Collapse Sidebar' : 'Expand Sidebar'}
            </button>
          </div>
        </div>

        <div className="space-y-5">
          <CurriculumForm
            fetchCurriculums={fetchCurriculums}
            classes={classes}
            subjects={subjects}
            teachers={teachers}
          />
          {showAllCurriculums && (
            <CurriculumListDisplay
              curriculums={curriculums}
              handleDeleteCurriculum={handleDeleteCurriculum}
              handleUpdateCurriculum={handleUpdateCurriculum}
            />
          )}
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default CurriculumManagement;
