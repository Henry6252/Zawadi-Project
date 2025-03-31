import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AdminViewReportingTime = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedWeek, setSelectedWeek] = useState(getCurrentWeekRange());
  const [availableWeeks, setAvailableWeeks] = useState([]);

  // Get current week range in format { start: Date, end: Date }
  function getCurrentWeekRange() {
    const now = new Date();
    const dayOfWeek = now.getDay(); // 0 = Sunday, 1 = Monday, etc.
    
    // Calculate the date of Monday (start of week)
    const startDate = new Date(now);
    startDate.setDate(now.getDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1));
    startDate.setHours(0, 0, 0, 0);
    
    // Calculate the date of Sunday (end of week)
    const endDate = new Date(startDate);
    endDate.setDate(startDate.getDate() + 6);
    endDate.setHours(23, 59, 59, 999);
    
    return { start: startDate, end: endDate };
  }

  // Format date range for display
  function formatWeekRange(weekRange) {
    const options = { month: 'short', day: 'numeric' };
    return `${weekRange.start.toLocaleDateString(undefined, options)} - ${weekRange.end.toLocaleDateString(undefined, options)}, ${weekRange.start.getFullYear()}`;
  }

  // Generate list of recent weeks for selection
  function generateAvailableWeeks() {
    const weeks = [];
    const currentWeek = getCurrentWeekRange();
    
    // Add current week and 9 previous weeks
    for (let i = 0; i < 10; i++) {
      const weekStart = new Date(currentWeek.start);
      weekStart.setDate(weekStart.getDate() - (7 * i));
      
      const weekEnd = new Date(weekStart);
      weekEnd.setDate(weekStart.getDate() + 6);
      weekEnd.setHours(23, 59, 59, 999);
      
      weeks.push({ start: weekStart, end: weekEnd });
    }
    
    return weeks;
  }

  // Fetch reports from API
  useEffect(() => {
    setAvailableWeeks(generateAvailableWeeks());
    fetchReports();
  }, []);

  // Re-fetch reports when selected week changes
  useEffect(() => {
    fetchReports();
  }, [selectedWeek]);

  const fetchReports = async () => {
    setLoading(true);
    try {
      // In a real app, you might want to add query parameters for the date range
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/reporting-time`);
      
      // Filter reports to only include those in the selected week
      const filteredReports = response.data.filter(report => {
        const reportDate = new Date(report.createdAt);
        return reportDate >= selectedWeek.start && reportDate <= selectedWeek.end;
      });
      
      // Sort reports by createdAt in descending order
      const sortedReports = filteredReports.sort(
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

  // Helper function to format dates for display
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(undefined, { 
      weekday: 'short', 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  // Helper function to format times for display
  const formatTime = (timeString) => {
    if (!timeString) return 'N/A';
    return timeString;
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

  // Handle week selection change
  const handleWeekChange = (e) => {
    const selectedIndex = e.target.value;
    setSelectedWeek(availableWeeks[selectedIndex]);
  };

  // Calculate status-based styling
  const getStatusStyle = (status) => {
    switch (status.toLowerCase()) {
      case 'on time':
        return 'bg-green-100 text-green-800 font-medium';
      case 'late':
        return 'bg-yellow-100 text-yellow-800 font-medium';
      case 'absent':
        return 'bg-red-100 text-red-800 font-medium';
      default:
        return '';
    }
  };

  const groupedReports = groupReportsByDate();

  return (
    <div className="p-6 max-w-screen-xl mx-auto bg-white rounded-lg shadow-lg">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Teacher Attendance Report</h1>
        <p className="text-gray-600">View and analyze teacher arrival and departure times</p>
      </div>
      
      {/* Week Selection */}
      <div className="mb-8 bg-gray-50 p-4 rounded-lg border border-gray-200">
        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
          <div>
            <label htmlFor="week-select" className="block text-sm font-medium text-gray-700 mb-1">Select Week:</label>
            <select 
              id="week-select"
              className="block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              onChange={handleWeekChange}
              defaultValue={0}
            >
              {availableWeeks.map((week, index) => (
                <option key={index} value={index}>
                  {formatWeekRange(week)}
                </option>
              ))}
            </select>
          </div>
          
          <div className="lg:ml-auto flex items-center">
            <div className="bg-blue-50 text-blue-700 p-2 rounded-md">
              <span className="font-semibold">Current Week: </span>
              {formatWeekRange(selectedWeek)}
            </div>
          </div>
        </div>
      </div>
      
      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block p-4 border border-gray-200 rounded-lg">
            <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
            <p className="mt-2 text-gray-600">Loading report data...</p>
          </div>
        </div>
      ) : error ? (
        <div className="bg-red-50 p-4 rounded-md border border-red-200 text-red-700 text-center">
          <p>{error}</p>
        </div>
      ) : Object.keys(groupedReports).length > 0 ? (
        <>
          {/* Summary panel */}
          <div className="mb-8 grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
              <h3 className="text-lg font-semibold text-blue-800">Total Records</h3>
              <p className="text-3xl font-bold text-blue-600">{reports.length}</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg border border-green-100">
              <h3 className="text-lg font-semibold text-green-800">On Time</h3>
              <p className="text-3xl font-bold text-green-600">
                {reports.filter(r => r.status.toLowerCase() === 'on time').length}
              </p>
            </div>
            <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-100">
              <h3 className="text-lg font-semibold text-yellow-800">Late</h3>
              <p className="text-3xl font-bold text-yellow-600">
                {reports.filter(r => r.status.toLowerCase() === 'late').length}
              </p>
            </div>
            <div className="bg-red-50 p-4 rounded-lg border border-red-100">
              <h3 className="text-lg font-semibold text-red-800">Absent</h3>
              <p className="text-3xl font-bold text-red-600">
                {reports.filter(r => r.status.toLowerCase() === 'absent').length}
              </p>
            </div>
          </div>
          
          {/* Daily reports */}
          {Object.keys(groupedReports).map((dateKey, index) => (
            <div key={index} className="mb-8">
              <div className="flex items-center mb-4">
                <h2 className="text-xl font-semibold text-gray-800">{formatDate(groupedReports[dateKey][0].createdAt)}</h2>
                <span className="ml-3 bg-gray-100 text-gray-700 py-1 px-3 text-sm rounded-full">
                  {groupedReports[dateKey].length} records
                </span>
              </div>
              
              <div className="overflow-x-auto">
                <table className="min-w-full bg-white border border-gray-200 rounded-lg overflow-hidden">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="py-3 px-6 text-left text-gray-700 font-semibold">Teacher Name</th>
                      <th className="py-3 px-6 text-left text-gray-700 font-semibold">Arrival Time</th>
                      <th className="py-3 px-6 text-left text-gray-700 font-semibold">Departure Time</th>
                      <th className="py-3 px-6 text-left text-gray-700 font-semibold">Session</th>
                      <th className="py-3 px-6 text-left text-gray-700 font-semibold">Status</th>
                      <th className="py-3 px-6 text-left text-gray-700 font-semibold">Time Recorded</th>
                    </tr>
                  </thead>
                  <tbody>
                    {groupedReports[dateKey].map((report, reportIndex) => (
                      <tr 
                        key={reportIndex} 
                        className={`${reportIndex % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-blue-50 transition-colors`}
                      >
                        <td className="py-3 px-6 border-b border-gray-200 font-medium">{report.teacherName}</td>
                        <td className="py-3 px-6 border-b border-gray-200">{formatTime(report.arrivalTime)}</td>
                        <td className="py-3 px-6 border-b border-gray-200">{formatTime(report.departureTime)}</td>
                        <td className="py-3 px-6 border-b border-gray-200">{report.session}</td>
                        <td className="py-3 px-6 border-b border-gray-200">
                          <span className={`py-1 px-2 rounded-full text-sm ${getStatusStyle(report.status)}`}>
                            {report.status}
                          </span>
                        </td>
                        <td className="py-3 px-6 border-b border-gray-200 text-gray-500 text-sm">
                          {new Date(report.createdAt).toLocaleTimeString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </>
      ) : (
        <div className="text-center py-16 bg-gray-50 rounded-lg border border-gray-200">
          <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <h3 className="mt-2 text-lg font-medium text-gray-900">No data available</h3>
          <p className="mt-1 text-gray-500">No attendance records found for the selected week.</p>
        </div>
      )}
    </div>
  );
};

export default AdminViewReportingTime;