import React, { useState, useEffect } from "react";
import axios from "axios";

const StudentAssignments = () => {
  const [assignments, setAssignments] = useState([]);
  const [filteredAssignments, setFilteredAssignments] = useState([]);
  const [selectedAssignment, setSelectedAssignment] = useState(null); // New state for modal
  const [activeGrade, setActiveGrade] = useState(null);

  useEffect(() => {
    fetchAssignments();
  }, []);

  const fetchAssignments = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/assignments`);
      const data = response.data.map((assignment) => ({
        ...assignment,
        gradeName: `Grade ${assignment.grade}`,
      }));
      setAssignments(data);
      setFilteredAssignments(data);
    } catch (error) {
      console.error("Error fetching assignments:", error);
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
    setSelectedAssignment(assignment); // Set selected assignment for modal
  };

  const closeAssignmentModal = () => {
    setSelectedAssignment(null); // Close modal
  };

  const uniqueGrades = [
    ...new Set(assignments.map((assignment) => assignment.gradeName)),
  ];

  return (
    <div className="flex flex-col lg:flex-row p-4 lg:pl-20">
      {/* Grade Filter */}
      <div className="mb-4 lg:mb-0 lg:w-1/4 flex lg:flex-col lg:space-y-2">
        <button
          className={`p-2 border rounded-lg text-sm font-medium ${
            !activeGrade ? "bg-blue-600 text-white" : "bg-gray-200"
          }`}
          onClick={() => handleGradeFilter(null)}
        >
          All Grades
        </button>
        {uniqueGrades.map((gradeName) => (
          <button
            key={gradeName}
            className={`p-2 border rounded-lg text-sm font-medium ${
              activeGrade === gradeName
                ? "bg-blue-600 text-white"
                : "bg-gray-200"
            }`}
            onClick={() => handleGradeFilter(gradeName)}
          >
            {gradeName}
          </button>
        ))}
      </div>

      {/* Assignments Section */}
      <div className="flex-1 space-y-4">
        <h1 className="text-xl font-bold">Assignments</h1>
        {filteredAssignments.map((assignment) => (
          <div
            key={assignment.id}
            className="p-4 border rounded-lg bg-white shadow-md"
          >
            <span
              className={`px-2 py-1 text-xs font-semibold rounded ${
                assignment.type === "Essay"
                  ? "bg-green-100 text-green-800"
                  : "bg-purple-100 text-purple-800"
              }`}
            >
              {assignment.type}
            </span>
            <h2 className="mt-2 text-lg font-semibold">{assignment.title}</h2>
            <p className="text-gray-700">{assignment.description}</p>
            <button
              className="mt-4 bg-blue-500 text-white py-2 px-4 rounded-lg"
              onClick={() => handleSelectAssignment(assignment)}
            >
              View Details
            </button>
          </div>
        ))}
      </div>

      {/* Assignment Modal */}
      {selectedAssignment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-11/12 max-w-lg relative">
            <button
              className="absolute top-2 right-2 text-red-600 text-lg font-bold"
              onClick={closeAssignmentModal}
            >
              X
            </button>
            <h2 className="text-xl font-bold mb-4">{selectedAssignment.title}</h2>
            <p className="mb-4 text-gray-700">{selectedAssignment.description}</p>
            <span
              className={`px-2 py-1 text-xs font-semibold rounded ${
                selectedAssignment.type === "Essay"
                  ? "bg-green-100 text-green-800"
                  : "bg-purple-100 text-purple-800"
              }`}
            >
              {selectedAssignment.type}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentAssignments;
