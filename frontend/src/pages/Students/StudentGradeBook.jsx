import React, { useState, useEffect } from 'react';  
import { useNavigate } from 'react-router-dom'; // Import useNavigate for navigation
import axios from 'axios'; // Import axios for API requests

const StudentGradeBook = () => {
  const [selectedReport, setSelectedReport] = useState(''); // State to track selected report
  const [reportData, setReportData] = useState(null); // State to store fetched report data
  const navigate = useNavigate(); // Initialize navigate hook

  const handleSelectReport = async (e) => {
    const selectedValue = e.target.value;
    setSelectedReport(selectedValue);

    // If "Yearly Report" is selected, navigate to /student/yearly-gradebook
    if (selectedValue === 'Yearly') {
      navigate('/student/yearly-gradebook');
      return; // Stop further execution if Yearly Report is selected
    }

    // Fetch the data from the backend for other reports
    if (selectedValue) {
      try {
        const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/termly-gradebook-reports`);
        const report = response.data.find((report) => report.term.toLowerCase() === selectedValue.toLowerCase());
        setReportData(report || null);
      } catch (error) {
        console.error("Error fetching report data:", error);
        setReportData(null); // In case of error, set report data to null
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-lg">
        {/* Report Selector */}
        <div className="mb-6 text-center">
          <label className="block text-lg font-semibold text-gray-700 mb-2" htmlFor="report-select">
            Choose Report
          </label>
          <select
            id="report-select"
            className="p-2 border border-gray-300 rounded-lg"
            value={selectedReport}
            onChange={handleSelectReport}
          >
            <option value="">Select a Report</option>
            <option value="Term 1">Term 1 Report</option>
            <option value="Term 2">Term 2 Report (Not Available)</option>
            <option value="Term 3">Term 3 Report (Not Available)</option>
            <option value="Yearly">Yearly Report</option>
          </select>
        </div>

        {/* Display Term Report */}
        {selectedReport && reportData ? (
          <>
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-800">{reportData.studentId ? `Student ${reportData.studentId}` : 'Unknown Student'}</h1>
              <p className="text-lg text-gray-600">{reportData.classId ? `Class ID: ${reportData.classId}` : 'Class Not Available'}</p>
              <h2 className="text-xl font-semibold text-gray-700 mt-4">{reportData.term || 'Term Not Available'}</h2>
            </div>

            {/* Attendance */}
            <div className="mb-6">
              <h2 className="text-2xl font-semibold text-gray-700 mb-4">Attendance</h2>
              <p>Days Present: {reportData.attendance ? JSON.parse(reportData.attendance).daysPresent : 'N/A'}</p>
              <p>Days Absent: {reportData.attendance ? JSON.parse(reportData.attendance).daysAbsent : 'N/A'}</p>
              <p>Attendance Percentage: {reportData.attendance ? JSON.parse(reportData.attendance).attendancePercentage : 'N/A'}</p>
            </div>

            {/* Extracurricular Activities */}
            <div className="mb-6">
              <h2 className="text-2xl font-semibold text-gray-700 mb-4">Extracurricular Activities</h2>
              <ul className="list-disc ml-6">
                {reportData.extracurricularActivities ? JSON.parse(reportData.extracurricularActivities).map((activity, index) => (
                  <li key={index} className="text-gray-800">
                    {activity}
                  </li>
                )) : <li className="text-gray-800">No extracurricular activities</li>}
              </ul>
            </div>

            {/* Behavior and Growth */}
            <div className="mb-6">
              <h2 className="text-2xl font-semibold text-gray-700 mb-4">Behavior and Personal Growth</h2>
              <p>Social Skills: {reportData.behaviorAndGrowth ? JSON.parse(reportData.behaviorAndGrowth).socialSkills : 'N/A'}</p>
              <p>Behavior: {reportData.behaviorAndGrowth ? JSON.parse(reportData.behaviorAndGrowth).behavior : 'N/A'}</p>
            </div>

            {/* Subjects and Competencies */}
            {reportData.subjects && reportData.subjects !== '[]' ? (
              JSON.parse(reportData.subjects).map((subject, index) => (
                <div key={index} className="mb-6">
                  <h2 className="text-2xl font-semibold text-gray-700 mb-4">{subject.name}</h2>
                  <table className="w-full table-auto border-collapse">
                    <thead>
                      <tr>
                        <th className="px-4 py-2 border-b text-left text-sm font-medium text-gray-700">Competency</th>
                        <th className="px-4 py-2 border-b text-left text-sm font-medium text-gray-700">Grade</th>
                        <th className="px-4 py-2 border-b text-left text-sm font-medium text-gray-700">Comments</th>
                      </tr>
                    </thead>
                    <tbody>
                      {subject.competencies && subject.competencies.length > 0 ? (
                        subject.competencies.map((competency, idx) => (
                          <tr key={idx} className="odd:bg-gray-50">
                            <td className="px-4 py-2 border-b text-sm text-gray-800">{competency.area}</td>
                            <td className="px-4 py-2 border-b text-sm text-gray-800">{competency.grade}</td>
                            <td className="px-4 py-2 border-b text-sm text-gray-600">{competency.comment}</td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="3" className="px-4 py-2 border-b text-sm text-gray-800">No competencies available</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              ))
            ) : (
              <p>No subjects available</p>
            )}
          </>
        ) : (
          <p className="text-center text-gray-600 mt-4">No report selected or data unavailable.</p>
        )}
      </div>
    </div>
  );
};

export default StudentGradeBook;

