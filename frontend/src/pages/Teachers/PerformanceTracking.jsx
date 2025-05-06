
import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Search, Calendar, ChevronDown, Filter, Download, UserPlus, MoreHorizontal, Bell, X } from 'lucide-react';
import axios from 'axios';

const PerformanceTracking = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedClass, setSelectedClass] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [showAlert, setShowAlert] = useState(true);
  const [timeRange, setTimeRange] = useState('This Term');
  const [viewMode, setViewMode] = useState('table'); // 'table' or 'card' view for student list
  
  // New state variables for real data
  const [classes, setClasses] = useState([]);
  const [students, setStudents] = useState([]);
  const [attendanceData, setAttendanceData] = useState([]);
  const [performanceData, setPerformanceData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [classStats, setClassStats] = useState({
    classAverage: 0,
    attendanceRate: 0,
    studentsAtRisk: 0,
    improvementRate: 0
  });

  // Fetch classes when component mounts
  useEffect(() => {
    fetchClasses();
  }, []);

  // Fetch students and attendance data when a class is selected
  useEffect(() => {
    if (selectedClass) {
      fetchStudents(selectedClass);
      fetchAttendanceData(selectedClass);
      fetchPerformanceData(selectedClass);
    }
  }, [selectedClass]);

  // Check screen size to set appropriate view
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setViewMode('card');
      } else {
        setViewMode('table');
      }
    };

    // Set initial value
    handleResize();

    // Add event listener
    window.addEventListener('resize', handleResize);
    
    // Clean up
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Fetch classes from API
  const fetchClasses = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/classes`);
      setClasses(response.data);
      
      // Set the first class as selected by default if available
      if (response.data && response.data.length > 0) {
        setSelectedClass(response.data[0].id);
      }
    } catch (error) {
      console.error('Error fetching classes:', error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch students from API
  const fetchStudents = async (classId) => {
    setLoading(true);
    try {
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/students-by-class`, {
        params: { class_id: classId },
      });
      
      // Transform student data to match the required format
      const transformedStudents = response.data.map(student => ({
        id: student.id,
        name: student.name,
        avatar: student.profile_image || '/api/placeholder/40/40',
        attendance: 0, // Will be updated with attendance data
        level: student.level || Math.floor(Math.random() * 4) + 1, // Use level from API or generate random if not available
        avgScore: student.average_score || Math.floor(Math.random() * 30) + 70, // Use score from API or generate random if not available
        improvement: student.improvement || (Math.random() > 0.7 ? '-' : '+') + Math.floor(Math.random() * 5 + 1) + '%', // Use improvement from API or generate if not available
        lastTest: student.last_test_score || Math.floor(Math.random() * 20) + 70, // Use last test score from API or generate if not available
        status: getStatusFromScores(student.average_score) // Calculate status based on scores
      }));
      
      setStudents(transformedStudents);
    } catch (error) {
      console.error('Error fetching students:', error);
    } finally {
      setLoading(false);
    }
  };

  // Helper function to determine student status based on scores
  const getStatusFromScores = (averageScore) => {
    if (!averageScore) return 'No Data';
    if (averageScore >= 90) return 'Excellent';
    if (averageScore >= 80) return 'Good';
    if (averageScore >= 70) return 'Improving';
    return 'Needs Help';
  };

  // Fetch attendance data from API
  const fetchAttendanceData = async (classId) => {
    setLoading(true);
    try {
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/attendance-records`, {
        params: { class_id: classId },
      });
      
      // Process attendance data
      const attendanceByMonth = processAttendanceData(response.data);
      setAttendanceData(attendanceByMonth);
      
      // Update student attendance percentages
      updateStudentAttendance(response.data);
      
      // Calculate class attendance rate
      const attendanceRate = calculateOverallAttendanceRate(response.data);
      setClassStats(prev => ({
        ...prev,
        attendanceRate
      }));
      
    } catch (error) {
      console.error('Error fetching attendance data:', error);
      // Fallback to sample data if API fails
      const sampleAttendanceData = [
        { month: 'Jan', attendance: 92 },
        { month: 'Feb', attendance: 88 },
        { month: 'Mar', attendance: 90 },
        { month: 'Apr', attendance: 85 },
        { month: 'May', attendance: 93 },
      ];
      setAttendanceData(sampleAttendanceData);
    } finally {
      setLoading(false);
    }
  };

  // Process raw attendance data into chart format
  const processAttendanceData = (rawData) => {
    // Group attendance by month
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const attendanceByMonth = [];
    
    if (!rawData || rawData.length === 0) {
      // Return sample data if no data is available
      return [
        { month: 'Jan', attendance: 92 },
        { month: 'Feb', attendance: 88 },
        { month: 'Mar', attendance: 90 },
        { month: 'Apr', attendance: 85 },
        { month: 'May', attendance: 93 },
      ];
    }
    
    // Group attendance data by month
    const groupedByMonth = {};
    months.forEach(month => {
      groupedByMonth[month] = {
        total: 0,
        present: 0
      };
    });
    
    // Process raw attendance data
    rawData.forEach(record => {
      const date = new Date(record.attendance_date);
      const month = months[date.getMonth()];
      
      if (groupedByMonth[month]) {
        groupedByMonth[month].total++;
        if (record.status === 'Present') {
          groupedByMonth[month].present++;
        }
      }
    });
    
    // Calculate attendance percentage for each month
    months.forEach(month => {
      if (groupedByMonth[month].total > 0) {
        const attendancePercentage = Math.round((groupedByMonth[month].present / groupedByMonth[month].total) * 100);
        attendanceByMonth.push({
          month,
          attendance: attendancePercentage
        });
      }
    });
    
    return attendanceByMonth;
  };

  // Update student objects with attendance percentages
  const updateStudentAttendance = (attendanceRecords) => {
    if (!attendanceRecords || attendanceRecords.length === 0 || students.length === 0) return;
    
    // Create a map of student attendance records
    const studentAttendance = {};
    students.forEach(student => {
      studentAttendance[student.id] = {
        total: 0,
        present: 0
      };
    });
    
    // Count attendance records for each student
    attendanceRecords.forEach(record => {
      if (studentAttendance[record.student_id]) {
        studentAttendance[record.student_id].total++;
        if (record.status === 'Present') {
          studentAttendance[record.student_id].present++;
        }
      }
    });
    
    // Update students with attendance percentages
    const updatedStudents = students.map(student => {
      const attendance = studentAttendance[student.id];
      let attendancePercentage = 0;
      
      if (attendance && attendance.total > 0) {
        attendancePercentage = Math.round((attendance.present / attendance.total) * 100);
      }
      
      return {
        ...student,
        attendance: attendancePercentage
      };
    });
    
    setStudents(updatedStudents);
  };

  // Calculate overall class attendance rate
  const calculateOverallAttendanceRate = (attendanceRecords) => {
    if (!attendanceRecords || attendanceRecords.length === 0) return 0;
    
    let totalRecords = 0;
    let presentRecords = 0;
    
    attendanceRecords.forEach(record => {
      totalRecords++;
      if (record.status === 'Present') {
        presentRecords++;
      }
    });
    
    return totalRecords > 0 ? Math.round((presentRecords / totalRecords) * 100) : 0;
  };

  // Fetch performance data from API
  const fetchPerformanceData = async (classId) => {
    setLoading(true);
    try {
      // Attempt to fetch performance data from API (endpoint depends on your backend)
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/performance-data`, {
        params: { class_id: classId },
      });
      
      // Process and set performance data
      setPerformanceData(response.data);
      
      // Calculate class stats
      calculateClassStats(response.data);
      
    } catch (error) {
      console.error('Error fetching performance data:', error);
      // Fallback to sample data if API fails
      const samplePerformanceData = [
        { month: 'Jan', classAvg: 78, topStudents: 92, weakStudents: 65 },
        { month: 'Feb', classAvg: 80, topStudents: 94, weakStudents: 68 },
        { month: 'Mar', classAvg: 79, topStudents: 95, weakStudents: 67 },
        { month: 'Apr', classAvg: 82, topStudents: 96, weakStudents: 70 },
        { month: 'May', classAvg: 85, topStudents: 97, weakStudents: 74 },
      ];
      setPerformanceData(samplePerformanceData);
      
      // Calculate stats from sample data
      const avgScore = Math.round(samplePerformanceData.reduce((sum, month) => sum + month.classAvg, 0) / samplePerformanceData.length);
      const studentsAtRisk = students.filter(student => student.status === 'Needs Help').length;
      const improvingStudents = students.filter(student => student.improvement && student.improvement.startsWith('+')).length;
      const improvementRate = students.length > 0 ? Math.round((improvingStudents / students.length) * 100) : 0;
      
      setClassStats(prev => ({
        ...prev,
        classAverage: avgScore,
        studentsAtRisk,
        improvementRate
      }));
    } finally {
      setLoading(false);
    }
  };

  // Calculate class statistics from performance data
  const calculateClassStats = (performanceData) => {
    if (!performanceData || performanceData.length === 0) return;
    
    // Calculate class average score from the latest month's data
    const latestMonth = performanceData[performanceData.length - 1];
    const classAverage = latestMonth ? latestMonth.classAvg : 0;
    
    // Count students at risk (students with 'Needs Help' status)
    const studentsAtRisk = students.filter(student => student.status === 'Needs Help').length;
    
    // Calculate improvement rate (percentage of students showing improvement)
    const improvingStudents = students.filter(student => student.improvement && student.improvement.startsWith('+')).length;
    const improvementRate = students.length > 0 ? Math.round((improvingStudents / students.length) * 100) : 0;
    
    // Update class stats
    setClassStats({
      classAverage,
      attendanceRate: classStats.attendanceRate, // Keep existing attendance rate
      studentsAtRisk,
      improvementRate
    });
  };

  // Filter students based on search term
  const filteredStudents = students.filter(student => 
    student.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Render a student card for mobile view
  const renderStudentCard = (student) => (
    <div key={student.id} className="bg-white rounded-lg shadow p-4 mb-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center">
          <img className="h-10 w-10 rounded-full" src={student.avatar} alt="" />
          <div className="ml-3">
            <div className="text-sm font-medium text-gray-900">{student.name}</div>
            <div className="text-xs text-gray-500">ID: {student.id}</div>
          </div>
        </div>
        <button className="text-gray-400 hover:text-gray-500">
          <MoreHorizontal size={16} />
        </button>
      </div>
      
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div className="bg-gray-50 p-2 rounded">
          <span className="text-gray-500">Attendance:</span>
          <div className="font-medium">{student.attendance}%</div>
        </div>
        <div className="bg-gray-50 p-2 rounded">
          <span className="text-gray-500">CBC Level:</span>
          <div className="font-medium">Level {student.level}</div>
        </div>
        <div className="bg-gray-50 p-2 rounded">
          <span className="text-gray-500">Avg. Score:</span>
          <div className="font-medium">{student.avgScore}</div>
        </div>
        <div className="bg-gray-50 p-2 rounded">
          <span className="text-gray-500">Last Test:</span>
          <div className="font-medium">{student.lastTest}</div>
        </div>
      </div>
      
      <div className="flex justify-between mt-3 text-xs">
        <div>
          <span className="text-gray-500 mr-1">Progress:</span>
          <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${student.improvement.startsWith('+') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
            {student.improvement}
          </span>
        </div>
        <div>
          <span className="text-gray-500 mr-1">Status:</span>
          <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
            student.status === 'Excellent' ? 'bg-green-100 text-green-800' : 
            student.status === 'Good' ? 'bg-blue-100 text-blue-800' : 
            student.status === 'Improving' ? 'bg-yellow-100 text-yellow-800' : 
            'bg-red-100 text-red-800'
          }`}>
            {student.status}
          </span>
        </div>
      </div>
    </div>
  );

  // Toggle view button
  const renderViewToggle = () => (
    <div className="flex justify-end mb-3">
      <button 
        onClick={() => setViewMode(viewMode === 'table' ? 'card' : 'table')}
        className="flex items-center justify-center px-3 py-1 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 text-xs"
      >
        Switch to {viewMode === 'table' ? 'Card' : 'Table'} View
      </button>
    </div>
  );

  return (
    <div className={`flex min-h-screen ${sidebarOpen ? 'lg:pl-36' : ''} transition-all duration-300`}>
      <div className="flex-1 px-2 py-4 sm:p-6 max-w-7xl mx-auto w-full">
        {/* Alert */}
        {showAlert && (
          <div className="bg-blue-50 border-l-4 border-blue-500 p-3 sm:p-4 mb-4 sm:mb-6 flex justify-between items-center">
            <div>
              <h3 className="text-blue-800 font-medium text-sm sm:text-base">Welcome to the new Performance Tracking dashboard!</h3>
              <p className="text-blue-700 text-xs sm:text-sm">We've added new analytics features to help you better track your students' progress.</p>
            </div>
            <button onClick={() => setShowAlert(false)} className="text-blue-500 hover:text-blue-700 flex-shrink-0">
              <X size={18} />
            </button>
          </div>
        )}

        {/* Page Header */}
        <div className="mb-4 sm:mb-8">
          <h1 className="text-xl sm:text-3xl font-bold text-gray-800">Performance Tracking</h1>
          <p className="text-gray-600 mt-1 text-sm sm:text-base">Monitor and analyze student performance metrics</p>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-col mb-6 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="relative">
              <select 
                className="w-full appearance-none bg-white border border-gray-300 rounded-md py-2 pl-3 pr-8 text-gray-700 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
              >
                <option value="">Select a class</option>
                {classes.map((classItem) => (
                  <option key={classItem.id} value={classItem.id}>
                    {classItem.grade}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                <ChevronDown size={16} />
              </div>
            </div>
            <div className="relative">
              <select 
                className="w-full appearance-none bg-white border border-gray-300 rounded-md py-2 pl-3 pr-8 text-gray-700 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
              >
                <option>This Week</option>
                <option>This Month</option>
                <option>This Term</option>
                <option>This Year</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                <ChevronDown size={16} />
              </div>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-10">
            <div className="inline-block animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-blue-500"></div>
            <p className="mt-3 text-gray-600 text-sm">Loading...</p>
          </div>
        ) : (
          /* Dashboard Content */
          <div className="space-y-4 sm:space-y-6">
            {/* Stats Overview */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-6">
              <div className="bg-white rounded-lg shadow p-3 sm:p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-xs sm:text-sm font-medium text-gray-500">Class Average</p>
                    <h3 className="text-lg sm:text-3xl font-bold text-gray-800 mt-1">{classStats.classAverage}%</h3>
                  </div>
                  <span className="text-green-500 bg-green-100 rounded-full px-1 sm:px-2 py-1 text-xs font-medium">+2.5%</span>
                </div>
                <p className="text-xs text-gray-500 mt-1 sm:mt-2">vs previous term</p>
              </div>
              <div className="bg-white rounded-lg shadow p-3 sm:p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-xs sm:text-sm font-medium text-gray-500">Attendance Rate</p>
                    <h3 className="text-lg sm:text-3xl font-bold text-gray-800 mt-1">{classStats.attendanceRate}%</h3>
                  </div>
                  <span className="text-green-500 bg-green-100 rounded-full px-1 sm:px-2 py-1 text-xs font-medium">+1.2%</span>
                </div>
                <p className="text-xs text-gray-500 mt-1 sm:mt-2">vs previous term</p>
              </div>
              <div className="bg-white rounded-lg shadow p-3 sm:p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-xs sm:text-sm font-medium text-gray-500">Students at Risk</p>
                    <h3 className="text-lg sm:text-3xl font-bold text-gray-800 mt-1">{classStats.studentsAtRisk}</h3>
                  </div>
                  <span className="text-red-500 bg-red-100 rounded-full px-1 sm:px-2 py-1 text-xs font-medium">+1</span>
                </div>
                <p className="text-xs text-gray-500 mt-1 sm:mt-2">vs previous term</p>
              </div>
              <div className="bg-white rounded-lg shadow p-3 sm:p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-xs sm:text-sm font-medium text-gray-500">Improvement Rate</p>
                    <h3 className="text-lg sm:text-3xl font-bold text-gray-800 mt-1">{classStats.improvementRate}%</h3>
                  </div>
                  <span className="text-green-500 bg-green-100 rounded-full px-1 sm:px-2 py-1 text-xs font-medium">+4.3%</span>
                </div>
                <p className="text-xs text-gray-500 mt-1 sm:mt-2">vs previous term</p>
              </div>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
              {/* Performance Chart */}
              <div className="bg-white rounded-lg shadow p-3 sm:p-4">
                <div className="flex justify-between items-center mb-3 sm:mb-4">
                  <h3 className="font-medium text-gray-700 text-sm sm:text-base">Performance Trends</h3>
                  <div className="flex items-center space-x-2">
                    <button className="text-xs text-gray-500 hover:text-gray-700">
                      <Filter size={14} className="sm:hidden" />
                      <Filter size={16} className="hidden sm:block" />
                    </button>
                    <button className="text-xs text-gray-500 hover:text-gray-700">
                      <Download size={14} className="sm:hidden" />
                      <Download size={16} className="hidden sm:block" />
                    </button>
                  </div>
                </div>
                <div className="h-48 sm:h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={performanceData} margin={{ top: 5, right: 5, left: -15, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" tick={{ fontSize: 10 }} />
                      <YAxis tick={{ fontSize: 10 }} />
                      <Tooltip contentStyle={{ fontSize: '12px' }} />
                      <Legend wrapperStyle={{ fontSize: '10px', marginTop: '8px' }} />
                      <Line type="monotone" dataKey="classAvg" stroke="#3B82F6" name="Class Average" strokeWidth={2} />
                      <Line type="monotone" dataKey="topStudents" stroke="#10B981" name="Top Students" strokeWidth={2} />
                      <Line type="monotone" dataKey="weakStudents" stroke="#EF4444" name="Struggling Students" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Attendance Chart */}
              <div className="bg-white rounded-lg shadow p-3 sm:p-4">
                <div className="flex justify-between items-center mb-3 sm:mb-4">
                  <h3 className="font-medium text-gray-700 text-sm sm:text-base">Attendance Overview</h3>
                  <div className="flex items-center space-x-2">
                    <button className="text-xs text-gray-500 hover:text-gray-700">
                      <Filter size={14} className="sm:hidden" />
                      <Filter size={16} className="hidden sm:block" />
                    </button>
                    <button className="text-xs text-gray-500 hover:text-gray-700">
                      <Download size={14} className="sm:hidden" />
                      <Download size={16} className="hidden sm:block" />
                    </button>
                  </div>
                </div>
                <div className="h-48 sm:h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={attendanceData} margin={{ top: 5, right: 5, left: -15, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" tick={{ fontSize: 10 }} />
                      <YAxis domain={[0, 100]} tick={{ fontSize: 10 }} />
                      <Tooltip contentStyle={{ fontSize: '12px' }} />
                      <Legend wrapperStyle={{ fontSize: '10px', marginTop: '8px' }} />
                      <Bar dataKey="attendance" fill="#3B82F6" name="Attendance %" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Student Table/Cards Section */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <div className="p-3 sm:p-4 border-b border-gray-200 flex flex-col space-y-3">
                <div className="flex justify-between items-center">
                  <h3 className="font-medium text-gray-700 text-sm sm:text-base">Student Performance</h3>
                  {/* Only show view toggle on larger screens */}
                  <div className="hidden sm:block">
                    {renderViewToggle()}
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-2 sm:space-y-0 sm:space-x-2 w-full">
                  <div className="relative flex-grow">
                    <input
                      type="text"
                      placeholder="Search students..."
                      className="w-full pl-8 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <div className="absolute left-2 top-1/2 transform -translate-y-1/2">
                      <Search size={16} className="text-gray-400" />
                    </div>
                  </div>
                  <button className="flex items-center justify-center space-x-1 px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm">
                    <UserPlus size={16} />
                    <span>Add Student</span>
                  </button>
                </div>
              </div>

              {/* Mobile view for students (card layout) */}
              {viewMode === 'card' && (
                <div className="p-3">
                  {filteredStudents.length > 0 ? (
                    filteredStudents.map(student => renderStudentCard(student))
                  ) : (
                    <div className="text-center py-8 text-gray-500 text-sm">
                      {selectedClass ? 'No students found for this class' : 'Please select a class to view students'}
                      </div>
                  )}
                </div>
              )}
              
              {/* Desktop view for students (table layout) */}
              {viewMode === 'table' && (
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th scope="col" className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Student
                        </th>
                        <th scope="col" className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Attendance
                        </th>
                        <th scope="col" className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          CBC Level
                        </th>
                        <th scope="col" className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Avg. Score
                        </th>
                        <th scope="col" className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Progress
                        </th>
                        <th scope="col" className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Last Test
                        </th>
                        <th scope="col" className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Status
                        </th>
                        <th scope="col" className="relative px-3 sm:px-6 py-3">
                          <span className="sr-only">Actions</span>
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {filteredStudents.length > 0 ? (
                        filteredStudents.map((student) => (
                          <tr key={student.id} className="hover:bg-gray-50">
                            <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                              <div className="flex items-center">
                                <div className="flex-shrink-0 h-8 w-8">
                                  <img className="h-8 w-8 rounded-full" src={student.avatar} alt="" />
                                </div>
                                <div className="ml-2 sm:ml-4">
                                  <div className="text-xs sm:text-sm font-medium text-gray-900">{student.name}</div>
                                  <div className="text-xs text-gray-500">ID: {student.id}</div>
                                </div>
                              </div>
                            </td>
                            <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm">
                              {student.attendance}%
                            </td>
                            <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm">
                              Level {student.level}
                            </td>
                            <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm">
                              {student.avgScore}
                            </td>
                            <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                              <span className={`px-1 sm:px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${student.improvement.startsWith('+') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                {student.improvement}
                              </span>
                            </td>
                            <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs text-gray-500">
                              {student.lastTest}
                            </td>
                            <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                              <span className={`px-1 sm:px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                student.status === 'Excellent' ? 'bg-green-100 text-green-800' : 
                                student.status === 'Good' ? 'bg-blue-100 text-blue-800' : 
                                student.status === 'Improving' ? 'bg-yellow-100 text-yellow-800' : 
                                'bg-red-100 text-red-800'
                              }`}>
                                {student.status}
                              </span>
                            </td>
                            <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-right text-xs sm:text-sm font-medium">
                              <button className="text-gray-400 hover:text-gray-500">
                                <MoreHorizontal size={16} />
                              </button>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="8" className="px-3 sm:px-6 py-8 text-center text-gray-500 text-sm">
                            {selectedClass ? 'No students found for this class' : 'Please select a class to view students'}
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              )}
              
              {/* Pagination for both views */}
              <div className="px-3 sm:px-6 py-3 flex items-center justify-between border-t border-gray-200">
                <div className="flex-1 flex justify-between sm:hidden">
                  <button className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
                    Previous
                  </button>
                  <button className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
                    Next
                  </button>
                </div>
                <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm text-gray-700">
                      Showing <span className="font-medium">1</span> to <span className="font-medium">{filteredStudents.length}</span> of{' '}
                      <span className="font-medium">{filteredStudents.length}</span> results
                    </p>
                  </div>
                  <div>
                    <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                      <button className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
                        <span className="sr-only">Previous</span>
                        <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                          <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </button>
                      <button className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50">
                        1
                      </button>
                      <button className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50">
                        2
                      </button>
                      <button className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
                        <span className="sr-only">Next</span>
                        <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                          <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                        </svg>
                      </button>
                    </nav>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PerformanceTracking;
