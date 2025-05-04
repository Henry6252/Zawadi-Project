import React, { useState, useEffect } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import AddLessonPlanForm from './AddLessonPlanForm';
import 'react-toastify/dist/ReactToastify.css';
import { ChevronDown, ChevronUp, Download, Book, Plus, Edit2, Trash2, Eye, EyeOff, Info } from 'lucide-react';

const LessonPlans = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [lessonPlans, setLessonPlans] = useState([]);
  const [myLessonPlans, setMyLessonPlans] = useState([]);
  const [classes, setClasses] = useState([]);
  const [showMyPlans, setShowMyPlans] = useState(false);
  const [showDownloadSection, setShowDownloadSection] = useState(false);
  const [selectedGrade, setSelectedGrade] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [subjects, setSubjects] = useState([]);
  const [selectedLessonPlan, setSelectedLessonPlan] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  const token = localStorage.getItem('token');
  const apiUrl = import.meta.env.VITE_REACT_APP_API_URL;

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const [lessonPlansResponse, classesResponse] = await Promise.all([
          fetch(`${apiUrl}/api/lesson-plans`, {
            headers: { Authorization: `Bearer ${token}` }
          }),
          fetch(`${apiUrl}/api/classes`, {
            headers: { Authorization: `Bearer ${token}` }
          })
        ]);
        
        const lessonPlansData = await lessonPlansResponse.json();
        const classesData = await classesResponse.json();
        
        setLessonPlans(lessonPlansData);
        setClasses(classesData);
      } catch (error) {
        console.error('Error fetching data:', error);
        toast.error('Unable to load data. Please try again later.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [token, apiUrl]);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this lesson plan?')) {
      try {
        await fetch(`${apiUrl}/api/lesson-plans/${id}`, {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${token}` }
        });
        
        setLessonPlans(lessonPlans.filter(plan => plan.id !== id));
        setMyLessonPlans(myLessonPlans.filter(plan => plan.id !== id));
        toast.success('Lesson plan deleted successfully');
      } catch (error) {
        console.error('Error deleting lesson plan:', error);
        toast.error('Failed to delete lesson plan');
      }
    }
  };

  const handleViewMyLessonPlans = async () => {
    try {
      const response = await fetch(`${apiUrl}/api/lesson-plans?creator=true`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();
      setMyLessonPlans(data);
      setShowMyPlans(!showMyPlans);
    } catch (error) {
      console.error('Error fetching my lesson plans:', error);
      toast.error('Failed to load your lesson plans');
    }
  };

  const handleDownloadSectionToggle = () => {
    setShowDownloadSection(!showDownloadSection);
    if (showDownloadSection) {
      setSubjects([]);
      setSelectedGrade(null);
    }
  };

  const handleGradeSelection = (grade) => {
    setSelectedGrade(grade);
    
    // Map of available subjects per grade
    const gradeSubjects = {
      'PP 1': [
        { subject: 'Psychomotor - Term 3', link: 'https://drive.google.com/uc?export=download&id=10iUs3ugnLyHAjZ3Ij89KC7wHPaJ87rX1' }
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
    };
    
    setSubjects(gradeSubjects[grade] || []);
  };

  const handleEdit = (plan) => {
    setSelectedLessonPlan(plan);
    // Scroll to the form section
    const formElement = document.getElementById("lessonPlanForm");
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleViewDetails = (plan) => {
    setSelectedLessonPlan(plan);
    setShowDetailModal(true);
  };

  const handleCloseDetailModal = () => {
    setShowDetailModal(false);
  };

  const clearSelectedLessonPlan = () => {
    setSelectedLessonPlan(null);
  };

  const fetchSingleLessonPlan = async (id) => {
    try {
      const response = await fetch(`${apiUrl}/api/lesson-plans/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching lesson plan details:', error);
      toast.error('Failed to load lesson plan details');
      return null;
    }
  };

  const grades = [
    'PP 1', 'PP 2', 'Grade 1', 'Grade 2', 
    'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6'
  ];

  return (
    <div className={`flex min-h-screen ${sidebarOpen ? 'lg:pl-36' : ''} transition-all duration-300`}>
      <div className="flex-1 p-4 sm:p-6 max-w-7xl mx-auto">
        {/* Toast container with responsive styling */}
        <ToastContainer 
          position="top-center"
          autoClose={3000}
          hideProgressBar={false}
          closeOnClick
          pauseOnFocusLoss
          draggable
          pauseOnHover
          className="responsive-toast"
        />
        
        {/* Custom styles for responsive toast */}
        <style jsx global>{`
          .responsive-toast {
            font-size: 0.9rem;
            max-width: 90vw;
            width: auto;
          }
          
          @media (min-width: 768px) {
            .responsive-toast {
              font-size: 1rem;
              max-width: 500px;
            }
          }
          
          .modal-backdrop {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background-color: rgba(0, 0, 0, 0.5);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 50;
          }
          
          .modal-content {
            background: white;
            padding: 2rem;
            border-radius: 0.5rem;
            max-width: 90%;
            width: 800px;
            max-height: 90vh;
            overflow-y: auto;
          }
          
          .animate-fadeIn {
            animation: fadeIn 0.3s ease-in-out;
          }
          
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
        `}</style>

        {/* Page Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Lesson Plans Management</h1>
          <p className="text-gray-600 mt-1">Create, manage, and download curriculum-aligned lesson plans</p>
        </div>
        
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
          <div className="mt-4 sm:mt-0 flex flex-wrap gap-3">
            <button 
              onClick={handleViewMyLessonPlans}
              className="inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
            >
              {showMyPlans ? (
                <>
                  <EyeOff className="h-4 w-4 mr-2" />
                  Hide My Plans
                </>
              ) : (
                <>
                  <Eye className="h-4 w-4 mr-2" />
                  View My Plans
                </>
              )}
            </button>
            
            <button 
              onClick={handleDownloadSectionToggle}
              className="inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors"
            >
              {showDownloadSection ? (
                <>
                  <ChevronUp className="h-4 w-4 mr-2" />
                  Hide Templates
                </>
              ) : (
                <>
                  <Download className="h-4 w-4 mr-2" />
                  Download Templates
                </>
              )}
            </button>
          </div>
        </div>

        {/* Download Templates Section */}
        {showDownloadSection && (
          <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-6 sm:mb-8 transition-all duration-300">
            <div className="px-4 py-4 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Official Lesson Plan Templates</h2>
              <p className="mt-1 text-sm text-gray-500">Download grade-specific curriculum-aligned templates</p>
            </div>
            
            <div className="p-4 sm:p-6">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {grades.map((grade) => (
                  <div 
                    key={grade}
                    onClick={() => handleGradeSelection(grade)}
                    className={`group p-4 rounded-lg cursor-pointer transition-all duration-200 ${
                      selectedGrade === grade 
                        ? 'bg-blue-50 border-2 border-blue-500' 
                        : 'bg-gray-50 border border-gray-200 hover:border-blue-300 hover:bg-blue-50'
                    }`}
                  >
                    <div className="flex items-center justify-center h-10 w-10 rounded-full bg-blue-100 text-blue-600 mb-3 mx-auto group-hover:bg-blue-200">
                      <Book className="h-5 w-5" />
                    </div>
                    <h3 className="text-center text-sm font-medium text-gray-900">{grade}</h3>
                    <p className="mt-1 text-xs text-center text-blue-600">
                      {selectedGrade === grade ? 'Selected' : 'View subjects'}
                    </p>
                  </div>
                ))}
              </div>
              
              {/* Subject List */}
              {selectedGrade && (
                <div className="mt-8 animate-fadeIn">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">
                    Available templates for {selectedGrade}
                  </h3>
                  
                  {subjects.length > 0 ? (
                    <div className="space-y-4">
                      {subjects.map((subject, index) => (
                        <div key={index} className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                            <h4 className="text-base font-medium text-gray-800">{subject.subject}</h4>
                            <a 
                              href={subject.link} 
                              download
                              className="mt-3 sm:mt-0 inline-flex items-center px-4 py-2 bg-blue-600 border border-transparent rounded-md text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                            >
                              <Download className="h-4 w-4 mr-2" />
                              Download
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-6 text-center bg-gray-50 rounded-lg border border-gray-200">
                      <p className="text-gray-500">No templates available for this grade yet.</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* My Lesson Plans Section */}
        {showMyPlans && (
          <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-6 sm:mb-8 animate-fadeIn">
            <div className="px-4 py-4 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">My Lesson Plans</h2>
              <p className="mt-1 text-sm text-gray-500">All lesson plans you've created</p>
            </div>
            
            <div className="p-4 sm:p-6">
              {isLoading ? (
                <div className="flex justify-center py-8">
                  <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
                  <p className="mt-3 text-gray-600">Loading lesson plans...</p>
                </div>
              ) : myLessonPlans.length > 0 ? (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {myLessonPlans.map(plan => {
                    const classInfo = classes.find(c => c.id === plan.class_id);
                    return (
                      <div key={plan.id} className="overflow-hidden rounded-lg border border-gray-200 transition-all duration-200 hover:shadow-md">
                        <div className="px-5 py-4 bg-gray-50 border-b border-gray-200">
                          <h3 className="text-lg font-medium text-gray-900 truncate">{plan.title}</h3>
                          <div className="mt-1 flex items-center">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                              {classInfo?.grade || 'Unassigned'}
                            </span>
                          </div>
                        </div>
                        
                        <div className="px-5 py-4">
                          <div className="text-sm text-gray-600 line-clamp-3">
                            {plan.content}
                          </div>
                        </div>
                        
                        <div className="px-5 py-3 bg-gray-50 border-t border-gray-200">
                          <div className="flex justify-end space-x-2">
                            <button 
                              onClick={() => handleViewDetails(plan)}
                              className="inline-flex items-center px-3 py-1.5 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                            >
                              <Info className="h-3.5 w-3.5 mr-1.5" />
                              View
                            </button>
                            <button 
                              onClick={() => handleEdit(plan)}
                              className="inline-flex items-center px-3 py-1.5 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                            >
                              <Edit2 className="h-3.5 w-3.5 mr-1.5" />
                              Edit
                            </button>
                            <button 
                              onClick={() => handleDelete(plan.id)}
                              className="inline-flex items-center px-3 py-1.5 border border-transparent rounded-md text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                            >
                              <Trash2 className="h-3.5 w-3.5 mr-1.5" />
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="p-8 text-center bg-gray-50 rounded-lg border border-gray-200">
                  <Book className="h-12 w-12 mx-auto text-gray-400" />
                  <h3 className="mt-4 text-lg font-medium text-gray-900">No lesson plans yet</h3>
                  <p className="mt-2 text-sm text-gray-500">
                    You haven't created any lesson plans yet. Create your first one using the form below.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Create/Edit Lesson Plan Form */}
        <div id="lessonPlanForm" className="bg-white rounded-xl shadow-md p-4 sm:p-6">
          <div className="px-4 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                {selectedLessonPlan ? (
                  <Edit2 className="h-5 w-5 text-blue-600 mr-2" />
                ) : (
                  <Plus className="h-5 w-5 text-blue-600 mr-2" />
                )}
                <h2 className="text-xl font-semibold text-gray-900">
                  {selectedLessonPlan ? 'Edit Lesson Plan' : 'Create New Lesson Plan'}
                </h2>
              </div>
              {selectedLessonPlan && (
                <button
                  onClick={clearSelectedLessonPlan}
                  className="text-sm text-blue-600 hover:text-blue-800"
                >
                  Cancel Edit
                </button>
              )}
            </div>
          </div>
          
          <div className="p-4 sm:p-6">
            <AddLessonPlanForm 
              classes={classes} 
              setLessonPlans={setLessonPlans} 
              lessonPlans={lessonPlans}
              selectedLessonPlan={selectedLessonPlan}
              setSelectedLessonPlan={setSelectedLessonPlan}
              setMyLessonPlans={setMyLessonPlans}
              myLessonPlans={myLessonPlans}
            />
          </div>
        </div>
      </div>

      {/* Lesson Plan Detail Modal */}
      {showDetailModal && selectedLessonPlan && (
        <div className="modal-backdrop" onClick={handleCloseDetailModal}>
          <div className="modal-content animate-fadeIn" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-6 border-b border-gray-200 pb-4">
              <h2 className="text-2xl font-bold text-gray-800">{selectedLessonPlan.title}</h2>
              <button 
                onClick={handleCloseDetailModal}
                className="text-gray-500 hover:text-gray-700"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div className="mb-4">
              <div className="flex items-center mb-4">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                  {classes.find(c => c.id === selectedLessonPlan.class_id)?.grade || 'Unassigned'}
                </span>
                <span className="ml-4 text-sm text-gray-500">
                  Created: {new Date(selectedLessonPlan.createdAt).toLocaleDateString()}
                </span>
                {selectedLessonPlan.updatedAt !== selectedLessonPlan.createdAt && (
                  <span className="ml-4 text-sm text-gray-500">
                    Updated: {new Date(selectedLessonPlan.updatedAt).toLocaleDateString()}
                  </span>
                )}
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-lg font-medium text-gray-900 mb-3">Lesson Content:</h3>
                <div className="prose text-gray-700 whitespace-pre-wrap">
                  {selectedLessonPlan.content}
                </div>
              </div>
            </div>
            
            <div className="flex justify-end mt-6 pt-4 border-t border-gray-200">
              <button
                onClick={() => {
                  handleEdit(selectedLessonPlan);
                  handleCloseDetailModal();
                }}
                className="inline-flex items-center px-4 py-2 mr-4 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                <Edit2 className="h-4 w-4 mr-2" />
                Edit
              </button>
              <button
                onClick={handleCloseDetailModal}
                className="inline-flex items-center px-4 py-2 border border-transparent rounded-md text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LessonPlans;