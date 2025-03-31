import React, { useState, useEffect } from "react";
import axios from "axios";

const StudentAssignments = () => {
  const [assignments, setAssignments] = useState([]);
  const [filteredAssignments, setFilteredAssignments] = useState([]);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [activeGrade, setActiveGrade] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchAssignments();
  }, []);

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
    } finally {
      setLoading(false);
    }
  };

  const handleGradeFilter = (gradeName) => {
    setActiveGrade(gradeName);
    setFilteredAssignments(
      gradeName
        ? assignments.filter((assignment) => assignment.gradeName === gradeName)
        : assignments
    );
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
    <div className="container mx-auto p-4 max-w-6xl">
      <h1 className="text-2xl font-bold mb-6 text-center lg:text-left">Student Assignments</h1>
      
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar with Grade Filters */}
        <aside className="lg:w-1/4">
          <div className="bg-white rounded-lg shadow p-4 mb-6">
            <h2 className="font-semibold text-lg mb-3">Filter by Grade</h2>
            <div className="flex flex-wrap lg:flex-col gap-2">
              <button
                className={`px-4 py-2 rounded-md transition-colors text-sm font-medium w-full ${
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
                  className={`px-4 py-2 rounded-md transition-colors text-sm font-medium w-full ${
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
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="lg:w-3/4">
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            </div>
          ) : error ? (
            <div className="bg-red-100 text-red-800 p-4 rounded-lg">
              {error}
            </div>
          ) : filteredAssignments.length === 0 ? (
            <div className="bg-white rounded-lg shadow p-8 text-center">
              <p className="text-gray-600">No assignments found for the selected grade.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredAssignments.map((assignment) => (
                <div
                  key={assignment.id}
                  className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-5 border border-gray-100"
                >
                  <div className="flex justify-between items-start mb-3">
                    <span
                      className={`px-3 py-1 text-xs font-semibold rounded-full ${getAssignmentTypeStyles(assignment.type)}`}
                    >
                      {assignment.type}
                    </span>
                    <span className="text-sm text-gray-500">{assignment.gradeName}</span>
                  </div>
                  <h2 className="text-lg font-semibold mb-2 line-clamp-1">{assignment.title}</h2>
                  <p className="text-gray-700 text-sm mb-4 line-clamp-2">{assignment.description}</p>
                  <div className="flex justify-end">
                    <button
                      className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md text-sm font-medium transition-colors"
                      onClick={() => handleSelectAssignment(assignment)}
                    >
                      View Details
                    </button>
                  </div>
                </div>
              ))}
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
            <div className="p-6">
              <div className="mb-4 flex justify-between items-start">
                <span
                  className={`px-3 py-1 text-xs font-semibold rounded-full ${getAssignmentTypeStyles(selectedAssignment.type)}`}
                >
                  {selectedAssignment.type}
                </span>
                <span className="text-sm text-gray-500">{selectedAssignment.gradeName}</span>
              </div>
              <h2 className="text-xl font-bold mb-3">{selectedAssignment.title}</h2>
              <p className="text-gray-700 mb-6">{selectedAssignment.description}</p>
              
              {/* Additional details could be added here */}
              <div className="border-t pt-4 text-sm text-gray-600">
                <p className="mb-2"><span className="font-medium">Due Date:</span> {selectedAssignment.dueDate || "Not specified"}</p>
                <p><span className="font-medium">Points:</span> {selectedAssignment.points || "Not specified"}</p>
              </div>
              
              <div className="mt-6 flex justify-end">
                <button
                  className="bg-gray-200 hover:bg-gray-300 text-gray-800 mr-2 py-2 px-4 rounded-md text-sm font-medium transition-colors"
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
  );
};

export default StudentAssignments;