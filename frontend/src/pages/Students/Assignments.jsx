import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FaBook, FaFilter, FaSearch, FaGraduationCap } from 'react-icons/fa';

const StudentAssignments = () => {
  const [assignments, setAssignments] = useState([]);
  const [filteredAssignments, setFilteredAssignments] = useState([]);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [activeGrade, setActiveGrade] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchAssignments();
  }, []);

  useEffect(() => {
    // Filter assignments when search term or active grade changes
    let filtered = assignments;
    
    if (activeGrade) {
      filtered = filtered.filter(assignment => assignment.gradeName === activeGrade);
    }
    
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(assignment => 
        assignment.title.toLowerCase().includes(term) || 
        assignment.description.toLowerCase().includes(term) ||
        assignment.type.toLowerCase().includes(term)
      );
    }
    
    setFilteredAssignments(filtered);
  }, [searchTerm, activeGrade, assignments]);

  const fetchAssignments = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/assignments`);
      const data = response.data.map((assignment) => ({
        ...assignment,
        gradeName: `Grade ${assignment.grade}`,
      }));
      setAssignments(data);
      setFilteredAssignments(data);
      setError(null);
    } catch (error) {
      console.error("Error fetching assignments:", error);
      setError("Failed to load assignments. Please try again later.");
      toast.error("Failed to load assignments", {
        position: "top-center",
        autoClose: 2000
      });
    } finally {
      setLoading(false);
    }
  };

  const handleGradeFilter = (gradeName) => {
    setActiveGrade(gradeName);
  };

  const handleSelectAssignment = (assignment) => {
    setSelectedAssignment(assignment);
  };

  const closeAssignmentModal = () => {
    setSelectedAssignment(null);
  };

  const uniqueGrades = [
    ...new Set(assignments.map((assignment) => assignment.gradeName)),
  ].sort();

  const getAssignmentTypeStyles = (type) => {
    switch(type) {
      case "Essay":
        return "bg-green-100 text-green-800";
      case "Project":
        return "bg-purple-100 text-purple-800";
      case "Quiz":
        return "bg-blue-100 text-blue-800";
      case "Exam":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className={`flex min-h-screen ${sidebarOpen ? 'lg:pl-36' : ''} transition-all duration-300`}>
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
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 flex items-center">
            <FaGraduationCap className="mr-2 text-blue-600" />
            Student Assignments
          </h1>
          <p className="text-gray-600 mt-1">View and complete your assignments</p>
        </div>
        
        <div className="flex flex-col md:flex-row gap-6">
          {/* Sidebar with Grade Filters */}
          <aside className="md:w-64 bg-white rounded-xl shadow-md p-4 h-fit">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-lg flex items-center">
                <FaFilter className="mr-2 text-blue-600 text-sm" />
                Filter Assignments
              </h2>
            </div>
            
            {/* Search input */}
            <div className="relative mb-4">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <FaSearch className="text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search assignments..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
              />
            </div>
            
            <h3 className="text-sm font-medium text-gray-700 mb-2">Grade Level</h3>
            <div className="space-y-2">
              <button
                className={`w-full px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  !activeGrade 
                    ? "bg-blue-600 text-white" 
                    : "bg-gray-100 hover:bg-gray-200 text-gray-800"
                }`}
                onClick={() => handleGradeFilter(null)}
              >
                All Grades
              </button>
              {uniqueGrades.map((gradeName) => (
                <button
                  key={gradeName}
                  className={`w-full px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    activeGrade === gradeName
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 hover:bg-gray-200 text-gray-800"
                  }`}
                  onClick={() => handleGradeFilter(gradeName)}
                >
                  {gradeName}
                </button>
              ))}
            </div>
          </aside>

          {/* Main Content Area */}
          <main className="md:flex-1">
            {loading ? (
              <div className="bg-white rounded-xl shadow-md p-6 flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-blue-500"></div>
              </div>
            ) : error ? (
              <div className="bg-white rounded-xl shadow-md p-6">
                <div className="bg-red-100 text-red-800 p-4 rounded-lg text-sm">
                  {error}
                </div>
              </div>
            ) : filteredAssignments.length === 0 ? (
              <div className="bg-white rounded-xl shadow-md p-8 text-center">
                <div className="text-gray-400 text-4xl mb-3">
                  <FaBook className="mx-auto" />
                </div>
                <p className="text-gray-600 mb-2">No assignments found</p>
                <p className="text-gray-500 text-sm">
                  {searchTerm || activeGrade 
                    ? "Try adjusting your filters or search term" 
                    : "You don't have any assignments assigned yet"}
                </p>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-md p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="font-semibold text-lg flex items-center">
                    <FaBook className="mr-2 text-blue-600" />
                    {activeGrade ? activeGrade : "All"} Assignments ({filteredAssignments.length})
                  </h2>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredAssignments.map((assignment) => (
                    <div
                      key={assignment.id}
                      className="bg-gray-50 rounded-lg p-4 border border-gray-200 hover:shadow-md transition-shadow"
                    >
                      <div className="flex justify-between items-start mb-3">
                        <span
                          className={`px-2.5 py-1 text-xs font-semibold rounded-full ${getAssignmentTypeStyles(assignment.type)}`}
                        >
                          {assignment.type}
                        </span>
                        <span className="text-xs text-gray-500">{assignment.gradeName}</span>
                      </div>
                      <h2 className="text-base font-semibold mb-2 line-clamp-1">{assignment.title}</h2>
                      <p className="text-gray-700 text-sm mb-4 line-clamp-2">{assignment.description}</p>
                      
                      {assignment.dueDate && (
                        <p className="text-xs text-gray-600 mb-3">
                          <span className="font-medium">Due:</span> {assignment.dueDate}
                        </p>
                      )}
                      
                      <div className="flex justify-end">
                        <button
                          className="bg-blue-600 hover:bg-blue-700 text-white py-1.5 px-3 rounded-md text-sm font-medium transition-colors"
                          onClick={() => handleSelectAssignment(assignment)}
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </main>
        </div>

        {/* Assignment Detail Modal */}
        {selectedAssignment && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-4 z-50" onClick={closeAssignmentModal}>
            <div 
              className="bg-white rounded-lg shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto" 
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-5">
                <div className="mb-4 flex justify-between items-start">
                  <span
                    className={`px-2.5 py-1 text-xs font-semibold rounded-full ${getAssignmentTypeStyles(selectedAssignment.type)}`}
                  >
                    {selectedAssignment.type}
                  </span>
                  <span className="text-xs text-gray-500">{selectedAssignment.gradeName}</span>
                </div>
                <h2 className="text-xl font-bold mb-3">{selectedAssignment.title}</h2>
                <p className="text-gray-700 mb-5 text-sm">{selectedAssignment.description}</p>
                
                <div className="border-t pt-4 space-y-2 text-sm text-gray-600">
                  <p><span className="font-medium">Due Date:</span> {selectedAssignment.dueDate || "Not specified"}</p>
                  <p><span className="font-medium">Points:</span> {selectedAssignment.points || "Not specified"}</p>
                  {selectedAssignment.submissionType && (
                    <p><span className="font-medium">Submission Type:</span> {selectedAssignment.submissionType}</p>
                  )}
                </div>
                
                <div className="mt-6 flex justify-end space-x-3">
                  <button
                    className="bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 px-4 rounded-md text-sm font-medium transition-colors"
                    onClick={closeAssignmentModal}
                  >
                    Close
                  </button>
                  <button
                    className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md text-sm font-medium transition-colors"
                  >
                    Start Assignment
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentAssignments;
