import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FaEdit, FaTrash, FaBookOpen, FaCalendarAlt, FaChalkboardTeacher, FaSearch, FaDownload, FaFileAlt, FaChevronRight, FaChevronDown } from 'react-icons/fa';

const AssignmentSection = () => { 
  const [classes, setClasses] = useState([]);
  const [newAssignment, setNewAssignment] = useState({ 
    title: '', 
    description: '', 
    grade: '', 
    deadline: '', 
    type: 'Essay', 
    choices: [] 
  });
  const [assignments, setAssignments] = useState([]);
  const [showAssignments, setShowAssignments] = useState(false);
  const [showGrades, setShowGrades] = useState(false);
  const [selectedGrade, setSelectedGrade] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editingAssignment, setEditingAssignment] = useState(null);

  useEffect(() => {
    fetchClasses();
    fetchAssignments();
  }, []);

  const fetchClasses = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/classes`);
      setClasses(response.data);
    } catch (error) {
      console.error('Error fetching classes:', error);
    }
  };

  const fetchAssignments = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/assignments`);
      setAssignments(response.data);
    } catch (error) {
      console.error('Error fetching assignments:', error);
    }
  };

  const resetForm = () => {
    setNewAssignment({ 
      title: '', 
      description: '', 
      grade: '', 
      deadline: '', 
      type: 'Essay', 
      choices: [] 
    });
    setIsEditing(false);
    setEditingAssignment(null);
  };

  const handleAddAssignment = async (e) => {
    e.preventDefault();
    if (newAssignment.title && newAssignment.description && newAssignment.grade && newAssignment.deadline) {
      try {
        if (isEditing) {
          const response = await axios.put(
            `${import.meta.env.VITE_REACT_APP_API_URL}/api/assignments/${editingAssignment.id}`, 
            newAssignment
          );
          setAssignments(assignments.map(item => item.id === editingAssignment.id ? response.data : item));
          toast.success('Assignment updated successfully', {
            position: "top-center",
            autoClose: 2000,
            className: "responsive-toast"
          });
        } else {
          const response = await axios.post(
            `${import.meta.env.VITE_REACT_APP_API_URL}/api/assignments`, 
            newAssignment
          );
          setAssignments([...assignments, response.data]);
          toast.success('Assignment added successfully', {
            position: "top-center",
            autoClose: 2000,
            className: "responsive-toast"
          });
        }
        resetForm();
      } catch (error) {
        console.error('Error saving assignment:', error);
        toast.error(isEditing ? 'Failed to update assignment' : 'Failed to add assignment', {
          position: "top-center",
          className: "responsive-toast"
        });
      }
    } else {
      toast.warning('Please fill in all required fields', {
        position: "top-center",
        className: "responsive-toast"
      });
    }
  };

  const handleDeleteAssignment = async (id) => {
    if (window.confirm('Are you sure you want to delete this assignment?')) {
      try {
        await axios.delete(`${import.meta.env.VITE_REACT_APP_API_URL}/api/assignments/${id}`);
        setAssignments(assignments.filter(assignment => assignment.id !== id));
        toast.success('Assignment deleted successfully', {
          position: "top-center",
          autoClose: 2000,
          className: "responsive-toast"
        });
      } catch (error) {
        console.error('Error deleting assignment:', error);
        toast.error('Failed to delete assignment', {
          position: "top-center",
          className: "responsive-toast"
        });
      }
    }
  };

  const handleEditAssignment = (assignment) => {
    setIsEditing(true);
    setEditingAssignment(assignment);
    setNewAssignment({
      title: assignment.title,
      description: assignment.description,
      grade: assignment.grade,
      deadline: assignment.deadline,
      type: assignment.type || 'Essay',
      choices: assignment.choices || []
    });
    
    // Scroll to form
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleAssignments = () => {
    setShowAssignments(!showAssignments);
  };

  const handleToggleGrades = () => {
    setShowGrades(!showGrades);
    setSelectedGrade(null); // Reset selected grade when toggling
  };

  const handleGradeClick = (grade) => {
    setSelectedGrade(grade === selectedGrade ? null : grade);
  };

  const navigateToStudentAssignments = () => {
    window.location.href = '/teacher/student-assignments-submitted';
  };

  const gradeSubjectLinks = {
    'Grade 1': {
      Hygiene: 'https://drive.google.com/uc?export=download&id=1qPmiZf4PdgrUO6Sq8z1aeINweHud3Gzd',
    },
    'Grade 4': {
      SocialStudies: 'https://drive.google.com/uc?export=download&id=1HG3w4ZSGjm50koPQafbB7nLKRteuicMc',
      Hygiene: 'https://drive.google.com/uc?export=download&id=1gwgynOKmkEfNkHtDpMV4aEcin3LNiqpV',
      Music: 'https://drive.google.com/uc?export=download&id=1TnH3kE6ZrrAGOsdogiGSD8HzXmQUMa_6',
      CRE: 'https://drive.google.com/uc?export=download&id=1vX-eQr8inAxlXz95pOVADkiIriQ7iqbA',
      ART: 'https://drive.google.com/uc?export=download&id=1A0ItxAMnHfQ-XlVJKp2hercbNqkrexax',      
    },
    'Grade 5': {
      Social: 'https://drive.google.com/uc?export=download&id=14fSwURr-bTOmqxv42vUe4fUaxkqg8iQz',
      Science: 'https://drive.google.com/uc?export=download&id=1-I-4QjSg21NMase19qjVZeuzliQlN7Ug',
      PE: 'https://drive.google.com/uc?export=download&id=1g1efhIGHLRFl9imeU96BEVMlDpfn0bBM',
      Music: 'https://drive.google.com/uc?export=download&id=14RkTxKTXC4RN26LF_Gwkv2kKn0H0VFtY',
      HSCI: 'https://drive.google.com/uc?export=download&id=1eVCJB43F4GflQhdDC98264Dkuu7V5jXl',
      CRE: 'https://drive.google.com/uc?export=download&id=1QcdVEDJpBPWHxaHbb3Moho7DDIdk3lgT',
      ART: 'https://drive.google.com/uc?export=download&id=1cwUBDAcp0xxVyRbzLqCYLrhjgeYyXVG5',      
    },
    'Grade 6': {
      AGR: 'https://drive.google.com/uc?export=download&id=19ncAMT-3XddZYx9Rxcwq0t3B3bbaHfIT',
      ART: 'https://drive.google.com/uc?export=download&id=1mSckThi1A546gYpYUqgDHGA9sBIrNtUV',
      CRE: 'https://drive.google.com/uc?export=download&id=1xgF37jdCfbVEfundTrntoIRTuOmtmehl',
      HSCI: 'https://drive.google.com/uc?export=download&id=1WLzxlyFKS7I-oISisig5TSuxhs7kER-g',
      Music: 'https://drive.google.com/uc?export=download&id=1AhFMKR2W5L6s4urogule5IghbM49vx6r',
      PE: 'https://drive.google.com/uc?export=download&id=1vgFoMhCpYyHIXFtyGDYGwIHffrVQADCc',
      SocialStudies: 'https://drive.google.com/uc?export=download&id=1Dozccxec3jrNR99vcmtra0HLrD1aBVVF',      
    },
  };

  return (
    <div className="flex min-h-screen lg:pl-36 transition-all duration-300">
      <div className="flex-1 p-4 sm:p-6 max-w-7xl mx-auto">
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
        
        {/* Add custom styles for responsive toast */}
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
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Assignment Management</h1>
          <p className="text-gray-600 mt-1">Create, edit, and manage student assignments</p>
        </div>
        
        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3 mb-6">
          <button 
            onClick={handleToggleAssignments} 
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm sm:text-base font-medium"
          >
            {showAssignments ? <FaChevronDown className="mr-2" /> : <FaChevronRight className="mr-2" />}
            {showAssignments ? 'Hide Assignments' : 'View Assignments'}
          </button>
          
          <button 
            onClick={navigateToStudentAssignments} 
            className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm sm:text-base font-medium"
          >
            <FaFileAlt className="mr-2" />
            Submitted Assignments
          </button>
          
          <button 
            onClick={handleToggleGrades} 
            className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm sm:text-base font-medium"
          >
            <FaDownload className="mr-2" />
            {showGrades ? 'Hide Notes' : 'Download Notes'}
          </button>
        </div>
        
        {/* Notes Download Section */}
        {showGrades && (
          <div className="bg-white rounded-xl shadow-md p-4 mb-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Available Notes by Grade</h2>
            
            <div className="space-y-3">
              {Object.keys(gradeSubjectLinks).map(grade => (
                <div key={grade} className="border rounded-lg overflow-hidden">
                  <button 
                    onClick={() => handleGradeClick(grade)}
                    className="flex justify-between items-center w-full p-3 bg-gray-50 hover:bg-gray-100 transition-colors text-left font-medium text-gray-800"
                  >
                    {grade}
                    {selectedGrade === grade ? 
                      <FaChevronDown className="text-gray-500" /> : 
                      <FaChevronRight className="text-gray-500" />
                    }
                  </button>
                  
                  {selectedGrade === grade && (
                    <div className="p-3 bg-white border-t">
                      <ul className="space-y-2">
                        {Object.keys(gradeSubjectLinks[grade]).map(subject => (
                          <li key={subject} className="flex justify-between items-center">
                            <span className="text-gray-700">{subject}</span>
                            <a 
                              href={gradeSubjectLinks[grade][subject]} 
                              className="flex items-center px-3 py-1 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition-colors text-sm"
                            >
                              <FaDownload className="mr-1" /> Download
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
        
        {/* Assignment Form Card */}
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-6">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 flex items-center">
            <FaBookOpen className="mr-2 text-blue-600" />
            {isEditing ? 'Edit Assignment' : 'Create New Assignment'}
          </h2>
          
          <form onSubmit={handleAddAssignment} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Assignment Title<span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Enter assignment title"
                value={newAssignment.title}
                onChange={(e) => setNewAssignment({ ...newAssignment, title: e.target.value })}
                className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Assignment Description<span className="text-red-500">*</span>
              </label>
              <textarea
                placeholder="Enter assignment instructions and details"
                value={newAssignment.description}
                onChange={(e) => setNewAssignment({ ...newAssignment, description: e.target.value })}
                className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all min-h-[100px]"
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  <FaChalkboardTeacher className="inline mr-1" />
                  Grade/Class<span className="text-red-500">*</span>
                </label>
                <select
                  value={newAssignment.grade}
                  onChange={(e) => setNewAssignment({ ...newAssignment, grade: e.target.value })}
                  className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white"
                >
                  <option value="" disabled>Select a grade</option>
                  {classes.map((classItem) => (
                    <option key={classItem.id} value={classItem.id}>
                      {classItem.grade}
                    </option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  <FaCalendarAlt className="inline mr-1" />
                  Deadline<span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  value={newAssignment.deadline}
                  onChange={(e) => setNewAssignment({ ...newAssignment, deadline: e.target.value })}
                  className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Assignment Type<span className="text-red-500">*</span>
                </label>
                <select
                  value={newAssignment.type}
                  onChange={(e) => setNewAssignment({ ...newAssignment, type: e.target.value })}
                  className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white"
                >
                  <option value="Essay">Essay</option>
                  <option value="Multiple Choice">Multiple Choice</option>
                  <option value="Project">Project</option>
                  <option value="Research">Research</option>
                </select>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-3 sm:space-y-0 pt-2">
              <button
                type="submit"
                className="px-5 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors flex items-center justify-center"
              >
                {isEditing ? 'Update Assignment' : 'Add Assignment'}
              </button>
              
              {isEditing && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-5 py-2.5 bg-gray-200 text-gray-800 rounded-lg text-sm font-medium hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>
        
        {/* Assignments List */}
        {showAssignments && (
          <div className="bg-white rounded-xl shadow-md p-4 sm:p-6">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 flex items-center">
              <FaBookOpen className="mr-2 text-blue-600" />
              Current Assignments ({assignments.length})
            </h2>
            
            {assignments.length === 0 ? (
              <div className="bg-gray-50 rounded-lg p-8 text-center">
                <div className="text-gray-400 text-4xl mb-3">
                  <FaBookOpen className="mx-auto" />
                </div>
                <p className="text-gray-600 mb-2">No assignments found</p>
                <p className="text-gray-500 text-sm">
                  Create your first assignment using the form above
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {assignments.map(assignment => (
                  <div key={assignment.id} className="bg-gray-50 rounded-lg p-4 border border-gray-200 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="font-medium text-lg text-gray-900">{assignment.title}</h3>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleEditAssignment(assignment)}
                          className="p-1.5 bg-amber-100 text-amber-600 rounded hover:bg-amber-200 transition-colors"
                          title="Edit"
                        >
                          <FaEdit />
                        </button>
                        <button
                          onClick={() => handleDeleteAssignment(assignment.id)}
                          className="p-1.5 bg-red-100 text-red-600 rounded hover:bg-red-200 transition-colors"
                          title="Delete"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </div>
                    
                    <div className="text-sm space-y-2">
                      <p className="text-gray-600">{assignment.description}</p>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          Type: {assignment.type}
                        </span>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          <FaCalendarAlt className="mr-1" />
                          Due: {new Date(assignment.deadline).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AssignmentSection; 
