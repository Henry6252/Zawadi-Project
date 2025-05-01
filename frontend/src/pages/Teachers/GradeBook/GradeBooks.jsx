import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FaBook, FaUser, FaCalendarAlt, FaPlus, FaPencilAlt, FaSave, FaFileAlt } from 'react-icons/fa';

const TeachersGradeBook = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [details, setDetails] = useState({
    classId: '',
    studentId: '',
    term: '',
    year: '',
  });
  const [subjects, setSubjects] = useState([
    { name: '', competencies: [{ area: '', grade: '', comment: '' }] },
  ]);
  const [isPerformanceSummaryOpen, setPerformanceSummaryOpen] = useState(false);
  const [performanceSummary, setPerformanceSummary] = useState('');

  const navigate = useNavigate();

  const handleDetailsChange = (field, value) => {
    setDetails({ ...details, [field]: value });
  };

  const addSubject = () => {
    setSubjects([...subjects, { name: '', competencies: [{ area: '', grade: '', comment: '' }] }]);
  };

  const addCompetency = (subjectIndex) => {
    const updatedSubjects = [...subjects];
    updatedSubjects[subjectIndex].competencies.push({ area: '', grade: '', comment: '' });
    setSubjects(updatedSubjects);
  };

  const handleInputChange = (value, subjectIndex, competencyIndex, field, type) => {
    const updatedSubjects = [...subjects];
    if (type === 'subject') {
      updatedSubjects[subjectIndex][field] = value;
    } else {
      updatedSubjects[subjectIndex].competencies[competencyIndex][field] = value;
    }
    setSubjects(updatedSubjects);
  };

  const handleSubmit = async () => {
    const gradebookData = { details, subjects, performanceSummary };

    try {
      const response = await fetch(`${import.meta.env.VITE_REACT_APP_API_URL}/api/gradebook`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify(gradebookData),
      });

      if (response.ok) {
        const result = await response.json();
        console.log('Grade book data saved:', result);
        toast.success('Grade book data saved successfully!', {
          position: "top-center",
          autoClose: 2000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          className: "responsive-toast"
        });
      } else {
        const error = await response.json();
        console.error('Error response:', error);
        toast.error(`Failed to save grade book data: ${error.message || 'Please try again.'}`, {
          position: "top-center",
          autoClose: 3000,
          className: "responsive-toast"
        });
      }
    } catch (error) {
      console.error('Error submitting grade book data:', error);
      toast.error('An error occurred. Please try again.', {
        position: "top-center",
        autoClose: 3000,
        className: "responsive-toast"
      });
    }
  };

  return (
    <div className={`flex min-h-screen ${sidebarOpen ? 'lg:pl-36' : ''} transition-all duration-300`}>
      <div className="flex-1 p-4 sm:p-6 max-w-6xl mx-auto">
        {/* Custom Toast Container with responsive styling */}
        <ToastContainer 
          position="top-center"
          autoClose={2000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          toastClassName="responsive-toast"
        />
        
        {/* Add custom styles for responsive toast in head */}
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
        `}</style>
        
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 flex items-center">
            <FaBook className="mr-2 text-blue-600" />
            Teacher's Grade Book
          </h1>
          <p className="text-gray-600 mt-1">Record and manage student grades and competencies</p>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-xl shadow-md p-5 mb-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold text-gray-800">Grade Book Details</h2>
            <button
              onClick={() => navigate('/teacher/monthly-report-form')}
              className="bg-amber-500 text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-amber-600 transition-colors flex items-center"
            >
              <FaFileAlt className="mr-2" /> Termly Report
            </button>
          </div>

          {/* Student Details Form */}
          <div className="mb-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  <FaUser className="inline mr-2 text-gray-500" />
                  Class ID
                </label>
                <input
                  type="text"
                  placeholder="Class ID"
                  value={details.classId}
                  onChange={(e) => handleDetailsChange('classId', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  <FaUser className="inline mr-2 text-gray-500" />
                  Student ID
                </label>
                <input
                  type="text"
                  placeholder="Student ID"
                  value={details.studentId}
                  onChange={(e) => handleDetailsChange('studentId', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  <FaCalendarAlt className="inline mr-2 text-gray-500" />
                  Term
                </label>
                <input
                  type="text"
                  placeholder="Term"
                  value={details.term}
                  onChange={(e) => handleDetailsChange('term', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  <FaCalendarAlt className="inline mr-2 text-gray-500" />
                  Academic Year
                </label>
                <input
                  type="text"
                  placeholder="Academic Year"
                  value={details.year}
                  onChange={(e) => handleDetailsChange('year', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Subjects and Competencies */}
          <div className="mb-6">
            <h3 className="text-md font-semibold text-gray-700 mb-4 flex items-center">
              <FaBook className="mr-2 text-blue-500" />
              Subjects & Competencies
            </h3>

            {subjects.map((subject, subjectIndex) => (
              <div 
                key={subjectIndex} 
                className="mb-6 p-4 bg-gray-50 border border-gray-200 rounded-lg"
              >
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Subject Name</label>
                  <input
                    type="text"
                    placeholder="Subject Name"
                    value={subject.name}
                    onChange={(e) =>
                      handleInputChange(e.target.value, subjectIndex, null, 'name', 'subject')
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                
                {subject.competencies.map((competency, competencyIndex) => (
                  <div 
                    key={competencyIndex} 
                    className="mb-4 pl-4 border-l-2 border-gray-200"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-8 gap-3">
                      <div className="sm:col-span-3">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Competency Area</label>
                        <input
                          type="text"
                          placeholder="Competency Area"
                          value={competency.area}
                          onChange={(e) =>
                            handleInputChange(e.target.value, subjectIndex, competencyIndex, 'area', 'competency')
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                      <div className="sm:col-span-1">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Grade</label>
                        <input
                          type="text"
                          placeholder="Grade"
                          value={competency.grade}
                          onChange={(e) =>
                            handleInputChange(e.target.value, subjectIndex, competencyIndex, 'grade', 'competency')
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                      <div className="sm:col-span-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Comment</label>
                        <textarea
                          placeholder="Comment"
                          value={competency.comment}
                          onChange={(e) =>
                            handleInputChange(e.target.value, subjectIndex, competencyIndex, 'comment', 'competency')
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                          rows="2"
                        />
                      </div>
                    </div>
                  </div>
                ))}
                
                <button
                  onClick={() => addCompetency(subjectIndex)}
                  className="px-3 py-1.5 bg-blue-100 text-blue-700 rounded-md text-sm hover:bg-blue-200 transition-colors flex items-center"
                >
                  <FaPlus className="mr-1" size={10} /> Add Competency
                </button>
              </div>
            ))}
            
            <button 
              onClick={addSubject} 
              className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors flex items-center"
            >
              <FaPlus className="mr-2" /> Add Subject
            </button>
          </div>

          {/* Performance Summary */}
          <div className="mb-6">
            <button
              onClick={() => setPerformanceSummaryOpen((prev) => !prev)}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm hover:bg-indigo-700 transition-colors flex items-center"
            >
              <FaPencilAlt className="mr-2" /> 
              {isPerformanceSummaryOpen ? 'Hide Performance Summary' : 'Add Performance Summary'}
            </button>
            
            {isPerformanceSummaryOpen && (
              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Overall Performance Summary</label>
                <textarea
                  placeholder="Enter performance summary here..."
                  value={performanceSummary}
                  onChange={(e) => setPerformanceSummary(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                  rows="4"
                />
              </div>
            )}
          </div>

          {/* Submit Button */}
          <div className="mt-6">
            <button 
              onClick={handleSubmit} 
              className="px-5 py-2.5 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center"
            >
              <FaSave className="mr-2" /> Submit Grade Book
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeachersGradeBook;

