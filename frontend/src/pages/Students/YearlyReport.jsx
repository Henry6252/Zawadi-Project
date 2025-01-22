import React, { useEffect, useState } from 'react';
import axios from 'axios';

const YearlyGradeBook = () => {
  const [studentData, setStudentData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGradeData = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/gradebook/`);
        const gradeData = response.data;

        const transformedData = {
          name: 'Student Name', // Placeholder or fetched student name
          gradeLevel: 'Grade Level', // Placeholder or fetched grade level
          subjects: [],
          performanceSummary: '', // Placeholder for performance summary
        };

        const subjectsMap = {};
        let summarySet = false;

        gradeData.forEach((entry) => {
          const { subjectName, competencyArea, grade, comment, createdAt, performanceSummary } = entry;

          // Set performance summary (if not already set)
          if (!summarySet && performanceSummary) {
            transformedData.performanceSummary = performanceSummary;
            summarySet = true;
          }

          // Organize data by subject
          if (!subjectsMap[subjectName]) {
            subjectsMap[subjectName] = {
              name: subjectName || 'Unknown Subject',
              competencies: [],
            };
          }

          subjectsMap[subjectName].competencies.push({
            area: competencyArea || '',
            grade: grade || '',
            type: 'Formative',
            date: createdAt ? new Date(createdAt).toLocaleDateString() : '',
            comment: comment || '',
          });
        });

        transformedData.subjects = Object.values(subjectsMap);

        setStudentData(transformedData);
      } catch (error) {
        console.error('Error fetching grade data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchGradeData();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!studentData) {
    return <div>No data available</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-lg">
        {/* Student Information */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">{studentData.name}</h1>
          <p className="text-lg text-gray-600">{studentData.gradeLevel}</p>
        </div>

        {/* Gradebook */}
        {studentData.subjects.map((subject, index) => (
          <div key={index} className="mb-6">
            <h2 className="text-2xl font-semibold text-gray-700 mb-4">{subject.name}</h2>
            <table className="w-full table-auto border-collapse">
              <thead>
                <tr>
                  <th className="px-4 py-2 border-b text-left text-sm font-medium text-gray-700">Competency</th>
                  <th className="px-4 py-2 border-b text-left text-sm font-medium text-gray-700">Grade</th>
                  <th className="px-4 py-2 border-b text-left text-sm font-medium text-gray-700">Assessment Type</th>
                  <th className="px-4 py-2 border-b text-left text-sm font-medium text-gray-700">Date</th>
                  <th className="px-4 py-2 border-b text-left text-sm font-medium text-gray-700">Comments</th>
                </tr>
              </thead>
              <tbody>
                {subject.competencies.map((competency, idx) => (
                  <tr key={idx} className="odd:bg-gray-50">
                    <td className="px-4 py-2 border-b text-sm text-gray-800">{competency.area}</td>
                    <td className="px-4 py-2 border-b text-sm text-gray-800">{competency.grade}</td>
                    <td className="px-4 py-2 border-b text-sm text-gray-800">{competency.type}</td>
                    <td className="px-4 py-2 border-b text-sm text-gray-800">{competency.date}</td>
                    <td className="px-4 py-2 border-b text-sm text-gray-600">{competency.comment}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}

        {/* Overall Summary */}
        <div className="mt-8 bg-gray-200 p-4 rounded-lg text-center">
          <h3 className="text-2xl font-semibold text-gray-800">Overall Performance</h3>
          <p className="text-lg text-gray-700 mt-2">
            {studentData.performanceSummary || 'No performance summary available at the moment.'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default YearlyGradeBook;
