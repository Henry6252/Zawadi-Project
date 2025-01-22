import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AdminViewReportingTime = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch reports from API
  useEffect(() => {
    const fetchReports = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/reporting-time`);
        
        // Sort reports by createdAt in descending order
        const sortedReports = response.data.sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );
        setReports(sortedReports);
      } catch (error) {
        setError('Failed to fetch reports.');
        console.error('Error fetching reports:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, []);

  // Helper function to format dates and determine labels (Today, Yesterday, etc.)
  const formatDateHeader = (date) => {
    const today = new Date();
    const reportDate = new Date(date);
    
    const dayDifference = Math.floor(
      (today - reportDate) / (1000 * 60 * 60 * 24)
    );

    if (dayDifference === 0) {
      return `Today is ${reportDate.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'numeric', day: 'numeric' })}`;
    } else if (dayDifference === 1) {
      return `Yesterday on ${reportDate.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'numeric', day: 'numeric' })}`;
    } else {
      return `On ${reportDate.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'numeric', day: 'numeric' })}`;
    }
  };

  // Group reports by date
  const groupReportsByDate = () => {
    return reports.reduce((grouped, report) => {
      const dateKey = new Date(report.createdAt).toLocaleDateString();
      if (!grouped[dateKey]) {
        grouped[dateKey] = [];
      }
      grouped[dateKey].push(report);
      return grouped;
    }, {});
  };

  if (loading) {
    return <p className="text-center text-gray-500 text-lg mt-8">Loading...</p>;
  }

  if (error) {
    return <p className="text-center text-red-500 text-lg mt-8">{error}</p>;
  }

  const groupedReports = groupReportsByDate();

  return (
    <div className="p-4 max-w-screen-xl mx-auto bg-gray-50 rounded-lg shadow-md lg:pl-36">
      <h1 className="text-center text-3xl font-bold text-gray-800 mb-8">Teacher Arrival Times</h1>
      {Object.keys(groupedReports).length > 0 ? (
        Object.keys(groupedReports).map((dateKey, index) => (
          <div key={index}>
            <h2 className="mt-8 text-xl font-semibold text-gray-700">{formatDateHeader(groupedReports[dateKey][0].createdAt)}</h2>
            <table className="min-w-full mt-4 table-auto border-collapse">
              <thead className="bg-blue-500">
                <tr>
                  <th className="py-3 px-6 text-left text-white font-bold">Teacher Name</th>
                  <th className="py-3 px-6 text-left text-white font-bold">Arrival Time</th>
                  <th className="py-3 px-6 text-left text-white font-bold">Departure Time</th>
                  <th className="py-3 px-6 text-left text-white font-bold">Session</th>
                  <th className="py-3 px-6 text-left text-white font-bold">Status</th>
                  <th className="py-3 px-6 text-left text-white font-bold">Date</th>
                </tr>
              </thead>
              <tbody>
                {groupedReports[dateKey].map((report, index) => (
                  <tr key={index} className={`${index % 2 === 0 ? 'bg-gray-100' : ''}`}>
                    <td className="py-3 px-6 border">{report.teacherName}</td>
                    <td className="py-3 px-6 border">{report.arrivalTime}</td>
                    <td className="py-3 px-6 border">{report.departureTime || 'N/A'}</td>
                    <td className="py-3 px-6 border">{report.session}</td>
                    <td className="py-3 px-6 border">{report.status}</td>
                    <td className="py-3 px-6 border">{new Date(report.createdAt).toLocaleTimeString()}</td> {/* Show Time */}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))
      ) : (
        <p className="text-center text-gray-500 text-lg mt-8">No reports available.</p>
      )}
    </div>
  );
};

export default AdminViewReportingTime;
