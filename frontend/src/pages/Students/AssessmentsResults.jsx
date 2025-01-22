import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AssessmentsResults = () => {
  const [activeTab, setActiveTab] = useState('summative'); // Default to Summative results
  const [results, setResults] = useState([]);
  const [selectedResult, setSelectedResult] = useState(null); // State to track the selected assessment

  useEffect(() => {
    // Fetch results based on the active tab
    const fetchResults = async () => {
      const url =
        activeTab === 'summative'
          ? `${import.meta.env.VITE_REACT_APP_API_URL}/api/summative-teacher-assessments`
          : `${import.meta.env.VITE_REACT_APP_API_URL}/api/formative-teacher-assessments`;

      try {
        const response = await axios.get(url);
        setResults(response.data);
      } catch (error) {
        console.error('Error fetching results:', error);
      }
    };

    fetchResults();
  }, [activeTab]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  const handleRowClick = (result) => {
    setSelectedResult(result); // Set the selected assessment
  };

  const handleClose = () => {
    setSelectedResult(null); // Close the details card
  };

  return (
    <div className="p-6 bg-gray-100 rounded-lg lg:pl-36">
      {/* Section Title */}
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Assessment Results</h2>

      {/* Button Group */}
      <div className="flex mb-6">
        <button
          className={`px-4 py-2 mr-2 rounded-lg font-medium transition-colors ${
            activeTab === 'summative'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
          }`}
          onClick={() => handleTabChange('summative')}
        >
          Summative Results
        </button>
        <button
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            activeTab === 'formative'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
          }`}
          onClick={() => handleTabChange('formative')}
        >
          Formative Results
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300 bg-white">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="px-4 py-2 text-left">Title</th>
              <th className="px-4 py-2 text-left">Description</th>
              <th className="px-4 py-2 text-left">Subject</th>
              <th className="px-4 py-2 text-left">Date</th>
              <th className="px-4 py-2 text-left">Duration</th>
              <th className="px-4 py-2 text-left">Total Marks</th>
              <th className="px-4 py-2 text-left">Obtained Marks</th>
              <th className="px-4 py-2 text-left">Assessment Type</th>
              <th className="px-4 py-2 text-left">Learning Outcomes</th>
              <th className="px-4 py-2 text-left">Weightage</th>
              <th className="px-4 py-2 text-left">Rubric</th>
            </tr>
          </thead>
          <tbody>
            {results.map((result) => (
              <tr
                key={result.id}
                className="border-b hover:bg-gray-50 cursor-pointer"
                onClick={() => handleRowClick(result)}
              >
                <td className="px-4 py-2">{result.title || 'N/A'}</td>
                <td className="px-4 py-2">{result.description || 'N/A'}</td>
                <td className="px-4 py-2">{result.subject || 'N/A'}</td>
                <td className="px-4 py-2">{new Date(result.dueDate).toLocaleDateString()}</td>
                <td className="px-4 py-2">{result.duration || 'N/A'}</td>
                <td className="px-4 py-2">{result.totalMarks || 'N/A'}</td>
                <td className="px-4 py-2">{result.obtainedMarks || 'N/A'}</td>
                <td className="px-4 py-2">{result.assessmentType || 'N/A'}</td>
                <td className="px-4 py-2">{result.learningOutcomes || 'N/A'}</td>
                <td className="px-4 py-2">{result.weightage || 'N/A'}</td>
                <td className="px-4 py-2">{result.rubric || 'N/A'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Details Card */}
      {selectedResult && (
        <div className="fixed top-0 left-0 w-full h-full bg-gray-800 bg-opacity-50 flex items-center justify-center">
          <div className="bg-white rounded-lg shadow-lg p-6 relative w-1/2">
            <button
              className="absolute top-2 right-2 text-gray-600 hover:text-gray-800"
              onClick={handleClose}
            >
              X
            </button>
            <h3 className="text-xl font-bold mb-4">{selectedResult.title}</h3>
            <p><strong>Description:</strong> {selectedResult.description}</p>
            <p><strong>Subject:</strong> {selectedResult.subject}</p>
            <p><strong>Date:</strong> {new Date(selectedResult.dueDate).toLocaleDateString()}</p>
            <p><strong>Duration:</strong> {selectedResult.duration}</p>
            <p><strong>Total Marks:</strong> {selectedResult.totalMarks}</p>
            <p><strong>Obtained Marks:</strong> {selectedResult.obtainedMarks}</p>
            <p><strong>Assessment Type:</strong> {selectedResult.assessmentType}</p>
            <p><strong>Learning Outcomes:</strong> {selectedResult.learningOutcomes}</p>
            <p><strong>Weightage:</strong> {selectedResult.weightage}</p>
            <p><strong>Rubric:</strong> {selectedResult.rubric}</p>
            <button
              className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              onClick={handleClose}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AssessmentsResults;
