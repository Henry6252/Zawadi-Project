import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaCheck, FaTimes, FaSpinner } from 'react-icons/fa';

const Attendance = () => {
  const [attendanceData, setAttendanceData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAttendanceData = async () => {
      const token = localStorage.getItem('token'); // Assuming token is stored in localStorage
      if (!token) {
        console.error('No token found, redirecting to login...');
        return;
      }

      try {
        const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/attendance`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setAttendanceData(response.data);
      } catch (error) {
        console.error('Failed to fetch attendance data', error?.response?.data || error.message);
        if (error.response?.status === 401) {
          console.error('Unauthorized. Clearing token and redirecting to login...');
          localStorage.removeItem('token'); // Clear invalid token
        }
      } finally {
        setLoading(false);
      }
    };

    fetchAttendanceData();
  }, []);

  const getDayFromDate = (dateString) => {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const date = new Date(dateString);
    return days[date.getDay()];
  };

  const groupedData = attendanceData.reduce((acc, entry) => {
    const { student_name } = entry;
    if (!acc[student_name]) {
      acc[student_name] = [];
    }
    acc[student_name].push(entry);
    return acc;
  }, {});

  return (
    <div className="p-6 bg-gray-100 min-h-screen flex flex-col items-center">
      {/* Help Section */}
      <div className="mb-4 self-start bg-white p-4 rounded shadow-md lg:pl-24 lg:ml-16">
        <h4 className="text-sm font-semibold mb-2">Help</h4>
        <p className="text-xs">
          <FaTimes className="inline text-red-500" /> - Absent / Absent with apology
        </p>
        <p className="text-xs">
          <FaCheck className="inline text-green-500" /> - Present
        </p>
      </div>

      {/* Header */}
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Attendance</h2>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <FaSpinner className="animate-spin text-gray-500" size={32} />
        </div>
      ) : (
        Object.keys(groupedData).map((studentName, index) => (
          <div
            key={index}
            className="w-full max-w-4xl bg-white shadow-md rounded-lg overflow-hidden mb-6"
          >
            <h3 className="bg-blue-500 text-white text-lg font-semibold px-4 py-2">
              Student: {studentName}
            </h3>
            <div className="overflow-x-auto">
              <table className="min-w-full text-left border-collapse">
                <thead className="bg-blue-600 text-white">
                  <tr>
                    <th className="px-4 py-2">Date</th>
                    <th className="px-4 py-2">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {groupedData[studentName].map((entry) => (
                    <tr
                      key={entry.id}
                      className="even:bg-gray-100 hover:bg-gray-200 transition-colors"
                    >
                      <td className="px-4 py-2">
                        {entry.attendance_date} ({getDayFromDate(entry.attendance_date)})
                      </td>
                      <td className="px-4 py-2">
                        {entry.status === 'Present' ? (
                          <FaCheck className="text-green-500" />
                        ) : (
                          <FaTimes className="text-red-500" />
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Attendance;
