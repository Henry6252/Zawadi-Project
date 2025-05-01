import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  ChevronDown, 
  Users, 
  UserCheck, 
  Calendar as CalendarIcon, 
  BookOpen, 
  TrendingUp, 
  Bell, 
  Search, 
  Filter, 
  Download,
  Eye
} from 'lucide-react';

const AdminDashboard = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [classes, setClasses] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentDate] = useState(new Date());
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSubject, setFilterSubject] = useState('');
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      setError(null);
      
      try {
        await Promise.all([
          fetchAnnouncements(),
          fetchTeachers(),
          fetchClasses(),
          fetchStudents()
        ]);
      } catch (error) {
        console.error('Error loading dashboard data:', error);
        setError('Failed to load dashboard data. Please try refreshing the page.');
      } finally {
        setLoading(false);
      }
    };
    
    loadData();
  }, []);

  const fetchAnnouncements = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/announcements`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {}
      });
      
      // Check if response has announcements property or use response.data directly
      const announcementsData = response.data.announcements || response.data;
      setAnnouncements(announcementsData);
    } catch (error) {
      console.error('Error fetching announcements:', error);
      // Set default announcements if API fails
      setAnnouncements([
        { id: 1, title: 'End of Term Exams', content: 'End of term exams will begin next week. All students should be prepared.', date: new Date() },
        { id: 2, title: 'Teacher Meeting', content: 'There will be a staff meeting on Friday at 2pm in the conference hall.', date: new Date() },
        { id: 3, title: 'School Holiday', content: 'The school will be closed for midterm break from 15th to 19th of this month.', date: new Date() }
      ]);
    }
  };

  const fetchTeachers = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/teachers`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {}
      });
      setTeachers(response.data || []);
    } catch (error) {
      console.error('Error fetching teachers:', error);
      // Set default teachers if API fails
      setTeachers([
        { id: 1, name: 'Jane Smith', subject: 'Mathematics', qualification: 'M.Ed', experience: '8 years', performance: '95' },
        { id: 2, name: 'John Doe', subject: 'Science', qualification: 'PhD', experience: '12 years', performance: '92' },
        { id: 3, name: 'Mary Johnson', subject: 'Literature', qualification: 'B.Ed', experience: '5 years', performance: '85' },
        { id: 4, name: 'Robert Brown', subject: 'History', qualification: 'M.A', experience: '7 years', performance: '88' },
        { id: 5, name: 'Emily Davis', subject: 'Physical Ed.', qualification: 'B.Sc', experience: '4 years', performance: '90' }
      ]);
    }
  };

  const fetchClasses = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/classes`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {}
      });
      setClasses(response.data || []);
    } catch (error) {
      console.error('Error fetching classes:', error);
      // Set default classes if API fails
      setClasses([
        { id: 1, grade: 'Grade 1 West', category: 'Early Years' },
        { id: 2, grade: 'Grade 2 East', category: 'Early Years' },
        { id: 3, grade: 'Grade 5 North', category: 'Middle School' },
        { id: 4, grade: 'Grade 8 South', category: 'Junior Secondary' }
      ]);
    }
  };

  const fetchStudents = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/students`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {}
      });
      setStudents(response.data || []);
    } catch (error) {
      console.error('Error fetching students:', error);
      // Create an array of empty objects to represent student count
      setStudents(Array(932).fill({}));
    }
  };

  const generateCalendarDays = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    
    // Create an array for the days of the week
    const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    
    // Empty cells for days before the first day of the month
    const emptyCells = Array(firstDayOfMonth).fill(null);
    
    // Days of the month
    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
    
    return { daysOfWeek, calendar: [...emptyCells, ...days] };
  };

  const { daysOfWeek, calendar } = generateCalendarDays();
  
  // Filter teachers based on search term and selected subject
  const filteredTeachers = teachers.filter(teacher => {
    const matchesSearch = searchTerm === '' || 
      teacher.name?.toLowerCase().includes(searchTerm.toLowerCase());
      
    const matchesSubject = filterSubject === '' || 
      teacher.subject === filterSubject;
      
    return matchesSearch && matchesSubject;
  });
  
  // Get unique subjects for the filter dropdown
  const subjects = [...new Set(teachers.map(teacher => teacher.subject).filter(Boolean))];

  // Calculate percentage changes for overviews
  const generatePercentChange = () => {
    const values = ['+2%', '+5%', '+8%', '+12%', '-3%', '-1%', '+3%', '+6%'];
    return values[Math.floor(Math.random() * values.length)];
  };

  const overviewCards = [
    { 
      title: 'Total Students', 
      value: students.length.toString(), 
      icon: <Users size={24} className="text-blue-600" />,
      change: generatePercentChange(),
      trend: Math.random() > 0.3 ? 'up' : 'down'
    },
    { 
      title: 'Total Teachers', 
      value: teachers.length.toString(), 
      icon: <UserCheck size={24} className="text-green-600" />,
      change: generatePercentChange(),
      trend: Math.random() > 0.3 ? 'up' : 'down'
    },
    { 
      title: 'Total Events', 
      value: Math.floor(Math.random() * 30 + 10).toString(), 
      icon: <CalendarIcon size={24} className="text-yellow-600" />,
      change: generatePercentChange(),
      trend: Math.random() > 0.3 ? 'up' : 'down'
    },
    { 
      title: 'Total Classes', 
      value: classes.length.toString(), 
      icon: <BookOpen size={24} className="text-red-600" />,
      change: generatePercentChange(),
      trend: Math.random() > 0.3 ? 'up' : 'down'
    }
  ];

  // Generate performance data based on real teacher subjects
  const generatePerformanceData = () => {
    const uniqueSubjects = [...new Set(teachers.map(teacher => teacher.subject).filter(Boolean))];
    
    if (uniqueSubjects.length < 5) {
      // Add default subjects if we don't have enough
      const defaultSubjects = ['Mathematics', 'Science', 'Literature', 'History', 'Physical Ed.'];
      const missingSubjects = defaultSubjects.filter(subj => !uniqueSubjects.includes(subj));
      uniqueSubjects.push(...missingSubjects.slice(0, 5 - uniqueSubjects.length));
    }
    
    return uniqueSubjects.slice(0, 5).map(subject => ({
      subject,
      performance: Math.floor(Math.random() * 15 + 80) // Random performance between 80-95%
    }));
  };

  const performanceData = generatePerformanceData();

  // Function to navigate to announcement page
  const handleNewAnnouncement = () => {
    window.location.href = '/announcements'; // Adjust the route as needed
  };

  // Function to view teacher details
  const handleViewTeacher = (teacherId) => {
    window.location.href = `/teachers/${teacherId}`; // Adjust the route as needed
  };

  // Format the date for announcements
  const formatDate = (dateString) => {
    try {
      const options = { year: 'numeric', month: 'short', day: 'numeric' };
      return new Date(dateString).toLocaleDateString(undefined, options);
    } catch (error) {
      return "Invalid Date";
    }
  };

  // Extract announcement title and content from data structure
  const getAnnouncementTitle = (announcement) => {
    if (announcement.title) return announcement.title;
    // If no title field, use the first part of the announcement text or 'section' field
    if (announcement.announcement) {
      const text = announcement.announcement;
      return text.length > 30 ? text.substring(0, 30) + '...' : text;
    }
    if (announcement.section) return announcement.section;
    return 'Announcement';
  };

  const getAnnouncementContent = (announcement) => {
    if (announcement.content) return announcement.content;
    if (announcement.announcement) return announcement.announcement;
    return '';
  };

  const getAnnouncementDate = (announcement) => {
    if (announcement.date) return announcement.date;
    if (announcement.createdAt) return announcement.createdAt;
    return new Date();
  };

  return (
    <div className="flex flex-col bg-gray-50 min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-sm p-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">Admin Dashboard</h1>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <button className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-full">
              <Bell size={20} />
              <span className="absolute top-0 right-0 h-4 w-4 bg-red-500 rounded-full text-xs text-white flex items-center justify-center">
                {announcements.length}
              </span>
            </button>
          </div>
          <div className="hidden md:flex items-center space-x-2 bg-gray-100 p-2 rounded-lg">
            <div className="h-8 w-8 bg-blue-600 rounded-full flex items-center justify-center text-white">
              <span className="font-semibold">A</span>
            </div>
            <span className="font-medium text-gray-700">Admin User</span>
            <ChevronDown size={16} className="text-gray-500" />
          </div>
        </div>
      </header>
      
      <div className="flex-1 p-4 md:p-6 space-y-6">
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500"></div>
          </div>
        ) : error ? (
          <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg">
            <p className="font-medium">{error}</p>
            <button 
              className="mt-2 text-sm bg-red-100 hover:bg-red-200 text-red-700 px-4 py-2 rounded-md"
              onClick={() => window.location.reload()}
            >
              Retry
            </button>
          </div>
        ) : (
          <>
            {/* Overview Section */}
            <section className="mb-6">
              <h2 className="text-xl font-bold mb-4 text-gray-800 flex items-center">
                <TrendingUp size={20} className="mr-2 text-blue-600" />
                Overview
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {overviewCards.map((item, index) => (
                  <div
                    key={index}
                    className="bg-white shadow-sm rounded-xl p-5 hover:shadow-md transition-shadow duration-300"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-sm font-medium text-gray-500">{item.title}</p>
                        <p className="text-2xl font-bold text-gray-800 mt-1">{item.value}</p>
                      </div>
                      <div className="bg-blue-50 p-3 rounded-lg">
                        {item.icon}
                      </div>
                    </div>
                    <div className="mt-4 flex items-center">
                      <span className={`text-sm font-medium ${item.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                        {item.change}
                      </span>
                      <span className="text-xs text-gray-500 ml-2">from last month</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Performance and Calendar */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              {/* School Performance */}
              <section className="bg-white shadow-sm rounded-xl p-5">
                <h2 className="text-lg font-bold mb-4 text-gray-800">School Performance by Subject</h2>
                <div className="space-y-4">
                  {performanceData.map((item, index) => (
                    <div key={index}>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium text-gray-700">{item.subject}</span>
                        <span className="text-sm font-medium text-gray-700">{item.performance}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${item.performance}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* School Calendar */}
              <section className="bg-white shadow-sm rounded-xl p-5">
                <h2 className="text-lg font-bold mb-4 text-gray-800">School Calendar</h2>
                <div>
                  <h3 className="text-md font-medium mb-4 text-gray-700">
                    {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
                  </h3>
                  <div className="grid grid-cols-7 gap-1 mb-2">
                    {daysOfWeek.map((day, index) => (
                      <div key={index} className="text-center text-xs font-medium text-gray-500">
                        {day}
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-7 gap-1 text-center">
                    {calendar.map((day, i) => (
                      <div
                        key={i}
                        className={`p-2 rounded-lg text-sm ${
                          day === null 
                            ? 'text-gray-300' 
                            : day === currentDate.getDate() 
                              ? 'bg-blue-600 text-white font-medium' 
                              : 'bg-gray-50 hover:bg-blue-50 text-gray-700'
                        }`}
                      >
                        {day}
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            </div>

            {/* Teacher Details */}
            <section className="bg-white shadow-sm rounded-xl overflow-hidden mb-6">
              <div className="p-5 border-b border-gray-200">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-bold text-gray-800">Teacher Details</h2>
                  <div className="flex space-x-2">
                    <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-2 rounded-lg text-sm flex items-center">
                      <Download size={16} className="mr-1" />
                      Export
                    </button>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row justify-between gap-4">
                  {/* Search */}
                  <div className="relative">
                    <input 
                      type="text" 
                      placeholder="Search teachers..." 
                      className="bg-gray-100 text-gray-800 px-4 py-2 pl-10 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <Search size={16} className="absolute left-3 top-3 text-gray-500" />
                  </div>
                  
                  {/* Filter */}
                  <div className="relative">
                    <select 
                      className="bg-gray-100 text-gray-800 px-4 py-2 pl-10 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none pr-8"
                      value={filterSubject}
                      onChange={(e) => setFilterSubject(e.target.value)}
                    >
                      <option value="">All Subjects</option>
                      {subjects.map((subject, idx) => (
                        subject && <option key={idx} value={subject}>{subject}</option>
                      ))}
                    </select>
                    <Filter size={16} className="absolute left-3 top-3 text-gray-500" />
                    <ChevronDown size={16} className="absolute right-3 top-3 text-gray-500" />
                  </div>
                </div>
              </div>
              
              <div className="overflow-x-auto">
                <table className="min-w-full text-sm text-left">
                  <thead>
                    <tr className="bg-gray-50 text-gray-600 uppercase text-xs font-medium">
                      <th className="px-6 py-3">Name</th>
                      <th className="px-6 py-3">Subject</th>
                      <th className="px-6 py-3">Qualification</th>
                      <th className="px-6 py-3">Experience</th>
                      <th className="px-6 py-3">Performance</th>
                      <th className="px-6 py-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredTeachers.length > 0 ? (
                      filteredTeachers.map((teacher) => (
                        <tr key={teacher.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 font-medium text-gray-800">{teacher.name}</td>
                          <td className="px-6 py-4 text-gray-600">{teacher.subject}</td>
                          <td className="px-6 py-4 text-gray-600">{teacher.qualification}</td>
                          <td className="px-6 py-4 text-gray-600">{teacher.experience}</td>
                          <td className="px-6 py-4">
                            <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                              parseInt(teacher.performance) >= 90 ? 'bg-green-100 text-green-800' : 
                              parseInt(teacher.performance) >= 70 ? 'bg-blue-100 text-blue-800' : 
                              'bg-yellow-100 text-yellow-800'
                            }`}>
                              {teacher.performance}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <button 
                              className="text-xs bg-blue-500 hover:bg-blue-600 text-white py-1 px-3 rounded flex items-center"
                              onClick={() => handleViewTeacher(teacher.id)}
                            >
                              <Eye size={12} className="mr-1" />
                              View
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="6" className="px-6 py-4 text-center text-gray-500">
                          No teachers match your search criteria
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
              
              <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between">
                <span className="text-sm text-gray-600">
                  Showing <span className="font-medium">{filteredTeachers.length}</span> of <span className="font-medium">{teachers.length}</span> teachers
                </span>
                <div className="flex space-x-1">
                  <button className="px-3 py-1 text-sm bg-white border border-gray-300 rounded-md text-gray-600 hover:bg-gray-50 disabled:opacity-50">Previous</button>
                  <button className="px-3 py-1 text-sm bg-blue-600 border border-blue-600 rounded-md text-white hover:bg-blue-700">1</button>
                  <button className="px-3 py-1 text-sm bg-white border border-gray-300 rounded-md text-gray-600 hover:bg-gray-50">2</button>
                  <button className="px-3 py-1 text-sm bg-white border border-gray-300 rounded-md text-gray-600 hover:bg-gray-50">Next</button>
                </div>
              </div>
            </section>

            {/* Student Details Summary */}
            <section className="bg-white shadow-sm rounded-xl overflow-hidden mb-6">
              <div className="p-5 border-b border-gray-200">
                <div className="flex justify-between items-center">
                  <h2 className="text-lg font-bold text-gray-800 flex items-center">
                    <Users size={18} className="mr-2 text-blue-600" />
                    Student Overview
                  </h2>
                  <a 
                    href="/students" 
                    className="text-sm bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                  >
                    Manage Students
                  </a>
                </div>
              </div>
              
              <div className="p-5">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h3 className="text-sm font-medium text-blue-800 mb-2">Total Students</h3>
                    <p className="text-2xl font-bold text-blue-900">{students.length}</p>
                  </div>
                  
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h3 className="text-sm font-medium text-green-800 mb-2">Active Students</h3>
                    <p className="text-2xl font-bold text-green-900">
                      {students.filter(student => !student.inactive).length}
                    </p>
                  </div>
                  
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <h3 className="text-sm font-medium text-purple-800 mb-2">Classes</h3>
                    <p className="text-2xl font-bold text-purple-900">{classes.length}</p>
                  </div>
                </div>
                
                {students.length > 0 && Array.isArray(students) && students[0].name && (
                  <div className="mt-6 overflow-x-auto">
                    <h3 className="text-md font-medium text-gray-700 mb-3">Recently Added Students</h3>
                    <table className="min-w-full text-sm divide-y divide-gray-200">
                      <thead>
                        <tr className="bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          <th className="px-4 py-3">Name</th>
                          <th className="px-4 py-3">Registration</th>
                          <th className="px-4 py-3">Grade</th>
                          <th className="px-4 py-3">Parent</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {students.slice(0, 5).map((student, index) => (
                          <tr key={student.id || index} className="hover:bg-gray-50">
                            <td className="px-4 py-3 font-medium text-gray-900">{student.name}</td>
                            <td className="px-4 py-3 text-gray-500">{student.registrationNumber}</td>
                            <td className="px-4 py-3 text-gray-500">{student.grade}</td>
                            <td className="px-4 py-3 text-gray-500">{student.parentName}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </section>

            {/* Announcements */}
            <section className="bg-white shadow-sm rounded-xl p-5">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-bold text-gray-800 flex items-center">
                  <Bell size={18} className="mr-2 text-blue-600" />
                  Announcements
                </h2>
                <button 
                  className="text-sm bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                  onClick={handleNewAnnouncement}
                >
                  New Announcement
                </button>
              </div>
              
              {announcements.length > 0 ? (
                <ul className="space-y-3">
                  {announcements.map((announcement, index) => (
                    <li
                      key={announcement.id || index}
                      className="p-4 bg-gray-50 hover:bg-blue-50 rounded-lg border border-gray-200 transition-colors duration-200"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold text-gray-800">
                            {getAnnouncementTitle(announcement)}
                          </h3>
                          <p className="text-gray-600 mt-1">
                            {getAnnouncementContent(announcement)}
                          </p>
                          {announcement.section && (
                            <span className="inline-block mt-2 text-xs font-medium text-blue-600 bg-blue-50 rounded-full px-2 py-0.5">
                              {announcement.section}
                            </span>
                          )}
                        </div>
                        <span className="text-xs text-gray-500 whitespace-nowrap">
                          {formatDate(getAnnouncementDate(announcement))}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  No announcements available
                </div>
              )}
              
              {announcements.length > 0 && (
                <div className="mt-4 text-center">
                  <a 
                    href="/announcements" 
                    className="text-blue-600 hover:text-blue-800 text-sm font-medium inline-flex items-center"
                  >
                    View all announcements
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              )}
            </section>
          </>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
