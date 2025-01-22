// StudentMarksPage.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios'; // Import axios for API calls

const StudentMarksPage = () => {
  const [selectedSubject, setSelectedSubject] = useState('Mathematics');
  const [assessments, setAssessments] = useState([]);
  const [feedback, setFeedback] = useState(''); // Feedback data
  const studentId = 16; // Replace with the actual student ID
  const schoolId = 6; // Replace with the actual school ID

  // Fetch assessments and feedback from the backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('token'); // Retrieve token from local storage
        const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/allassessments`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setAssessments(response.data || []); // Update based on the structure of the response
      } catch (error) {
        console.error('Error fetching assessments:', error);
      }
    };

    fetchData();
  }, [schoolId, studentId]);

  const handleSubjectChange = (e) => {
    setSelectedSubject(e.target.value);
  };

  return (
    <div className="p-5 max-w-4xl mx-auto">
      <h2 className="text-center text-2xl font-bold mb-6">John Doe - Grade 1</h2>
      <select
        value={selectedSubject}
        onChange={handleSubjectChange}
        className="w-full p-3 mb-5 border border-gray-300 rounded-lg"
      >
        <option>Mathematics</option>
        <option>English</option>
        <option>Science</option>
      </select>

      <table className="w-full border-collapse border border-gray-300 mb-5">
        <thead>
          <tr>
            <th className="p-3 border border-gray-300">Assessment Date</th>
            <th className="p-3 border border-gray-300">Assessment Type</th>
            <th className="p-3 border border-gray-300">Overall Rubric</th>
            <th className="p-3 border border-gray-300">View Details</th>
          </tr>
        </thead>
        <tbody>
          {assessments.length > 0 ? (
            assessments.map((assessment, index) => (
              <tr key={index}>
                <td className="p-3 border border-gray-300">{assessment.date}</td>
                <td className="p-3 border border-gray-300">{assessment.type}</td>
                <td className="p-3 border border-gray-300">{assessment.rubric_level || 'N/A'}</td>
                <td className="p-3 border border-gray-300">
                  <button className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
                    View
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td className="p-3 border border-gray-300 text-center" colSpan="4">
                No assessments found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      <div className="mt-5 p-4 border border-gray-300 rounded-lg">
        <h3 className="font-bold mb-2">Teacher Feedback</h3>
        <p>{feedback || 'No feedback available'}</p>
      </div>

      <button className="mt-5 px-5 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
        Download Report
      </button>
    </div>
  );
};

export default StudentMarksPage;