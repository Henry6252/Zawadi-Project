import React, { useState, useEffect } from 'react';
import axios from 'axios';
import TeacherSidebar from './Sidebar';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const CheckAttendanceSection = () => {
  const [classes, setClasses] = useState([]);
  const [students, setStudents] = useState([]);
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [attendanceData, setAttendanceData] = useState([]);

  useEffect(() => {
    fetchClasses();
  }, []);

  useEffect(() => {
    if (selectedClass) {
      fetchStudents(selectedClass);
    }
  }, [selectedClass]);

  const fetchClasses = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/classes`);
      setClasses(response.data);
    } catch (error) {
      console.error('Error fetching classes:', error);
    }
  };

  const fetchStudents = async (classId) => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/students-by-class`, {
        params: { class_id: classId },
      });
      setStudents(response.data);
      initializeAttendanceData(response.data);
    } catch (error) {
      console.error('Error fetching students:', error);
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
      toast.error('Please select a date for attendance.');
      return;
    }
  
    try {
      const formattedData = attendanceData.map(({ id, name, status }) => ({
        student_id: id,
        student_name: name,
        attendance_date: selectedDate,
        status,
      }));
      await axios.post(`${import.meta.env.VITE_REACT_APP_API_URL}/api/attendance-records`, 
        { attendanceData: formattedData });
      toast.success('Attendance data submitted successfully.');
    } catch (error) {
      console.error('Error submitting attendance data:', error);
      toast.error('Error submitting attendance data.');
    }
  };
  

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-gray-100">
      <TeacherSidebar />
      <div className="flex-1 p-6 bg-white">
        <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-md border border-gray-200">
          <h2 className="text-center text-2xl font-semibold mb-6 text-gray-700">Attendance</h2>
          
          <div className="mb-4">
            <label className="text-lg text-gray-700">Select Class: </label>
            <select 
              onChange={(e) => setSelectedClass(e.target.value)} 
              value={selectedClass}
              className="mt-2 p-2 border border-gray-300 rounded-md w-full">
              <option value="">--Select Class--</option>
              {classes.map((classItem) => (
                <option key={classItem.id} value={classItem.id}>
                  {classItem.grade}
                </option>
              ))}
            </select>
          </div>
          
          <div className="mb-4">
            <label className="text-lg text-gray-700">Select Date: </label>
            <input
              type="date"
              onChange={(e) => setSelectedDate(e.target.value)}
              value={selectedDate}
              className="mt-2 p-2 border border-gray-300 rounded-md w-full"
            />
          </div>

          {students.length > 0 ? (
            <div className="space-y-4">
              {students.map((student) => (
                <div key={student.id} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <span className="text-lg text-gray-700">{student.name}</span>
                  <div className="flex space-x-4">
                    <button
                      onClick={() => handleStatusChange(student.id, 'Present')}
                      className={`px-4 py-2 rounded-md text-white ${attendanceData.find(data => data.id === student.id)?.status === 'Present' ? 'bg-blue-500' : 'bg-gray-300'}`}
                    >
                      Present
                    </button>
                    <button
                      onClick={() => handleStatusChange(student.id, 'Absent')}
                      className={`px-4 py-2 rounded-md text-white ${attendanceData.find(data => data.id === student.id)?.status === 'Absent' ? 'bg-blue-500' : 'bg-gray-300'}`}
                    >
                      Absent
                    </button>
                    <button
                      onClick={() => handleStatusChange(student.id, 'Absent with apology')}
                      className={`px-4 py-2 rounded-md text-white ${attendanceData.find(data => data.id === student.id)?.status === 'Absent with apology' ? 'bg-blue-500' : 'bg-gray-300'}`}
                    >
                      Absent with apology
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p>No students found for the selected class.</p>
          )}

          <button 
            onClick={handleSubmit} 
            className="mt-6 bg-blue-500 text-white px-6 py-3 rounded-md w-full hover:bg-blue-600"
          >
            Submit
          </button>
        </div>
      </div>

      <ToastContainer position="top-center" />
    </div>
  );
};

export default CheckAttendanceSection;
