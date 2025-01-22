import React, { useState, useEffect } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';

const ReportingTime = () => {
  const [teacherName, setTeacherName] = useState('');
  const [arrivalTime, setArrivalTime] = useState('');
  const [departureTime, setDepartureTime] = useState('');
  const [session, setSession] = useState('');
  const [teacherNames, setTeacherNames] = useState([]);

  useEffect(() => {
    const fetchTeachers = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/teachers`);
        setTeacherNames(response.data);
      } catch (error) {
        console.error('Error fetching teachers:', error);
        toast.error('Failed to fetch teachers.');
      }
    };

    fetchTeachers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const reportData = {
      teacherName,
      arrivalTime,
      departureTime,
      session,
      status: getStatus(arrivalTime),
    };

    try {
      const response = await axios.post(`${import.meta.env.VITE_REACT_APP_API_URL}/api/reporting-time`, 
       reportData);
      toast.success('Report submitted successfully!');
      console.log('Report Submitted:', response.data);
    } catch (error) {
      console.error('Error submitting report:', error);
      toast.error('Failed to submit report.');
    }
  };

  const getStatus = (time) => {
    if (time >= '08:00') return 'Late';
    if (time >= '07:30' && time < '08:00') return 'On Time';
    return 'Early';
  };

  return (
    <div className="flex flex-col items-center p-6 bg-gray-100 min-h-screen">
      <ToastContainer position="top-center" autoClose={5000} />
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Teacher Reporting Time</h2>
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white shadow-md rounded-lg p-6 space-y-4"
      >
        {/* Select Teacher */}
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700">Select Teacher</label>
          <select
            value={teacherName}
            onChange={(e) => setTeacherName(e.target.value)}
            required
            className="w-full p-2 border rounded-md focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="" disabled>Select Teacher</option>
            {teacherNames.map((teacher, index) => (
              <option key={index} value={teacher.name}>{teacher.name}</option>
            ))}
          </select>
        </div>

        {/* Select Session */}
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700">Select Session</label>
          <select
            value={session}
            onChange={(e) => setSession(e.target.value)}
            required
            className="w-full p-2 border rounded-md focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="" disabled>Select Session</option>
            <option value="Morning">Morning</option>
            <option value="Evening">Evening</option>
          </select>
        </div>

        {/* Arrival Time */}
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700">Arrival Time</label>
          <input
            type="time"
            value={arrivalTime}
            onChange={(e) => setArrivalTime(e.target.value)}
            required
            className="w-full p-2 border rounded-md focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Departure Time */}
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-700">Departure Time</label>
          <input
            type="time"
            value={departureTime}
            onChange={(e) => setDepartureTime(e.target.value)}
            className="w-full p-2 border rounded-md focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600"
        >
          Submit Report
        </button>
      </form>
    </div>
  );
};

export default ReportingTime;
