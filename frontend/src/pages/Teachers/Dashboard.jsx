import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  ChevronDown, 
  Users, 
  BookOpen, 
  Calendar as CalendarIcon, 
  Bell, 
  User,
  LogOut,
  Edit
} from 'lucide-react';

const TeacherDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [currentDate] = useState(new Date());
  const [teacherProfile, setTeacherProfile] = useState({});
  const [students, setStudents] = useState([]);
  const [classes, setClasses] = useState([]);
  const [recentAnnouncements, setRecentAnnouncements] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      setError(null);
      
      try {
        await Promise.all([
          fetchTeacherProfile(),
          fetchStudents(),
          fetchClasses(),
          fetchAnnouncements()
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

  const fetchTeacherProfile = async () => {
    try {
      const token = localStorage.getItem('token');
      const storedTeacherInfo = JSON.parse(localStorage.getItem('teacherInfo'));
      const lastFetchTime = localStorage.getItem('teacherInfoFetchTime');
      const DATA_EXPIRATION_TIME = 3600000; // 1 hour in milliseconds
      
      if (storedTeacherInfo && 
          lastFetchTime && 
          (Date.now() - parseInt(lastFetchTime) < DATA_EXPIRATION_TIME)) {
        setTeacherProfile(storedTeacherInfo);
        return;
      }
      
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/users/teacher/profile`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {}
      });
      
      const profileData = response.data || {};  
      setTeacherProfile(profileData);
      
      localStorage.setItem('teacherInfo', JSON.stringify(profileData));
      localStorage.setItem('teacherInfoFetchTime', Date.now().toString());
    } catch (error) {
      console.error('Error fetching teacher profile:', error);
      setTeacherProfile({
        username: "Sarah Johnson",
        department: "Science",
        employeeId: "T12345",
        email: "sarah.johnson@school.edu",
        role: "teacher",
        schoolName: "Springfield High School"
      });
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
      setStudents(Array(105).fill({}));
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
      setClasses([
        { id: 1, grade: '9th Grade Science', students: 28, room: 'Room 105', time: '09:45 - 11:15' },
        { id: 2, grade: '10th Grade Biology', students: 30, room: 'Science Lab 2', time: '08:00 - 09:30' },
      ]);
    }
  };

  const fetchAnnouncements = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`${import.meta.env.VITE_REACT_APP_API_URL}/api/announcements`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {}
      });
      
      setRecentAnnouncements(response.data || []);
    } catch (error) {
      console.error('Error fetching announcements:', error);
      setRecentAnnouncements([
        { 
          id: 1, 
          announcement: "Science Fair registration deadline extended to April 25", 
          section: "All Science Classes", 
          created_at: "Apr 18, 2025" 
        },
        { 
          id: 2, 
          announcement: "Lab reports for Chapter 8 experiments due this Friday", 
          section: "10th Grade Biology", 
          created_at: "Apr 17, 2025" 
        },
      ]);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('teacherInfo');
    localStorage.removeItem('teacherInfoFetchTime');
    window.location.href = '/teacher/signin';
  };

  const handleEditProfile = () => {
    window.location.href = '/teacher/edit-profile';
  };

  // Generate initials for avatar
  const getInitials = () => {
    if (!teacherProfile.username) return 'T';
    return teacherProfile.username
      .split(' ')
      .map(name => name.charAt(0))
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  return (
    <div className="flex flex-col bg-gray-50 min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-sm p-4 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h1 className="text-2xl font-bold text-gray-800">Teacher Dashboard</h1>
          <span className="hidden md:inline-block px-3 py-1 bg-green-100 text-green-700 text-sm font-medium rounded-full">
            {teacherProfile.department || 'Department'}
          </span>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 bg-gray-100 p-2 rounded-lg">
            <div className="h-8 w-8 bg-green-600 rounded-full flex items-center justify-center text-white">
              {getInitials()}
            </div>
            <span className="font-medium text-gray-700 hidden md:inline-block">{teacherProfile.username || 'Teacher'}</span>
            <ChevronDown size={16} className="text-gray-500" />
          </div>
        </div>
      </header>
      
      <div className="flex-1 p-4 md:p-6 space-y-6">
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-green-500"></div>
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
            {/* Welcome Banner */}
            <section className="bg-white shadow-sm rounded-xl p-6">
              <div className="flex flex-col md:flex-row justify-between items-center">
                <div>
                  <h2 className="text-xl md:text-2xl font-bold mb-2">Welcome back, {teacherProfile.username?.split(' ')[0] || 'Teacher'}!</h2>
                  <p className="text-gray-600">
                    Today is {currentDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                  </p>
                </div>
                <div className="mt-4 md:mt-0">
                  <div className="flex space-x-2">
                    <button 
                      onClick={handleEditProfile}
                      className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center"
                    >
                      <Edit size={16} className="mr-2" /> Edit Profile
                    </button>
                    <button 
                      onClick={handleLogout}
                      className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium flex items-center"
                    >
                      <LogOut size={16} className="mr-2" /> Logout
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Simple Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded-xl shadow-sm flex items-center">
                <Users size={24} className="text-blue-600 mr-3" />
                <div>
                  <p className="text-sm text-gray-500">Total Students</p>
                  <p className="text-xl font-bold">{students.length}</p>
                </div>
              </div>
              
              <div className="bg-white p-4 rounded-xl shadow-sm flex items-center">
                <BookOpen size={24} className="text-green-600 mr-3" />
                <div>
                  <p className="text-sm text-gray-500">Classes</p>
                  <p className="text-xl font-bold">{classes.length}</p>
                </div>
              </div>
              
              <div className="bg-white p-4 rounded-xl shadow-sm flex items-center">
                <Bell size={24} className="text-yellow-600 mr-3" />
                <div>
                  <p className="text-sm text-gray-500">Announcements</p>
                  <p className="text-xl font-bold">{recentAnnouncements.length}</p>
                </div>
              </div>
            </div>

            {/* Classes */}
            <section className="bg-white shadow-sm rounded-xl p-5">
              <h2 className="text-lg font-bold mb-4 text-gray-800">My Classes</h2>
              {classes.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Class
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Schedule
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Room
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Students
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {classes.map((cls) => (
                        <tr key={cls.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="font-medium text-gray-900">{cls.grade}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-600">{cls.time || 'N/A'}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-600">{cls.room || 'N/A'}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-600">{cls.students || 0}</div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <BookOpen size={40} className="mx-auto text-gray-400 mb-2" />
                  <p>No classes available</p>
                </div>
              )}
            </section>

            {/* Announcements */}
            <section className="bg-white shadow-sm rounded-xl p-5">
              <h2 className="text-lg font-bold mb-4 text-gray-800">Recent Announcements</h2>
              <div className="space-y-3">
                {recentAnnouncements.length > 0 ? (
                  recentAnnouncements.map((announcement) => (
                    <div key={announcement.id} className="p-3 bg-gray-50 rounded-lg">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-medium text-gray-800">{announcement.announcement}</h3>
                          <p className="text-sm text-gray-600 mt-1">
                            Section: {announcement.section}
                          </p>
                        </div>
                        <span className="text-xs text-gray-500 whitespace-nowrap">
                          {announcement.created_at}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <p>No announcements available</p>
                  </div>
                )}
              </div>
            </section>

            {/* Simple Calendar */}
            <section className="bg-white shadow-sm rounded-xl p-5">
              <h2 className="text-lg font-bold mb-4 text-gray-800">Calendar</h2>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <CalendarIcon size={40} className="mx-auto text-gray-400 mb-2" />
                <p className="text-gray-600 font-medium">
                  {currentDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
                </p>
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  );
};

export default TeacherDashboard;


