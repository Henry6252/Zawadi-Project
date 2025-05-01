import React, { useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FaBook, FaUserGraduate, FaCalendarAlt, FaClipboardCheck, FaRunning, FaClipboard, FaPlus, FaTimes } from 'react-icons/fa';

const TermlyGradeBooks = () => {
  const [details, setDetails] = useState({
    className: '',
    studentName: '',
    term: '',
    year: '',
    daysPresent: '',
    daysAbsent: '',
    attendancePercentage: '',
    socialSkills: '',
    behavior: '',
  });

  const [extracurricularActivities, setExtracurricularActivities] = useState(['']);
  const [subjects, setSubjects] = useState([
    { name: '', competencies: [{ area: '', grade: '', comment: '' }] },
  ]);

  const handleDetailsChange = (field, value) => {
    setDetails({ ...details, [field]: value });
  };

  const handleActivityChange = (index, value) => {
    const updatedActivities = [...extracurricularActivities];
    updatedActivities[index] = value;
    setExtracurricularActivities(updatedActivities);
  };

  const addActivity = () => {
    setExtracurricularActivities([...extracurricularActivities, '']);
  };

  const removeActivity = (index) => {
    const updatedActivities = [...extracurricularActivities];
    updatedActivities.splice(index, 1);
    setExtracurricularActivities(updatedActivities);
  };

  const addSubject = () => {
    setSubjects([...subjects, { name: '', competencies: [{ area: '', grade: '', comment: '' }] }]);
  };

  const removeSubject = (index) => {
    const updatedSubjects = [...subjects];
    updatedSubjects.splice(index, 1);
    setSubjects(updatedSubjects);
  };

  const addCompetency = (subjectIndex) => {
    const updatedSubjects = [...subjects];
    updatedSubjects[subjectIndex].competencies.push({ area: '', grade: '', comment: '' });
    setSubjects(updatedSubjects);
  };

  const removeCompetency = (subjectIndex, compIndex) => {
    const updatedSubjects = [...subjects];
    updatedSubjects[subjectIndex].competencies.splice(compIndex, 1);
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

  const calculateAttendancePercentage = () => {
    const present = parseInt(details.daysPresent) || 0;
    const absent = parseInt(details.daysAbsent) || 0;
    const total = present + absent;
    
    if (total > 0) {
      const percentage = ((present / total) * 100).toFixed(1);
      handleDetailsChange('attendancePercentage', percentage);
    } else {
      handleDetailsChange('attendancePercentage', '');
    }
  };

  const handleSubmit = async () => {
    const gradebookData = {
      details,
      extracurricularActivities,
      subjects,
    };
    
    try {
      const response = await fetch(`${import.meta.env.VITE_REACT_APP_API_URL}/api/gradebook`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(gradebookData),
      });

      if (response.ok) {
        toast.success('Grade book data saved successfully!', {
          position: "top-center",
          autoClose: 2000,
          className: "responsive-toast"
        });
      } else {
        toast.error('Failed to save grade book data. Please try again.', {
          position: "top-center",
          autoClose: 2000,
          className: "responsive-toast"
        });
      }
    } catch (error) {
      console.error('Error submitting grade book data:', error);
      toast.error('An error occurred. Please try again.', {
        position: "top-center",
        autoClose: 2000,
        className: "responsive-toast"
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6 lg:pl-36 transition-all duration-300">
      <div className="max-w-5xl mx-auto">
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
          style={{
            width: 'auto',
            maxWidth: '90%'
          }}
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
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Termly Grade Book</h1>
          <p className="text-gray-600 mt-1">Record student performance for the academic term</p>
        </div>
        
        {/* Form Cards */}
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-6">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 flex items-center"> 
            <FaUserGraduate className="mr-2 text-blue-600" />
            Student Information
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Class</label>
              <input
                type="text"
                placeholder="Class Name"
                value={details.className}
                onChange={(e) => handleDetailsChange('className', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Student Name</label>
              <input
                type="text"
                placeholder="Student Full Name"
                value={details.studentName}
                onChange={(e) => handleDetailsChange('studentName', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Term</label>
              <select
                value={details.term}
                onChange={(e) => handleDetailsChange('term', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white"
              >
                <option value="" disabled>Select Term</option>
                <option value="First Term">First Term</option>
                <option value="Second Term">Second Term</option>
                <option value="Third Term">Third Term</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Academic Year</label>
              <input
                type="text"
                placeholder="e.g. 2024/2025"
                value={details.year}
                onChange={(e) => handleDetailsChange('year', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              />
            </div>
          </div>
        </div>
        
        {/* Attendance Section */}
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-6">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 flex items-center">
            <FaCalendarAlt className="mr-2 text-blue-600" />
            Attendance Record
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Days Present</label>
              <input
                type="number"
                placeholder="0"
                value={details.daysPresent}
                onChange={(e) => {
                  handleDetailsChange('daysPresent', e.target.value);
                  setTimeout(calculateAttendancePercentage, l);
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Days Absent</label>
              <input
                type="number"
                placeholder="0"
                value={details.daysAbsent}
                onChange={(e) => {
                  handleDetailsChange('daysAbsent', e.target.value);
                  setTimeout(calculateAttendancePercentage, 1);
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Attendance %</label>
              <input
                type="text"
                placeholder="0.0%"
                value={details.attendancePercentage ? `${details.attendancePercentage}%` : ''}
                readOnly
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
              />
            </div>
          </div>
        </div>
        
        {/* Behavior and Social Skills */}
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-6">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 flex items-center">
            <FaClipboardCheck className="mr-2 text-blue-600" />
            Behavior and Social Development
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Social Skills</label>
              <textarea
                placeholder="Comment on student's social skills, interaction with peers, etc."
                value={details.socialSkills}
                onChange={(e) => handleDetailsChange('socialSkills', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                rows={3}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Behavior</label>
              <textarea
                placeholder="Comment on student's behavior, discipline, and conduct"
                value={details.behavior}
                onChange={(e) => handleDetailsChange('behavior', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                rows={3}
              />
            </div>
          </div>
        </div>
        
        {/* Extracurricular Activities */}
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-6">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 flex items-center">
            <FaRunning className="mr-2 text-blue-600" />
            Extracurricular Activities
          </h2>
          
          {extracurricularActivities.map((activity, index) => (
            <div key={index} className="flex items-center mb-3">
              <input
                type="text"
                placeholder={`Activity ${index + 1}`}
                value={activity}
                onChange={(e) => handleActivityChange(index, e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              />
              <button
                type="button"
                onClick={() => removeActivity(index)}
                className="ml-2 p-2 text-red-500 hover:bg-red-50 rounded-full"
                disabled={extracurricularActivities.length === 1}
              >
                <FaTimes />
              </button>
            </div>
          ))}
          
          <button
            type="button"
            onClick={addActivity}
            className="flex items-center px-3 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-all text-sm"
          >
            <FaPlus className="mr-1" /> Add Activity
          </button>
        </div>
        
        {/* Subjects and Competencies */}
        <div className="mb-6">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 flex items-center">
            <FaBook className="mr-2 text-blue-600" />
            Academic Performance
          </h2>
          
          {subjects.map((subject, subjectIndex) => (
            <div key={subjectIndex} className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-4">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-md font-medium text-gray-800">Subject {subjectIndex + 1}</h3>
                {subjects.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeSubject(subjectIndex)}
                    className="p-1 text-red-500 hover:bg-red-50 rounded-full"
                  >
                    <FaTimes />
                  </button>
                )}
              </div>
              
              <input
                type="text"
                placeholder="Subject Name"
                value={subject.name}
                onChange={(e) =>
                  handleInputChange(e.target.value, subjectIndex, null, 'name', 'subject')
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all mb-4"
              />
              
              {subject.competencies.map((competency, compIndex) => (
                <div key={compIndex} className="mb-4 bg-gray-50 p-3 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="text-sm font-medium text-gray-700">Competency {compIndex + 1}</h4>
                    {subject.competencies.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeCompetency(subjectIndex, compIndex)}
                        className="p-1 text-red-500 hover:bg-red-100 rounded-full"
                      >
                        <FaTimes size={12} />
                      </button>
                    )}
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Competency Area"
                      value={competency.area}
                      onChange={(e) =>
                        handleInputChange(
                          e.target.value,
                          subjectIndex,
                          compIndex,
                          'area',
                          'competency'
                        )
                      }
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                    />
                    
                    <select
                      value={competency.grade}
                      onChange={(e) =>
                        handleInputChange(
                          e.target.value,
                          subjectIndex,
                          compIndex,
                          'grade',
                          'competency'
                        )
                      }
                      className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white"
                    >
                      <option value="" disabled>Select Grade</option>
                      <option value="A">A - Excellent</option>
                      <option value="B">B - Very Good</option>
                      <option value="C">C - Good</option>
                      <option value="D">D - Satisfactory</option>
                      <option value="E">E - Need Improvement</option>
                      <option value="F">F - Unsatisfactory</option>
                    </select>
                  </div>
                  
                  <textarea
                    placeholder="Teacher's comment on this competency"
                    value={competency.comment}
                    onChange={(e) =>
                      handleInputChange(
                        e.target.value,
                        subjectIndex,
                        compIndex,
                        'comment',
                        'competency'
                      )
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all mt-3"
                    rows={2}
                  />
                </div>
              ))}
              
              <button
                type="button"
                onClick={() => addCompetency(subjectIndex)}
                className="flex items-center px-3 py-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-all text-sm"
              >
                <FaPlus className="mr-1" /> Add Competency
              </button>
            </div>
          ))}
          
          <button
            type="button"
            onClick={addSubject}
            className="flex items-center px-3 py-2 bg-amber-50 text-amber-600 rounded-lg hover:bg-amber-100 transition-all text-sm"
          >
            <FaPlus className="mr-1" /> Add Subject
          </button>
        </div>
        
        {/* Submit Button */}
        <div className="mb-6">
          <button
            type="button"
            onClick={handleSubmit}
            className="w-full sm:w-auto px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center justify-center"
          >
            <FaClipboard className="mr-2" /> Submit Grade Book
          </button>
        </div>
      </div>
    </div>
  );
};

export default TermlyGradeBooks;

