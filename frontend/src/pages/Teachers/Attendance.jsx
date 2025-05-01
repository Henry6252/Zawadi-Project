import React, { useState, useEffect } from 'react';
import axios from 'axios';
import TeacherSidebar from './Sidebar';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FaCalendarCheck, FaUserGraduate, FaClipboardList, FaCalendarAlt } from 'react-icons/fa';

const CheckAttendanceSection = () => {
  const [classes, setClasses] = useState([]);
  const [students, setStudents] = useState([]);
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [attendanceData, setAttendanceData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchClasses();
  }, []);

  useEffect(() => {
    if (selectedClass) {
      fetchStudents(selectedClass);
    }
  }, [selectedClass]);

  const fetchClasses = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/classes`);
      setClasses(response.data);
    } catch (error) {
      console.error('Error fetching classes:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStudents = async (classId) => {
    setLoading(true);
    try {
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/students-by-class`, {
        params: { class_id: classId },
      });
      setStudents(response.data);
      initializeAttendanceData(response.data);
    } catch (error) {
      console.error('Error fetching students:', error);
    } finally {
      setLoading(false);
    }
  };

  const initializeAttendanceData = (students) => {
    const initialAttendanceData = students.map((student) => ({
      id: student.id,
      name: student.name,
      status: 'Present', // Default to 'Present'
    }));
    setAttendanceData(initialAttendanceData);
  };

  const handleStatusChange = (id, status) => {
    const updatedData = attendanceData.map((student) => {
      if (student.id === id) {
        return { ...student, status };
      }
      return student;
    });
    setAttendanceData(updatedData);
  };

  const handleSubmit = async () => {
    if (!selectedDate) {
      toast.error('Please select a date for attendance', {
        position: "top-center",
        autoClose: 2000,
        className: "responsive-toast"
      });
      return;
    }
  
    try {
      setLoading(true);
      const formattedData = attendanceData.map(({ id, name, status }) => ({
        student_id: id,
        student_name: name,
        attendance_date: selectedDate,
        status,
      }));
      await axios.post(`${import.meta.env.VITE_REACT_APP_API_URL}/api/attendance-records`, 
        { attendanceData: formattedData });
      toast.success('Attendance data submitted successfully', {
        position: "top-center",
        autoClose: 2000,
        className: "responsive-toast"
      });
    } catch (error) {
      console.error('Error submitting attendance data:', error);
      toast.error('Error submitting attendance data', {
        position: "top-center",
        autoClose: 2000,
        className: "responsive-toast"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-gray-100">
      <TeacherSidebar />
      <div className="flex-1 p-4 sm:p-6 lg:pl-36">
        {/* Custom Toast Container with responsive styling */}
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
        
        {/* Add custom styles for responsive toast */}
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

        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-6 sm:mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Student Attendance</h1>
            <p className="text-gray-600 mt-1">Record daily attendance for your class</p>
          </div>
          
          {/* Attendance Form Card */}
          <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-6">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 flex items-center">
              <FaCalendarCheck className="mr-2 text-blue-600" />
              Take Attendance
            </h2>
            
            <div className="space-y-4 sm:space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
                  <FaClipboardList className="mr-2 text-gray-500" />
                  Select Class<span className="text-red-500">*</span>
                </label>
                <select 
                  onChange={(e) => setSelectedClass(e.target.value)} 
                  value={selectedClass}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white">
                  <option value="">--Select Class--</option>
                  {classes.map((classItem) => (
                    <option key={classItem.id} value={classItem.id}>
                      {classItem.grade}
                    </option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
                  <FaCalendarAlt className="mr-2 text-gray-500" />
                  Select Date<span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  onChange={(e) => setSelectedDate(e.target.value)}
                  value={selectedDate}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                />
              </div>
            </div>
          </div>

          {/* Students Attendance List */}
          <div className="bg-white rounded-xl shadow-md p-4 sm:p-6">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-800 flex items-center mb-4">
              <FaUserGraduate className="mr-2 text-blue-600" />
              Students Attendance ({students.length} students)
            </h2>

            {loading ? (
              <div className="text-center py-10">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
                <p className="mt-3 text-gray-600">Loading...</p>
              </div>
            ) : students.length > 0 ? (
              <div className="space-y-4">
                {students.map((student) => (
                  <div key={student.id} className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-4 bg-gray-50 rounded-lg border border-gray-200 hover:shadow-sm transition-shadow">
                    <span className="text-lg text-gray-700 font-medium mb-3 sm:mb-0">{student.name}</span>
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => handleStatusChange(student.id, 'Present')}
                        className={`px-4 py-2 rounded-md text-sm ${
                          attendanceData.find(data => data.id === student.id)?.status === 'Present'
                            ? 'bg-green-600 text-white' 
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        } transition-colors`}
                      >
                        Present
                      </button>
                      <button
                        onClick={() => handleStatusChange(student.id, 'Absent')}
                        className={`px-4 py-2 rounded-md text-sm ${
                          attendanceData.find(data => data.id === student.id)?.status === 'Absent'
                            ? 'bg-red-600 text-white' 
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        } transition-colors`}
                      >
                        Absent
                      </button>
                      <button
                        onClick={() => handleStatusChange(student.id, 'Absent with apology')}
                        className={`px-4 py-2 rounded-md text-sm ${
                          attendanceData.find(data => data.id === student.id)?.status === 'Absent with apology'
                            ? 'bg-amber-600 text-white' 
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        } transition-colors`}
                      >
                        Absent with apology
                      </button>
                    </div>
                  </div>
                ))}

                <button 
                  onClick={handleSubmit} 
                  disabled={loading}
                  className={`mt-6 px-6 py-3 rounded-md w-full font-medium text-white ${
                    loading ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
                  } transition-colors flex items-center justify-center`}
                >
                  {loading ? (
                    <>
                      <div className="inline-block animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white mr-2"></div>
                      Submitting...
                    </>
                  ) : (
                    'Submit Attendance'
                  )}
                </button>
              </div>
            ) : selectedClass ? (
              <div className="bg-gray-50 rounded-lg p-8 text-center">
                <div className="text-gray-400 text-4xl mb-3">
                  <FaUserGraduate className="mx-auto" />
                </div>
                <p className="text-gray-600 mb-2">No students found in this class</p>
                <p className="text-gray-500 text-sm">
                  Try selecting a different class
                </p>
              </div>
            ) : (
              <div className="bg-gray-50 rounded-lg p-8 text-center">
                <div className="text-gray-400 text-4xl mb-3">
                  <FaClipboardList className="mx-auto" />
                </div>
                <p className="text-gray-600 mb-2">Select a class to view students</p>
                <p className="text-gray-500 text-sm">
                  You'll be able to mark attendance after selecting a class
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckAttendanceSection;

