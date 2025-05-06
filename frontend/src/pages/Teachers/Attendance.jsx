import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import TeacherSidebar from './Sidebar';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { 
  FaCalendarCheck, 
  FaUserGraduate, 
  FaClipboardList,
  FaCalendarAlt, 
  FaSearch, 
  FaFilter,
  FaCheck,
  FaTimes,
  FaExclamationTriangle
} from 'react-icons/fa';

const CheckAttendanceSection = () => {
  const [classes, setClasses] = useState([]);
  const [students, setStudents] = useState([]);
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [attendanceData, setAttendanceData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('all'); // 'all', 'present', 'absent', 'apology'
  const [bulkAction, setBulkAction] = useState('');
  
  // Get today's date in YYYY-MM-DD format for the date picker default
  const today = new Date().toISOString().split('T')[0];
  
  useEffect(() => {
    fetchClasses();
    // Set today as default date
    setSelectedDate(today);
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
      toast.error('Failed to load classes');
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
      toast.error('Failed to load students');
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
  
  const applyBulkAction = () => {
    if (!bulkAction) return;
    
    // Get filtered students
    const studentIds = filteredStudents.map(student => student.id);
    
    const updatedData = attendanceData.map((student) => {
      if (studentIds.includes(student.id)) {
        return { ...student, status: bulkAction };
      }
      return student;
    });
    
    setAttendanceData(updatedData);
    toast.info(`Marked ${studentIds.length} students as ${bulkAction}`);
    setBulkAction('');
  };

  const handleSubmit = async () => {
    if (!selectedDate) {
      toast.error('Please select a date for attendance');
      return;
    }
  
    try {
      setSubmitting(true);
      const formattedData = attendanceData.map(({ id, name, status }) => ({
        student_id: id,
        student_name: name,
        attendance_date: selectedDate,
        status,
      }));
      await axios.post(`${import.meta.env.VITE_REACT_APP_API_URL}/api/attendance-records`, 
        { attendanceData: formattedData });
      toast.success('Attendance data submitted successfully');
    } catch (error) {
      console.error('Error submitting attendance data:', error);
      toast.error('Error submitting attendance data');
    } finally {
      setSubmitting(false);
    }
  };
  
  // Calculate attendance statistics
  const stats = useMemo(() => {
    const present = attendanceData.filter(s => s.status === 'Present').length;
    const absent = attendanceData.filter(s => s.status === 'Absent').length;
    const apology = attendanceData.filter(s => s.status === 'Absent with apology').length;
    const total = attendanceData.length;
    
    return {
      present,
      absent,
      apology,
      total,
      presentPercentage: total ? Math.round((present / total) * 100) : 0
    };
  }, [attendanceData]);

  // Filter students based on search term and view mode
  const filteredStudents = useMemo(() => {
    return students.filter(student => {
      // Apply search filter
      const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase());
      if (!matchesSearch) return false;
      
      // Apply status filter
      if (viewMode === 'all') return true;
      
      const studentStatus = attendanceData.find(data => data.id === student.id)?.status;
      if (viewMode === 'present' && studentStatus === 'Present') return true;
      if (viewMode === 'absent' && studentStatus === 'Absent') return true;
      if (viewMode === 'apology' && studentStatus === 'Absent with apology') return true;
      
      return false;
    });
  }, [students, searchTerm, viewMode, attendanceData]);

  // Get status for a student
  const getStudentStatus = (studentId) => {
    return attendanceData.find(data => data.id === studentId)?.status || 'Present';
  };
  
  // Get status color className
  const getStatusColor = (status) => {
    switch (status) {
      case 'Present': return 'bg-green-100 text-green-800 border-green-200';
      case 'Absent': return 'bg-red-100 text-red-800 border-red-200';
      case 'Absent with apology': return 'bg-amber-100 text-amber-800 border-amber-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-slate-50">
      <TeacherSidebar />
      <div className="flex-1 p-4 sm:p-6 lg:pl-36">
        <ToastContainer 
          position="top-center"
          autoClose={2000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          className="toast-container"
        />
        
        <div className="max-w-6xl mx-auto">
          {/* Header with breadcrumbs */}
          <div className="mb-6">
            <div className="text-sm text-gray-500 mb-2">
              Dashboard / Attendance / Record
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 flex items-center">
              <FaCalendarCheck className="mr-3 text-indigo-600" />
              Student Attendance
            </h1>
            <p className="text-gray-600 mt-1">Record and manage daily attendance for your classes</p>
          </div>
          
          {/* Container for all content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left side - Settings and filters */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-6">
                <div className="bg-indigo-50 px-4 py-3 border-b border-indigo-100">
                  <h2 className="font-semibold text-indigo-800 flex items-center">
                    <FaClipboardList className="mr-2 text-indigo-600" />
                    Attendance Settings
                  </h2>
                </div>
                <div className="p-4 space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      <FaClipboardList className="mr-2 text-gray-500 inline" />
                      Select Class<span className="text-red-500">*</span>
                    </label>
                    <select 
                      onChange={(e) => setSelectedClass(e.target.value)} 
                      value={selectedClass}
                      className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all bg-white">
                      <option value="">--Select Class--</option>
                      {classes.map((classItem) => (
                        <option key={classItem.id} value={classItem.id}>
                          {classItem.grade}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      <FaCalendarAlt className="mr-2 text-gray-500 inline" />
                      Select Date<span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      onChange={(e) => setSelectedDate(e.target.value)}
                      value={selectedDate}
                      className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                    />
                  </div>
                </div>
              </div>
              
              {/* Stats Card */}
              {students.length > 0 && (
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                  <div className="bg-indigo-50 px-4 py-3 border-b border-indigo-100">
                    <h2 className="font-semibold text-indigo-800 flex items-center">
                      <FaUserGraduate className="mr-2 text-indigo-600" />
                      Attendance Summary
                    </h2>
                  </div>
                  <div className="p-4">
                    {/* Progress bar */}
                    <div className="mb-4">
                      <div className="flex justify-between text-sm mb-1">
                        <span>Attendance Rate</span>
                        <span className="font-medium">{stats.presentPercentage}%</span>
                      </div>
                      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-green-500 rounded-full" 
                          style={{ width: `${stats.presentPercentage}%` }} 
                        />
                      </div>
                    </div>
                    
                    {/* Stats grid */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-green-50 p-3 rounded-lg text-center border border-green-100">
                        <div className="text-green-600 font-semibold text-xl">{stats.present}</div>
                        <div className="text-xs text-green-700">Present</div>
                      </div>
                      <div className="bg-red-50 p-3 rounded-lg text-center border border-red-100">
                        <div className="text-red-600 font-semibold text-xl">{stats.absent}</div>
                        <div className="text-xs text-red-700">Absent</div>
                      </div>
                      <div className="bg-amber-50 p-3 rounded-lg text-center border border-amber-100">
                        <div className="text-amber-600 font-semibold text-xl">{stats.apology}</div>
                        <div className="text-xs text-amber-700">With Apology</div>
                      </div>
                      <div className="bg-blue-50 p-3 rounded-lg text-center border border-blue-100">
                        <div className="text-blue-600 font-semibold text-xl">{stats.total}</div>
                        <div className="text-xs text-blue-700">Total</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            {/* Right side - Students list */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="bg-indigo-50 px-4 py-3 border-b border-indigo-100 flex justify-between items-center">
                  <h2 className="font-semibold text-indigo-800 flex items-center">
                    <FaUserGraduate className="mr-2 text-indigo-600" />
                    Students ({filteredStudents.length})
                  </h2>
                  
                  {students.length > 0 && (
                    <button 
                      onClick={handleSubmit} 
                      disabled={submitting}
                      className={`px-4 py-1.5 rounded-md text-sm font-medium text-white ${
                        submitting ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700'
                      } transition-colors flex items-center`}
                    >
                      {submitting ? (
                        <>
                          <div className="inline-block animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white mr-2"></div>
                          Saving...
                        </>
                      ) : (
                        <>
                          <FaCheck className="mr-1.5" /> Save Attendance
                        </>
                      )}
                    </button>
                  )}
                </div>
                
                {loading ? (
                  <div className="text-center py-16">
                    <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
                    <p className="mt-3 text-gray-600">Loading students...</p>
                  </div>
                ) : students.length > 0 ? (
                  <>
                    {/* Search and filter bar */}
                    <div className="p-4 border-b border-gray-100 bg-gray-50 flex flex-col md:flex-row gap-3">
                      <div className="relative flex-grow">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <FaSearch className="text-gray-400" />
                        </div>
                        <input
                          type="text"
                          placeholder="Search students..."
                          className="pl-10 p-2.5 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                        />
                      </div>
                      
                      <div className="flex flex-wrap gap-2">
                        <button 
                          onClick={() => setViewMode('all')}
                          className={`px-3 py-2 rounded-md text-xs font-medium ${
                            viewMode === 'all' 
                              ? 'bg-gray-800 text-white' 
                              : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                          }`}
                        >
                          All
                        </button>
                        <button 
                          onClick={() => setViewMode('present')}
                          className={`px-3 py-2 rounded-md text-xs font-medium flex items-center ${
                            viewMode === 'present' 
                              ? 'bg-green-600 text-white' 
                              : 'bg-green-50 text-green-800 hover:bg-green-100'
                          }`}
                        >
                          <FaCheck className="mr-1" size={10} /> Present
                        </button>
                        <button 
                          onClick={() => setViewMode('absent')}
                          className={`px-3 py-2 rounded-md text-xs font-medium flex items-center ${
                            viewMode === 'absent' 
                              ? 'bg-red-600 text-white' 
                              : 'bg-red-50 text-red-800 hover:bg-red-100'
                          }`}
                        >
                          <FaTimes className="mr-1" size={10} /> Absent
                        </button>
                        <button 
                          onClick={() => setViewMode('apology')}
                          className={`px-3 py-2 rounded-md text-xs font-medium flex items-center ${
                            viewMode === 'apology' 
                              ? 'bg-amber-600 text-white' 
                              : 'bg-amber-50 text-amber-800 hover:bg-amber-100'
                          }`}
                        >
                          <FaExclamationTriangle className="mr-1" size={10} /> With Apology
                        </button>
                      </div>
                    </div>
                    
                    {/* Bulk action bar */}
                    {filteredStudents.length > 0 && (
                      <div className="p-4 border-b border-gray-100 bg-gray-50 flex flex-wrap gap-3 items-center">
                        <div className="font-medium text-sm text-gray-700 flex items-center">
                          <FaFilter className="mr-1.5 text-gray-500" />
                          Bulk Action:
                        </div>
                        
                        <select 
                          value={bulkAction}
                          onChange={(e) => setBulkAction(e.target.value)}
                          className="p-2 border border-gray-300 rounded-md text-sm flex-grow max-w-xs"
                        >
                          <option value="">Select action</option>
                          <option value="Present">Mark all as Present</option>
                          <option value="Absent">Mark all as Absent</option>
                          <option value="Absent with apology">Mark all as Absent with apology</option>
                        </select>
                        
                        <button
                          onClick={applyBulkAction}
                          disabled={!bulkAction}
                          className={`px-4 py-2 rounded-md text-sm ${
                            !bulkAction
                              ? 'bg-gray-200 text-gray-500 cursor-not-allowed' 
                              : 'bg-indigo-600 text-white hover:bg-indigo-700'
                          }`}
                        >
                          Apply to {filteredStudents.length} students
                        </button>
                      </div>
                    )}
                    
                    {/* Student list */}
                    {filteredStudents.length > 0 ? (
                      <div className="divide-y divide-gray-100 max-h-[600px] overflow-y-auto">
                        {filteredStudents.map((student, index) => {
                          const status = getStudentStatus(student.id);
                          return (
                            <div key={student.id} className={`flex items-center justify-between p-4 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-indigo-50 transition-colors`}>
                              <div className="flex items-center">
                                <div className="w-8 h-8 bg-indigo-100 text-indigo-800 rounded-full flex items-center justify-center font-medium mr-3">
                                  {student.name.charAt(0).toUpperCase()}
                                </div>
                                <span className="font-medium text-gray-800">{student.name}</span>
                                <span className={`ml-3 px-2.5 py-1 text-xs rounded-full ${getStatusColor(status)}`}>
                                  {status}
                                </span>
                              </div>
                              
                              <div className="flex gap-1.5">
                                <button
                                  onClick={() => handleStatusChange(student.id, 'Present')}
                                  className={`p-2 rounded ${
                                    status === 'Present'
                                      ? 'bg-green-600 text-white' 
                                      : 'bg-gray-100 hover:bg-gray-200 text-gray-600'
                                  }`}
                                  title="Present"
                                >
                                  <FaCheck size={12} />
                                </button>
                                <button
                                  onClick={() => handleStatusChange(student.id, 'Absent')}
                                  className={`p-2 rounded ${
                                    status === 'Absent'
                                      ? 'bg-red-600 text-white' 
                                      : 'bg-gray-100 hover:bg-gray-200 text-gray-600'
                                  }`}
                                  title="Absent"
                                >
                                  <FaTimes size={12} />
                                </button>
                                <button
                                  onClick={() => handleStatusChange(student.id, 'Absent with apology')}
                                  className={`p-2 rounded ${
                                    status === 'Absent with apology'
                                      ? 'bg-amber-600 text-white' 
                                      : 'bg-gray-100 hover:bg-gray-200 text-gray-600'
                                  }`}
                                  title="Absent with apology"
                                >
                                  <FaExclamationTriangle size={12} />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="p-8 text-center">
                        <FaSearch className="mx-auto text-4xl text-gray-300 mb-3" />
                        <p className="text-gray-500">No students match your search criteria</p>
                      </div>
                    )}
                  </>
                ) : selectedClass ? (
                  <div className="p-12 text-center">
                    <div className="bg-gray-50 rounded-lg p-8 inline-block">
                      <FaUserGraduate className="mx-auto text-5xl text-gray-300 mb-4" />
                      <p className="text-gray-600 mb-2 text-lg font-medium">No students found in this class</p>
                      <p className="text-gray-500">
                        Try selecting a different class or check if students have been assigned
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="p-12 text-center">
                    <div className="bg-gray-50 rounded-lg p-8 inline-block">
                      <FaClipboardList className="mx-auto text-5xl text-gray-300 mb-4" />
                      <p className="text-gray-600 mb-2 text-lg font-medium">Select a class to begin</p>
                      <p className="text-gray-500">
                        Choose a class from the dropdown to view and mark student attendance
                      </p>
                    </div>
                  </div>
                )}
                
                {/* Bottom action bar */}
                {filteredStudents.length > 10 && (
                  <div className="border-t border-gray-100 p-4 bg-gray-50 flex justify-end">
                    <button 
                      onClick={handleSubmit} 
                      disabled={submitting}
                      className={`px-6 py-2 rounded-md text-sm font-medium text-white ${
                        submitting ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700'
                      } transition-colors flex items-center`}
                    >
                      {submitting ? (
                        <>
                          <div className="inline-block animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white mr-2"></div>
                          Saving...
                        </>
                      ) : (
                        <>
                          <FaCheck className="mr-1.5" /> Save Attendance
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckAttendanceSection;