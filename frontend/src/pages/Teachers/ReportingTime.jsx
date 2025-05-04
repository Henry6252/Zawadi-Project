import React, { useState, useEffect } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';
import { FaUser, FaClock, FaCalendarCheck } from 'react-icons/fa';

const ReportingTime = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [teacherName, setTeacherName] = useState('');
  const [teacherId, setTeacherId] = useState(''); // Added teacherId state
  const [arrivalTime, setArrivalTime] = useState('');
  const [departureTime, setDepartureTime] = useState('');
  const [session, setSession] = useState('');
  const [teacherNames, setTeacherNames] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    const fetchTeachers = async () => {
      setIsLoading(true);
      try {
        const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/teachers`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        });
        setTeacherNames(response.data);
      } catch (error) {
        console.error('Error fetching teachers:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTeachers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setShowToast(true);

    const reportData = {
      teacherName,
      arrivalTime,
      departureTime: departureTime || null, // Handle empty departure time
      session,
      status: getStatus(arrivalTime),
      teacherId: teacherId || null, // Include teacherId in the request
    };

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_REACT_APP_API_URL}/api/reporting-time`, 
        reportData,
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );
      toast.success('Attendance report submitted successfully!', { 
        autoClose: 2000,
        position: "top-center",
        className: "responsive-toast"
      });
      console.log('Report Submitted:', response.data);
      // Reset form fields after successful submission
      setTeacherName('');
      setTeacherId('');
      setArrivalTime('');
      setDepartureTime('');
      setSession('');
    } catch (error) {
      console.error('Error submitting report:', error);
      toast.error(`Failed to submit attendance report: ${error.response?.data?.error || 'Unknown error'}`, {
        position: "top-center",
        className: "responsive-toast"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const getStatus = (time) => {
    if (!time) return '';
    if (time >= '08:00') return 'Late';
    if (time >= '07:30' && time < '08:00') return 'On Time';
    return 'Early';
  };

  const handleTeacherChange = (e) => {
    const selectedTeacher = teacherNames.find(teacher => teacher.name === e.target.value);
    setTeacherName(e.target.value);
    setTeacherId(selectedTeacher?.id || null);
  };

  const StatusBadge = ({ time }) => {
    const status = getStatus(time);
    const bgColor = status === 'Late' ? 'bg-red-100 text-red-800' : 
                   status === 'On Time' ? 'bg-green-100 text-green-800' : 
                   'bg-blue-100 text-blue-800';
    
    return time ? (
      <span className={`text-xs font-medium ml-2 px-2.5 py-0.5 rounded ${bgColor}`}>
        {status}
      </span>
    ) : null;
  };

  return (
    <div className={`flex min-h-screen ${sidebarOpen ? 'lg:pl-36' : ''} transition-all duration-300`}>
      <div className="flex-1 p-4 sm:p-6 max-w-7xl mx-auto">
        {/* Custom Toast Container - only shown when submitting */}
        {showToast && (
          <ToastContainer 
            position="top-center"
            autoClose={2000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            toastClassName="responsive-toast"
            style={{
              width: 'auto',
              maxWidth: '90%'
            }}
          />
        )}
        
        {/* Add custom styles for responsive toast in head */}
        <style jsx global>{`
          .responsive-toast {
            font-size: 0.9rem;
            max-width: 90vw;
            width: auto;
          }
          
          @media (min-width: 768px) {
            .responsive-toast {
              font-size: 1rem;
              max-width: 500px;
            }
          }
        `}</style>
        
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Teacher Attendance</h1>
          <p className="text-gray-600 mt-1">Record teacher arrival and departure times</p>
        </div>
        
        {/* Form Card */}
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-6">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 flex items-center">
            <FaCalendarCheck className="mr-2 text-blue-600" />
            Attendance Report
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {/* Teacher Selection and Session */}
              <div className="space-y-4 sm:space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <FaUser className="inline mr-2" />
                    Teacher Name<span className="text-red-500">*</span>
                  </label>
                  <select
                    value={teacherName}
                    onChange={handleTeacherChange}
                    required
                    className="w-full p-3 bg-white border border-gray-300 text-gray-900 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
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
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Session<span className="text-red-500">*</span>
                  </label>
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
              </div>
              
              {/* Time Inputs */}
              <div className="space-y-4 sm:space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <FaClock className="inline mr-2" />
                    Arrival Time<span className="text-red-500">*</span>
                    <StatusBadge time={arrivalTime} />
                  </label>
                  <input
                    type="time"
                    value={arrivalTime}
                    onChange={(e) => setArrivalTime(e.target.value)}
                    required
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    <FaClock className="inline mr-2" />
                    Departure Time
                  </label>
                  <input
                    type="time"
                    value={departureTime}
                    onChange={(e) => setDepartureTime(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  />
                </div>
              </div>
            </div>
            
            <div className="pt-4">
              <div className="flex items-center justify-between mb-3">
                <div className="text-sm text-gray-600">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 mr-1">Early</span> Before 7:30 AM
                  <span className="mx-2">|</span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 mr-1">On Time</span> 7:30-8:00 AM
                  <span className="mx-2">|</span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 mr-1">Late</span> After 8:00 AM
                </div>
              </div>
              
              <button
                type="submit"
                disabled={isLoading}
                className="p-3 bg-blue-600 text-white rounded-lg text-md font-medium hover:bg-blue-700 transition-colors flex items-center justify-center w-full sm:w-auto"
              >
                {isLoading ? 'Submitting...' : 'Submit Attendance Report'}
              </button>
            </div>
          </form>
        </div>
        
        {/* Informational Card */}
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Attendance Guidelines</h3>
          <ul className="space-y-2 text-gray-600">
            <li className="flex items-start">
              <span className="inline-block bg-blue-100 text-blue-800 rounded-full p-1 mr-2">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                </svg>
              </span>
              Teachers are expected to arrive before 8:00 AM for morning sessions
            </li>
            <li className="flex items-start">
              <span className="inline-block bg-blue-100 text-blue-800 rounded-full p-1 mr-2">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                </svg>
              </span>
              Attendance is logged automatically with the submission time stamp
            </li>
            <li className="flex items-start">
              <span className="inline-block bg-blue-100 text-blue-800 rounded-full p-1 mr-2">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                </svg>
              </span>
              Departure time must be recorded at the end of the teaching session
            </li>
            <li className="flex items-start">
              <span className="inline-block bg-blue-100 text-blue-800 rounded-full p-1 mr-2">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                </svg>
              </span>
              Consistent early arrival is encouraged and recognized in performance reviews
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ReportingTime;