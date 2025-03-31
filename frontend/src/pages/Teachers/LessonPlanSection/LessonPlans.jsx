import React, { useState, useEffect } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import AddLessonPlanForm from './AddLessonPlanForm';
import 'react-toastify/dist/ReactToastify.css';

const LessonPlans = () => {
  const [lessonPlans, setLessonPlans] = useState([]);
  const [myLessonPlans, setMyLessonPlans] = useState([]);
  const [classes, setClasses] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [showMyPlans, setShowMyPlans] = useState(false);
  const [showDownloadSection, setShowDownloadSection] = useState(false);
  const [selectedGrade, setSelectedGrade] = useState(null);

  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchLessonPlans = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_REACT_APP_API_URL}/api/lesson-plans`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        const data = await response.json();
        setLessonPlans(data);
      } catch (error) {
        console.error('Error fetching lesson plans:', error);
      }
    };

    const fetchClasses = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_REACT_APP_API_URL}/api/classes`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        const data = await response.json();
        setClasses(data);
      } catch (error) {
        console.error('Error fetching classes:', error);
      }
    };

    fetchLessonPlans();
    fetchClasses();
  }, [token]);

  const handleDelete = async (id) => {
    try {
      await fetch(`${import.meta.env.VITE_REACT_APP_API_URL}/api/lesson-plans/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setLessonPlans(lessonPlans.filter(plan => plan.id !== id));
      setMyLessonPlans(myLessonPlans.filter(plan => plan.id !== id));
      toast.success('Lesson plan deleted successfully!');
    } catch (error) {
      console.error('Error deleting lesson plan:', error);
      toast.error('Error deleting lesson plan!');
    }
  };

  const handleViewMyLessonPlans = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_REACT_APP_API_URL}/api/lesson-plans?creator=true`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      const data = await response.json();
      setMyLessonPlans(data);
      setShowMyPlans(!showMyPlans);
    } catch (error) {
      console.error('Error fetching my lesson plans:', error);
    }
  };

  const handleDownloadSectionToggle = () => {
    if (showDownloadSection) {
      setShowDownloadSection(false);
      setSubjects([]);
      setSelectedGrade(null);
    } else {
      setShowDownloadSection(true);
    }
  };

  const handleGradeSelection = (grade) => {
    setSelectedGrade(grade);
    setSubjects({
      'PP 1': [
        { subject: 'Psycomotor - term 3', link: 'https://drive.google.com/uc?export=download&id=10iUs3ugnLyHAjZ3Ij89KC7wHPaJ87rX1' }
      ],
      'PP 2': [
        { subject: 'Mathematics Activities - term 3', link: 'https://drive.google.com/uc?export=download&id=1wzvtYGdTNjD30b35t3azzL14_z3Gb6hG' }
      ],
      'Grade 1': [
        { subject: 'Mathematics Activities - term 1', link: 'https://drive.google.com/uc?export=download&id=1R9vjr8Tbr4yvJdAsFd5fTP_Og9pa5WrD' },
        { subject: 'Mathematics Activities - term 2', link: 'https://drive.google.com/uc?export=download&id=17_KiNl0PAMv_TFLqPhh9M-cN1KAMeTo4' },
        { subject: 'Mathematics Activities - term 3', link: 'https://drive.google.com/uc?export=download&id=135URtvNJ2dfUidEWWjmLsX7Rxi-yt44P' },
        { subject: 'Kiswahili Vyakula Vya Kiasili - 1', link: 'https://drive.google.com/uc?export=download&id=1dv8r6y9jxN-XL5LQRjuxh2827aaKDEPG' },
        { subject: 'Kiswahili Mwili Wangu - 2', link: 'https://drive.google.com/uc?export=download&id=1PAnFkDh9UUxqjd4OGKRv0kMdi8MB2WnJ' },
        { subject: 'Kiswahili - Karibu Darasani', link: 'https://drive.google.com/uc?export=download&id=1HUUvi7EWOxboWWesmZvqDvvY4p0GDSRY' },
        { subject: 'Environment Activities - Social Environment ', link: 'https://drive.google.com/uc?export=download&id=1AJbDF5JhghmkJfLSCFnqpbKw18RnJtYj' },
        { subject: 'Environment Activities - Env and its resources', link: 'https://drive.google.com/uc?export=download&id=10VN2Sl4GrApzr5VxVa7LS5SDHlg0MOKU' },
        { subject: 'Environment Activities - Care of the Env ', link: 'https://drive.google.com/uc?export=download&id=1BXAI-7UNc2MqwgyqQ5Vyy48WujeKFueU' },
        { subject: 'Environmental All ', link: 'https://drive.google.com/uc?export=download&id=1vBO57f0QmjV7niG0YMipYtZHaHx8J4Ie' }        
      ],
      'Grade 2': [
        { subject: 'Mathematics Activities - Term 1', link: 'https://drive.google.com/uc?export=download&id=1w3XygN2MY0vTYekR8QA3HVCTVJPBemJ7' },
        { subject: 'Mathematics Activities - Term 2', link: 'https://drive.google.com/uc?export=download&id=11LQkgdLF4n6JSHHPwvz6Ditw61gwFexN' },
        { subject: 'Mathematics Activities - Term 3', link: 'https://drive.google.com/uc?export=download&id=11LQkgdLF4n6JSHHPwvz6Ditw61gwFexN' },
        
        { subject: 'Art & Craft - Weaving Lesson', link: 'https://drive.google.com/uc?export=download&id=1RzPP4d_Utzuv70RZOIsEVMvxtptjY_ji' },
        { subject: 'Art & Craft - Sculputer Lesson', link: 'https://drive.google.com/uc?export=download&id=1bnjOKAF2OeGQD9Q7t6bZAIVJKnlaO09l' },
        { subject: 'Art & Craft - Paper Craft', link: 'https://drive.google.com/uc?export=download&id=1khXPdretqBIQoIP0iFYHFoBRb_lTu_WJ' },
        
        { subject: 'C.R.E - The Bible Lesson', link: 'https://drive.google.com/uc?export=download&id=1Ala4Lml0xHVKuMfVaUEKta3PG__Sa4Yw' },
        { subject: 'C.R.E - Early life of Jesus Christ', link: 'https://drive.google.com/uc?export=download&id=1P93ufiepQZbo6d92CAgcABBocLHXKiQy' },
        { subject: 'C.R.E - The Church', link: 'https://drive.google.com/uc?export=download&id=1bN-wz5D4qZLS8kFPp4aUawsd8HVP1LvU' },
        { subject: 'C.R.E - Creation', link: 'https://drive.google.com/uc?export=download&id=1Zsi0uwBqbklcVxdRx18RBJyogaZtIxB1' },
        { subject: 'C.R.E - Christian Values', link: 'https://drive.google.com/uc?export=download&id=1f6p62r1AsLd-sjWJjT0KhrJ2wH5HAmxe' },
        
        { subject: 'Movement Activities- Swimming Lesson', link: 'https://drive.google.com/uc?export=download&id=1bN-wz5D4qZLS8kFPp4aUawsd8HVP1LvU' },
        { subject: 'Movement Activities - Gymnastics Lesson', link: 'https://drive.google.com/uc?export=download&id=1w2KCNeJ611McIXucmZkGqv4wvy1hdZxa' },
        { subject: 'Movement Activities - Basic Motor', link: 'https://drive.google.com/uc?export=download&id=1lRFWnCl4lB-d7ShOSTcV5jMD0-19q2QI' },
        
 { subject: 'Hygiene & Nutrition - Safety Education', link: 'https://drive.google.com/uc?export=download&id=1g6rYqHZk2JbSV50_1i1m35VuiO5m38ZC' },
{ subject: 'Hygiene & Nutrition - Personal Hygiene', link: 'https://drive.google.com/uc?export=download&id=1Hd2uQ9O0jdNCfeK4OunDOcocjMkFOgi-' },
{ subject: 'Hygiene & Nutrition - Health Practises', link: 'https://drive.google.com/uc?export=download&id=1p5sp9msSO0yrRcJA8GqdDy9n2ah_f2I_' },
{ subject: 'Hygiene & Nutrition - Foods Lesson', link: 'https://drive.google.com/uc?export=download&id=1OeyRUJyb8DUP-gg25NyMchhQhMGvkend' },

{ subject: 'Environmental Activities - Safety Education', link: 'https://drive.google.com/uc?export=download&id=1XI9DJiCh2-AV_kouqOOxyJKuXglj7kR1' },
{ subject: 'Environmental Activities - Env. & Its Activities', link: 'https://drive.google.com/uc?export=download&id=1gbIGUXLgo3mkhh4XbRUQm3KJmtRx3iAf' },       
{ subject: 'Environmental Activities- Care for the Environment', link: 'https://drive.google.com/uc?export=download&id=1jegH-Vi1MM5YlkTUoYnXwjEIeV_n3beB' },

{ subject: 'Music - Performing Lesson', link: 'https://drive.google.com/uc?export=download&id=1Ktqa-3ZSqstKSx1VZL5sJ2Z3sA4uqBpE' },    
{ subject: 'Music - Listening & Responding', link: 'https://drive.google.com/uc?export=download&id=1c8i6LxS7WDAwP-QjbqqWgK4pSS_dgHw6' },
{ subject: 'Music - Creating & Composing  Music', link: 'https://drive.google.com/uc?export=download&id=15lFh0w7e8fnG4mwv45VtK7OKTduNG1il' }

      ], 
      'Grade 3': [
        { subject: 'C.R.E - Holy Bible', link: 'https://drive.google.com/uc?export=download&id=1dMElhXzAaD8XW9Frkv2cmx4rpigxT_e9' },
        { subject: 'C.R.E - Early Life Of Jesus Christ', link: 'https://drive.google.com/uc?export=download&id=1yE_AwCg-q9NItfF9FZWxGqtzXyQZ3prG' },
        { subject: 'C.R.E - The Church', link: 'https://drive.google.com/uc?export=download&id=1xUGMG2gmAhOSsuyNh8J0D-CsH0H5Rfh9' },
        { subject: 'C.R.E - Creation Lesson', link: 'https://drive.google.com/uc?export=download&id=1L7WdU3m0PtQ-ccRcr38kwHYGF_f5cFfO' },
        { subject: 'C.R.E - Christian Values', link: 'https://drive.google.com/uc?export=download&id=1hKShDUYqT1h7rOgGE7ch0xPjbRj8HcxB' },
        
        { subject: 'Kiswahili Activities - Sokoni ', link: 'https://drive.google.com/uc?export=download&id=15-IJ5ciAvo2g6oSh9DW3twB0vE5QJmVl' },
        { subject: 'Kiswahili Activities - Shambani', link: 'https://drive.google.com/uc?export=download&id=1AHs0Xwzs5dmwOsMH1tY3pZ1N_d-7ToqO' },
        { subject: 'Kiswahili Activities - Marejeleo', link: 'https://drive.google.com/uc?export=download&id=1dxs67BY83ISN7E0POVeZOcJW4UCdfzrj' },
      
        { subject: 'Mathematics Activities - Term 1', link: 'https://drive.google.com/uc?export=download&id=1oC4v_bh7k8GLA7a1OfxoyFL_vx8TuxcR' },
        { subject: 'Mathematics Activities - Term 2', link: 'https://drive.google.com/uc?export=download&id=1H8KeQmdYyOqKUKsh1w8zD30xXaxUw3ib' },
        { subject: 'Mathematics Activities - Term 3', link: 'https://drive.google.com/uc?export=download&id=19UO-2lmoJRtiTeE6VsyHEiDEuJ8nNFaL' },
      
        { subject: 'Music Activities - Basic Motor Skills ', link: 'https://drive.google.com/uc?export=download&id=17WN5S5B7l2fo4AbpOB7zei0rVCxJYqgu' },
        
        { subject: 'Movement Activities - Gymnastics Lesson', link: 'https://drive.google.com/uc?export=download&id=136AFVWmXOIlca0zggsZIo9rCgeQiJr9M' }
      ],
      'Grade 4': [
        { subject: 'Lesson Plan Booklet', link: 'https://drive.google.com/uc?export=download&id=14O3h4981QcmbqTN5lBRWdW8GtoDEmjIZ' }
      ],
      'Grade 5': [
        { subject: 'Lesson Plan Booklet', link: 'https://drive.google.com/uc?export=download&id=14O3h4981QcmbqTN5lBRWdW8GtoDEmjIZ' }
      ],
      
    }[grade] || []);
  };

  const grades = [
    { grade: 'PP 1', link: '#' },
    { grade: 'PP 2', link: '#' },
    { grade: 'Grade 1', link: '#' },
    { grade: 'Grade 2', link: '#' },
    { grade: 'Grade 3', link: '#' },
    { grade: 'Grade 4', link: '#' },
    { grade: 'Grade 5', link: '#' },
    { grade: 'Grade 6', link: '#' },
  ];

  return (
    <div className="bg-gray-50 min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">Lesson Plans Management</h1>
          
          <div className="flex flex-wrap justify-end gap-4 mb-4">
            <button 
              onClick={handleViewMyLessonPlans}
              className="inline-flex items-center px-4 py-2 bg-indigo-600 border border-transparent rounded-md font-semibold text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
            >
              {showMyPlans ? 'Hide My Lesson Plans' : 'View My Lesson Plans'}
            </button>
            
            <button 
              onClick={handleDownloadSectionToggle}
              className="inline-flex items-center px-4 py-2 bg-green-600 border border-transparent rounded-md font-semibold text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors"
            >
              {showDownloadSection ? 'Collapse Download Section' : 'Download Lesson Plans'}
            </button>
          </div>
        </div>

        {/* Download Section */}
        {showDownloadSection && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-8 transition-all duration-300">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Available Lesson Plans by Grade</h2>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {grades.map((gradeInfo, index) => (
                <div 
                  key={index}
                  onClick={() => handleGradeSelection(gradeInfo.grade)}
                  className={`p-4 rounded-lg cursor-pointer transition-all duration-200 border ${selectedGrade === gradeInfo.grade ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:bg-gray-50'}`}
                >
                  <h3 className="text-lg font-medium text-gray-800">{gradeInfo.grade}</h3>
                  <p className="text-sm text-blue-600 mt-1">Click to view subjects</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Subject List Section */}
        {selectedGrade && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-8 animate-fadeIn">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Subjects for {selectedGrade}
            </h2>
            
            {subjects.length > 0 ? (
              <div className="divide-y divide-gray-200">
                {subjects.map((subject, index) => (
                  <div key={index} className="py-4 first:pt-0 last:pb-0">
                    <h4 className="text-lg font-medium text-gray-800 mb-2">{subject.subject}</h4>
                    <a 
                      href={subject.link} 
                      download
                      className="inline-flex items-center px-4 py-2 bg-blue-600 border border-transparent rounded-md font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                      Download Lesson Plan
                    </a>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500">No subjects available for this grade.</p>
            )}
          </div>
        )}

        {/* My Lesson Plans Section */}
        {showMyPlans && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-8 animate-fadeIn">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">My Lesson Plans</h2>
            
            {myLessonPlans.length > 0 ? (
              <div className="grid gap-6 lg:grid-cols-2">
                {myLessonPlans.map(plan => (
                  <div key={plan.id} className="p-6 rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">{plan.title}</h3>
                    <div className="prose-sm mb-4">
                      {plan.content.length > 150 ? `${plan.content.substring(0, 150)}...` : plan.content}
                    </div>
                    <div className="flex items-center text-sm text-gray-500 mb-4">
                      <span className="font-medium">Class:</span>
                      <span className="ml-2">{classes.find(c => c.id === plan.class_id)?.grade || 'Unknown'}</span>
                    </div>
                    <div className="flex gap-3 mt-4">
                      <button className="px-3 py-1.5 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 transition-colors">
                        Edit
                      </button>
                      <button 
                        onClick={() => handleDelete(plan.id)}
                        className="px-3 py-1.5 bg-red-600 text-white text-sm rounded-md hover:bg-red-700 transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500">You haven't created any lesson plans yet.</p>
            )}
          </div>
        )}

        {/* Add Lesson Plan Form */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">Create New Lesson Plan</h2>
          <AddLessonPlanForm 
            classes={classes} 
            setLessonPlans={setLessonPlans} 
            lessonPlans={lessonPlans} 
          />
        </div>
      </div>
      <ToastContainer position="bottom-right" />
    </div>
  );
};

export default LessonPlans;