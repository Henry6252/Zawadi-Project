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
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchTeachers = async () => {
      setIsLoading(true);
      try {
        const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/teachers`);
        setTeacherNames(response.data);
      } catch (error) {
        console.error('Error fetching teachers:', error);
        toast.error('Failed to fetch teachers. Please try again later.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchTeachers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const reportData = {
      teacherName,
      arrivalTime,
      departureTime,
      session,
      status: getStatus(arrivalTime),
    };

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_REACT_APP_API_URL}/api/reporting-time`, 
        reportData
      );
      toast.success('Report submitted successfully!');
      console.log('Report Submitted:', response.data);
      // Reset form fields after successful submission
      setTeacherName('');
      setArrivalTime('');
      setDepartureTime('');
      setSession('');
    } catch (error) {
      console.error('Error submitting report:', error);
      toast.error('Failed to submit report. Please check your data and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const getStatus = (time) => {
    if (time >= '08:00') return 'Late';
    if (time >= '07:30' && time < '08:00') return 'On Time';
    return 'Early';
  };

  const StatusBadge = ({ time }) => {
    const status = getStatus(time);
    const bgColor = status === 'Late' ? 'bg-red-100 text-red-800' : 
                   status === 'On Time' ? 'bg-green-100 text-green-800' : 
                   'bg-blue-100 text-blue-800';
    
    return time ? (
      <span className={`text-xs font-medium mr-2 px-2.5 py-0.5 rounded ${bgColor}`}>
        {status}
      </span>
    ) : null;
  };

  return (
    <div className="flex flex-col items-center p-6 bg-gray-50 min-h-screen">
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} />
      
      <div className="w-full max-w-lg bg-white shadow-lg rounded-xl overflow-hidden">
        <div className="bg-blue-600 p-4">
          <h2 className="text-2xl font-bold text-white text-center">Teacher Attendance System</h2>
          <p className="text-blue-100 text-center text-sm mt-1">Record teacher arrival and departure times</p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Select Teacher */}
          <div className="form-group">
            <label className="block mb-2 text-sm font-medium text-gray-700">Teacher Name</label>
            <select
              value={teacherName}
              onChange={(e) => setTeacherName(e.target.value)}
              required
              className="w-full p-3 bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500"
              disabled={isLoading || teacherNames.length === 0}
            >
              <option value="" disabled>
                {isLoading ? 'Loading teachers...' : 'Select Teacher'}
              </option>
              {teacherNames.map((teacher, index) => (
                <option key={index} value={teacher.name}>{teacher.name}</option>
              ))}
            </select>
          </div>

          {/* Select Session */}
          <div className="form-group">
            <label className="block mb-2 text-sm font-medium text-gray-700">Session</label>
            <div className="flex gap-4">
              <div className="flex items-center">
                <input
                  type="radio"
                  id="morning"
                  name="session"
                  value="Morning"
                  checked={session === 'Morning'}
                  onChange={() => setSession('Morning')}
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500"
                  required
                />
                <label htmlFor="morning" className="ml-2 text-sm font-medium text-gray-900">Morning</label>
              </div>
              <div className="flex items-center">
                <input
                  type="radio"
                  id="evening"
                  name="session"
                  value="Evening"
                  checked={session === 'Evening'}
                  onChange={() => setSession('Evening')}
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500"
                />
                <label htmlFor="evening" className="ml-2 text-sm font-medium text-gray-900">Evening</label>
              </div>
            </div>
          </div>

          {/* Time Inputs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Arrival Time */}
            <div className="form-group">
              <label className="block mb-2 text-sm font-medium text-gray-700">
                Arrival Time
                <StatusBadge time={arrivalTime} />
              </label>
              <input
                type="time"
                value={arrivalTime}
                onChange={(e) => setArrivalTime(e.target.value)}
                required
                className="w-full p-3 bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* Departure Time */}
            <div className="form-group">
              <label className="block mb-2 text-sm font-medium text-gray-700">Departure Time</label>
              <input
                type="time"
                value={departureTime}
                onChange={(e) => setDepartureTime(e.target.value)}
                className="w-full p-3 bg-gray-50 border border-gray-300 text-gray-900 rounded-lg focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-blue-600 text-white py-3 px-4 mt-4 rounded-lg font-medium hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-colors disabled:opacity-70"
          >
            {isLoading ? 'Submitting...' : 'Submit Attendance Report'}
          </button>
        </form>
      </div>
      
      <p className="text-sm text-gray-500 mt-6">
        * Early: Before 7:30 AM | On Time: 7:30-8:00 AM | Late: After 8:00 AM
      </p>
    </div>
  );
};

export default ReportingTime;
