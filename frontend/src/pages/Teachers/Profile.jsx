import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TeacherSidebar from './Sidebar';
import { FaSignOutAlt, FaUser, FaEdit, FaEnvelope, FaUserTag, FaSchool } from 'react-icons/fa';
import {
  ProfileContainer,
  SidebarContainer,
  Content,
  ProfileHeader,
  ProfileDetails,
  ProfileLabel,
  ProfileInfo,
  EditButton,
  LogoutButton,
} from '../../styles/SettingsProfileStyles';

const TeacherProfileSection = () => {
  const [teacherInfo, setTeacherInfo] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Data expiration time (e.g., 1 hour)
  const DATA_EXPIRATION_TIME = 3600000; // 1 hour in milliseconds

  useEffect(() => {
    const fetchProfileData = async () => {
      setLoading(true);
      const token = localStorage.getItem('token');
      const storedTeacherInfo = JSON.parse(localStorage.getItem('teacherInfo'));
      const lastFetchTime = localStorage.getItem('teacherInfoFetchTime');

      if (!token) {
        navigate('/teacher/signin'); // Redirect if no token is found
        return;
      }

      if (
        storedTeacherInfo && 
        lastFetchTime && 
        (Date.now() - lastFetchTime < DATA_EXPIRATION_TIME)
      ) {
        // Use cached data if available and not expired
        setTeacherInfo(storedTeacherInfo);
        setLoading(false);
      } else {
        // Fetch data from the API if no cached data or data is expired
        try {
          const response = await fetch(`${import.meta.env.VITE_REACT_APP_API_URL}/api/users/teacher/profile`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });
          
          if (!response.ok) {
            throw new Error('Failed to fetch profile');
          }
          
          const data = await response.json();
          setTeacherInfo(data);
          localStorage.setItem('teacherInfo', JSON.stringify(data)); // Store fetched data
          localStorage.setItem('teacherInfoFetchTime', Date.now()); // Store fetch time
        } catch (err) {
          setError('Failed to fetch profile details. Please try again later.');
        } finally {
          setLoading(false);
        }
      }
    };

    fetchProfileData();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token'); // Clear token from localStorage
    localStorage.removeItem('role'); // Clear role from localStorage
    localStorage.removeItem('teacherInfo'); // Clear cached data
    localStorage.removeItem('teacherInfoFetchTime'); // Clear fetch time
    navigate('/teacher/signin'); // Redirect to sign-in page
  };

  const handleEditProfile = () => {
    // Navigate to edit profile page or open modal
    navigate('/teacher/edit-profile');
  };

  const updateTeacherInfo = (updatedData) => {
    setTeacherInfo(updatedData);
    localStorage.setItem('teacherInfo', JSON.stringify(updatedData)); // Update local storage with new data
    localStorage.setItem('teacherInfoFetchTime', Date.now()); // Update fetch time
  };

  // Generate initials for avatar
  const getInitials = () => {
    if (!teacherInfo.username) return 'T';
    return teacherInfo.username
      .split(' ')
      .map(name => name.charAt(0))
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white shadow rounded-lg overflow-hidden">
          {/* Profile Header */}
          <div className="bg-gradient-to-r from-blue-500 to-indigo-600 px-6 py-8">
            <div className="flex flex-col items-center">
              <div className="h-24 w-24 rounded-full bg-white flex items-center justify-center text-blue-600 text-2xl font-bold border-4 border-white shadow-md mb-4">
                {getInitials()}
              </div>
              <h1 className="text-xl sm:text-2xl font-bold text-white">{teacherInfo.username || 'Teacher'}</h1>
              <p className="text-blue-100">{teacherInfo.email}</p>
            </div>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="bg-red-50 border-l-4 border-red-500 p-4 mx-6 my-4">
              <div className="flex">
                <div className="ml-3">
                  <p className="text-sm text-red-700">{error}</p>
                </div>
              </div>
            </div>
          )}

          {/* Profile Details */}
          <div className="px-6 py-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Profile Information</h2>
            
            <div className="space-y-4">
              <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                <FaUser className="text-gray-500 mr-3" />
                <div>
                  <p className="text-xs text-gray-500 font-medium">Full Name</p>
                  <p className="text-gray-800 font-medium">{teacherInfo.username || 'Not provided'}</p>
                </div>
              </div>
              
              <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                <FaEnvelope className="text-gray-500 mr-3" />
                <div>
                  <p className="text-xs text-gray-500 font-medium">Email Address</p>
                  <p className="text-gray-800 font-medium">{teacherInfo.email || 'Not provided'}</p>
                </div>
              </div>
              
              <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                <FaUserTag className="text-gray-500 mr-3" />
                <div>
                  <p className="text-xs text-gray-500 font-medium">Role</p>
                  <p className="text-gray-800 font-medium capitalize">{teacherInfo.role || 'Not specified'}</p>
                </div>
              </div>
              
              <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                <FaSchool className="text-gray-500 mr-3" />
                <div>
                  <p className="text-xs text-gray-500 font-medium">School</p>
                  <p className="text-gray-800 font-medium">{teacherInfo.schoolName || 'Not specified'}</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="px-6 pb-6 pt-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                onClick={handleEditProfile}
                className="flex items-center justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-150"
              >
                <FaEdit className="mr-2" /> Edit Profile
              </button>
              <button
                onClick={handleLogout}
                className="flex items-center justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition duration-150"
              >
                <FaSignOutAlt className="mr-2" /> Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherProfileSection;

